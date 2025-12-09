/**
 * Custom hook for managing filter results in the Define Audience component
 * 
 * This hook encapsulates the logic for:
 * - Fetching and managing preview results
 * - Handling pagination
 * - Managing loading states
 * - Error handling for data fetching
 */

import { useState, useCallback } from 'react';
import { getSchemaName } from '../helpers/utilFunctions';
import { getSagmentFilterResults } from '../services/audience';

/**
 * Hook for managing filter results state and operations
 * 
 * @param {Object} options - Configuration options
 * @param {Function} setMatchedQueryData - Function to set matched query data
 * @param {Function} setSQLQueryFromServer - Function to set SQL query from server
 * @param {Function} setNewSegmentSqlQuery - Function to set new segment SQL query
 * @returns {Object} Filter results state and handler functions
 */
export const useFilterResults = ({
  setMatchedQueryData,
  setSQLQueryFromServer,
  setNewSegmentSqlQuery
}) => {
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [currentSqlQuery, setCurrentSqlQuery] = useState(null);
  const [totalCount, setTotalCount] = useState(0);
  const [loadError, setLoadError] = useState(null);
  const [isPreviewLoading, setIsPreviewLoading] = useState(false);

  /**
   * Fetches segment filter data based on SQL query
   * 
   * @param {string} sqlQuery - The SQL query to execute
   * @param {number} page - The page number to fetch
   * @param {boolean} append - Whether to append results to existing data
   * @param {Object} selectedObject - The selected audience object
   * @param {string} jwtToken - JWT token for authentication
   * @param {Array} queryGroups - The query groups for SQL generation
   */
  const getSegmentFilterData = useCallback(async (
    sqlQuery, 
    page, 
    append = false,
    selectedObject,
    jwtToken,
    queryGroups
  ) => {
    if (!sqlQuery) return;

    setNewSegmentSqlQuery({ sql: sqlQuery, rules: queryGroups });
    const schema = ["5e500a2d-f5b4-40ed-b516-80231ad76557", "d8c47473-2e94-4066-bc55-3e450e8ce517"].includes(selectedObject.key)
      ? 'dev'
      : getSchemaName(jwtToken);
      
    const reqObj = {
      payload: sqlQuery,
      table_slug: selectedObject?.key,
      organisation: schema,
      page,
      limit: 20
    };

    try {
      if (!append) {
        setMatchedQueryData(null);
        setLoadError(null);
      }
      setIsLoadingMore(true);

      const sqlQueryData = await getSagmentFilterResults(reqObj);
      
      if (!sqlQueryData || !sqlQueryData.data) {
        throw new Error('Invalid response from server');
      }

      setSQLQueryFromServer(sqlQueryData.data?.query);
      
      const newData = sqlQueryData.data?.results || [];
      if (append) {
        setMatchedQueryData(prev => [...prev, ...newData]);
      } else {
        setMatchedQueryData(newData);
        // Set total count from pagination data when loading first page
        setTotalCount(sqlQueryData.data?.pagination?.total || 0);
      }
      
      setCurrentPage(page);
      setHasMore(sqlQueryData.data?.pagination?.hasMore || false);
      setLoadError(null);
    } catch (error) {
      console.error("Error fetching segment filter data:", error);
      if (append) {
        // Only set error state for pagination, don't clear existing data
        setLoadError(error.message || 'Failed to load more results');
      } else {
        // Clear all data on initial load error
        setMatchedQueryData([]);
        setLoadError(error.message || 'Failed to load results');
        setTotalCount(0);
      }
      setHasMore(false);
    } finally {
      setIsLoadingMore(false);
      setIsPreviewLoading(false); // Reset loading state after API call completes
    }
  }, [setMatchedQueryData, setSQLQueryFromServer, setNewSegmentSqlQuery]);

  /**
   * Handles preview results button click
   * 
   * @param {Array} queryGroups - The query groups for SQL generation
   * @param {Array} activeJoins - Active joins for relationship filters
   * @param {Object} selectedObject - The selected audience object
   * @param {Array} relationships - Available relationships data
   * @param {string} jwtToken - JWT token for authentication
   * @param {Function} generateSqlQuery - Function to generate SQL query
   */
  const handlePreviewResults = useCallback(async (
    queryGroups,
    activeJoins,
    selectedObject,
    relationships,
    jwtToken,
    generateSqlQuery,
    getModelDetails,
    generateJoinClause,
    hasTableConfig
  ) => {
    setIsPreviewLoading(true);
    try {
      console.log('Preview Results for:', { selectedObject });
      if (selectedObject.type === "Audience") return;
      
      try {
        // Generate SQL query using the utility function
        const sqlQuery = await generateSqlQuery(
          queryGroups,
          activeJoins,
          selectedObject,
          relationships,
          jwtToken,
          getModelDetails,
          generateJoinClause,
          hasTableConfig
        );
        
        console.log('Generated SQL query:', sqlQuery);
        
        // Update state and fetch data
        setCurrentSqlQuery(sqlQuery);
        setCurrentPage(1);
        setMatchedQueryData(null);
        
        console.log('Fetching data with SQL query...');
        await getSegmentFilterData(
          sqlQuery, 
          1, 
          false,
          selectedObject,
          jwtToken,
          queryGroups
        );
      } catch (error) {
        console.error('Error building SQL query:', error);
        throw error;
      }
    } catch (error) {
      console.error('Error in preview results:', error);
      setLoadError(error.message || 'Failed to generate SQL query');
    } finally {
      setIsPreviewLoading(false);
    }
  }, [getSegmentFilterData]);

  /**
   * Handles loading more results
   */
  const handleLoadMore = useCallback(() => {
    if (hasMore && !isLoadingMore && currentSqlQuery && !loadError) {
      const nextPage = currentPage + 1;
      getSegmentFilterData(currentSqlQuery, nextPage, true);
    }
  }, [hasMore, isLoadingMore, currentSqlQuery, loadError, currentPage, getSegmentFilterData]);

  /**
   * Handles retry after error
   */
  const handleRetry = useCallback(() => {
    if (currentSqlQuery) {
      setLoadError(null);
      getSegmentFilterData(currentSqlQuery, currentPage, true);
    }
  }, [currentSqlQuery, currentPage, getSegmentFilterData]);

  return {
    currentPage,
    hasMore,
    isLoadingMore,
    currentSqlQuery,
    totalCount,
    loadError,
    isPreviewLoading,
    getSegmentFilterData,
    handlePreviewResults,
    handleLoadMore,
    handleRetry
  };
};

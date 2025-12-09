/**
 * QueryBuilderContext
 * 
 * This context provides state and functions for the query builder components,
 * reducing prop drilling and improving component organization.
 */

import React, { createContext, useContext } from 'react';
import { useQueryGroups } from '../hooks/useQueryGroups';

// Create the context
const QueryBuilderContext = createContext(null);

/**
 * QueryBuilderProvider component
 * 
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components
 * @param {Array} props.availableColumns - Available columns for filtering
 * @param {Function} props.onPreBuiltFilterSelect - Handler for pre-built filter selection
 * @param {Array} props.userFilters - User-saved filters
 * @param {Function} props.onDeleteFilter - Handler for filter deletion
 * @param {boolean} props.isLoadingFilters - Loading state for filters
 * @param {Array} props.relationships - Available relationships
 * @param {boolean} props.isLoadingRelationships - Loading state for relationships
 * @returns {React.ReactNode} Provider component
 */
export const QueryBuilderProvider = ({
  children,
  availableColumns,
  onPreBuiltFilterSelect,
  userFilters,
  onDeleteFilter,
  isLoadingFilters,
  relationships,
  isLoadingRelationships
}) => {
  // Use the query groups hook to manage query groups state
  const {
    queryGroups,
    activeJoins,
    activeGroupInfo,
    setActiveGroupInfo,
    handleQueryUpdate,
    handlePropertyClick,
    handleCustomTraitClick,
    handleRelationshipFilterEntry,
    handleEventClick,
    handlePreBuiltFilterSelect
  } = useQueryGroups();

  // Create the context value
  const contextValue = {
    // Query groups state and handlers
    queryGroups,
    activeJoins,
    activeGroupInfo,
    setActiveGroupInfo,
    handleQueryUpdate,
    handlePropertyClick,
    handleCustomTraitClick,
    handleRelationshipFilterEntry,
    handleEventClick,
    
    // Filter dropdown props
    availableColumns,
    onPreBuiltFilterSelect: filter => {
      handlePreBuiltFilterSelect(filter);
      if (onPreBuiltFilterSelect) {
        onPreBuiltFilterSelect(filter);
      }
    },
    userFilters,
    onDeleteFilter,
    isLoadingFilters,
    relationships,
    isLoadingRelationships
  };

  return (
    <QueryBuilderContext.Provider value={contextValue}>
      {children}
    </QueryBuilderContext.Provider>
  );
};

/**
 * Custom hook to use the QueryBuilderContext
 * 
 * @returns {Object} The context value
 * @throws {Error} If used outside of a QueryBuilderProvider
 */
export const useQueryBuilder = () => {
  const context = useContext(QueryBuilderContext);
  if (context === null) {
    throw new Error('useQueryBuilder must be used within a QueryBuilderProvider');
  }
  return context;
};

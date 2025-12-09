/**
 * DefineAudience Component
 * 
 * This component allows users to define audience segments using various filters.
 * It has been refactored to improve readability and maintainability by:
 * - Using custom hooks to extract complex logic
 * - Using context to reduce prop drilling
 * - Organizing code into logical sections
 * - Adding clear comments
 */

import React, { useEffect, useMemo, useState } from "react";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import { Modal, Input, Button, message } from 'antd';
import { SaveOutlined } from '@ant-design/icons';
import { jwtDecode } from "jwt-decode";

// Components
import DefineNavbar from "../DefineNavbar/DefineNavbar";
import DefineHeader from "../DefineHeader/DefineHeader";
import DefineRight from "../DefineRight/DefineRight";
import CustomQueryBuilder from "./CustomQueryBuilder/CustomQueryBuilder";
import FilterDropdown from "./FilterDropdown";
import NewAudienceTable from "./NewAudienceTable";
import { QueryBuilderProvider } from "../../contexts/QueryBuilderContext.jsx";

// Custom hooks
import { useSegmentFilterCount } from "../../hooks/useSegmentFilterCount";
import { useQueryGroups } from "../../hooks/useQueryGroups";
import { useFilterResults } from "../../hooks/useFilterResults";
import { useSavedFilters } from "../../hooks/useSavedFilters";
import { useRelationships } from "../../hooks/useRelationships";

// Utilities and services
import { tableToObjectType } from "../../config/objectConfigs";
import { getSchemaName } from "../../helpers/utilFunctions";
import { generateJoinClause, hasTableConfig } from './EventFilter/eventTableConfig';
import { getModelDetails } from "../../services/model";
import { generateSqlQuery } from "../../utils/sqlGenerator";
import { getSagmentFilterResults } from "../../services/audience";

// Styles
import "./DefineAudience.css";
import "./QueryBuilder.css";

// Recoil state
import {
  entityColumnsAtom,
  matchedQueryDataForSegmentAtom,
  newSegmentSqlQueryJsonAtom,
  segementFilterCountLoadingAtom,
  selectedAudienceAtom,
  sqlQueryForSegmentAtom,
  showSqlModalAtom,
  matchedQueryDataCountAtom,
  availableColumnsAtom,
  audienceDataAtom,
} from "../../store";
import { authUserAtom, loginToken } from "../../store/atoms/AuthUserAtoms";

/**
 * DefineAudience Component
 * 
 * Main component for defining audience segments using various filters.
 */
const DefineAudience = () => {
  // Recoil state
  const [showSqlModal, setShowSQLModal] = useRecoilState(showSqlModalAtom);
  const [matchedQueryData, setMatchedQueryData] = useRecoilState(matchedQueryDataForSegmentAtom);
  const [matchedQueryDataCount, setMatchedQueryDataCount] = useRecoilState(matchedQueryDataCountAtom);
  const [sqlQueryFromServer, setSQLQueryFromServer] = useRecoilState(sqlQueryForSegmentAtom);
  const setNewSegmentSqlQuery = useSetRecoilState(newSegmentSqlQueryJsonAtom);
  const selectedObject = useRecoilValue(selectedAudienceAtom);
  const [isCountLoading, setIsCountloading] = useRecoilState(segementFilterCountLoadingAtom);
  const columnsData = useRecoilValue(entityColumnsAtom);
  const [availableColumns, setAvailableColumns] = useRecoilState(availableColumnsAtom);
  const [audienceData, setAudienceData] = useRecoilState(audienceDataAtom);
  const user = useRecoilValue(authUserAtom);
  const jwtToken = useRecoilValue(loginToken);
  const userInfo = jwtDecode(jwtToken);

  // Local state
  const [isAudienceDataLoading, setIsAudienceDataLoading] = useState(false);
  const [refreshId, setRefreshId] = useState(Date.now());
  
  // Use custom hooks
  const { debouncedGetSegmentFilterCount } = useSegmentFilterCount(setMatchedQueryDataCount, setIsCountloading);
  
  // Use relationships hook
  const { 
    relationships, 
    isLoadingRelationships 
  } = useRelationships(selectedObject);
  
  // Use query groups hook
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
  
  // Use filter results hook
  const {
    currentPage,
    hasMore,
    isLoadingMore,
    currentSqlQuery,
    totalCount,
    loadError,
    isPreviewLoading,
    handlePreviewResults: hookHandlePreviewResults,
    handleLoadMore,
    handleRetry
  } = useFilterResults({
    setMatchedQueryData,
    setSQLQueryFromServer,
    setNewSegmentSqlQuery
  });
  
  // Use saved filters hook
  const {
    userFilters,
    isSaveFilterModalVisible,
    newFilterName,
    isLoadingFilters,
    setSaveFilterModalVisible,
    setNewFilterName,
    handleSaveFilter,
    handleDeleteFilter
  } = useSavedFilters(user, selectedObject);

  const formattedColumnsData = useMemo(() => {
    return columnsData.map(col => ({
      field: col.field,
      label: col.label,
      type: ['signal_score', 'similarity_score', 'overall_ranking_score'].includes(col.field) 
        ? 'number' 
        : col.type || 'string',
    }));
  }, [columnsData]);

  const handleCountUpdate = (count) => {
    if (selectedObject.type === "Audience") {
      setMatchedQueryDataCount(count);
    }
  };

  const getObjectType = (tableKey) => {
    // Extract the table name from the key (remove schema if present)
    const tableName = tableKey.split('.').pop();
    return tableToObjectType[tableName] || 'account'; // Default to account if not found
  };

  const getOperatorSymbol = (operator) => {
    switch (operator) {
      case 'equal': return '=';
      case 'notequal': return '!=';
      case 'greaterthan': return '>';
      case 'lessthan': return '<';
      case 'contains': return 'LIKE';
      case 'in': return 'IN';
      case 'notin': return 'NOT IN';
      case 'included_in': return 'EXISTS';
      case 'not_included_in': return 'NOT EXISTS';
      default: return '=';
    }
  };

  /**
   * Wrapper for handlePreviewResults from the hook
   * This allows us to pass the necessary parameters
   */
  const handlePreviewResults = () => {
    if (selectedObject.type === "Audience") return;
    
    hookHandlePreviewResults(
      queryGroups,
      activeJoins,
      selectedObject,
      relationships,
      jwtToken,
      generateSqlQuery,
      getModelDetails,
      generateJoinClause,
      hasTableConfig
    );
  };

  useEffect(() => {
    if(selectedObject.type !== "Audience"){
      setAvailableColumns(formattedColumnsData);
    }
  }, [formattedColumnsData, setAvailableColumns]);

  useEffect(() => {
    console.log('Selected Object:', selectedObject);
  }, [selectedObject]);

  useEffect(() => {
    setMatchedQueryData(null)
  }, [])

  return (
    <div className="flex flex-col gap-4 h-full">
      <DefineNavbar 
        matchedQueryDataCount={matchedQueryDataCount} 
        onPreviewResults={handlePreviewResults}
        isPreviewLoading={isPreviewLoading}
      />
      <div className="flex items-start gap-6 w-full">
        {selectedObject.type === "Audience" ? (
          <div className="w-full px-8">
            <NewAudienceTable 
              onCountUpdate={handleCountUpdate}
              table_id={selectedObject.key}
            />
          </div>
        ) : (
          <div className="flex flex-col justify-center gap-6 px-32 py-4 w-3/4">
            <div className="flex gap-8 justify-between items-center">
              <DefineHeader />
              <Button 
                type="primary"
                icon={<SaveOutlined />}
                onClick={() => setSaveFilterModalVisible(true)}
              >
                Save Current Filter
              </Button>
            </div>
            
            <div className={showSqlModal ? "flex flex-col gap-6 custom-query-builder" : "h-[55vh] overflow-scroll"}>
              {/* Wrap the CustomQueryBuilder with QueryBuilderProvider */}
              <QueryBuilderProvider
                availableColumns={availableColumns}
                onPreBuiltFilterSelect={handlePreBuiltFilterSelect}
                userFilters={userFilters}
                onDeleteFilter={handleDeleteFilter}
                isLoadingFilters={isLoadingFilters}
                relationships={relationships}
                isLoadingRelationships={isLoadingRelationships}
              >
                <CustomQueryBuilder
                  groups={queryGroups}
                  availableColumns={availableColumns}
                  onUpdateGroups={handleQueryUpdate}
                  onSetActiveGroup={setActiveGroupInfo}
                  filterDropdownProps={{
                    selectedObject: selectedObject
                  }}
                />
              </QueryBuilderProvider>
            </div>
          </div>
        )}
        {(matchedQueryData && selectedObject.type !== "Audience") && (
          <DefineRight 
            matchedQueryData={matchedQueryData} 
            onLoadMore={handleLoadMore}
            hasMore={hasMore}
            isLoadingMore={isLoadingMore}
            loadError={loadError}
            onRetry={handleRetry}
            objectType={getObjectType(selectedObject.key)}
            parentModel={selectedObject.name}
            totalCount={totalCount}
          />
        )}
      </div>

      <Modal
        title="Save Filter"
        open={isSaveFilterModalVisible}
        onOk={() => handleSaveFilter(queryGroups)}
        onCancel={() => {
          setSaveFilterModalVisible(false);
          setNewFilterName('');
        }}
        okButtonProps={{ disabled: !newFilterName.trim() }}
      >
        <div className="flex flex-col gap-2">
          <Input
            placeholder="Enter filter name"
            value={newFilterName}
            onChange={(e) => setNewFilterName(e.target.value)}
            onPressEnter={() => {
              if (newFilterName.trim()) {
                handleSaveFilter(queryGroups);
              }
            }}
            autoFocus
          />
          <p className="text-gray-500 text-sm">
            Note: Filter names must be unique. If a filter with this name already exists, you'll need to choose a different name.
          </p>
        </div>
      </Modal>
    </div>
  );
};

export default DefineAudience;

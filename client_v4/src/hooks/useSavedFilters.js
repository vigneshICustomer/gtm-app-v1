/**
 * Custom hook for managing saved filters in the Define Audience component
 * 
 * This hook encapsulates the logic for:
 * - Loading user-saved filters
 * - Saving new filters
 * - Deleting existing filters
 * - Managing filter modal state
 */

import { useState, useEffect, useCallback } from 'react';
import { message } from 'antd';
import { getUserFilters, saveUserFilter, deleteUserFilter } from '../services/audience';

/**
 * Hook for managing saved filters state and operations
 * 
 * @param {Object} user - The current user
 * @param {Object} selectedObject - The selected audience object
 * @returns {Object} Saved filters state and handler functions
 */
export const useSavedFilters = (user, selectedObject) => {
  const [userFilters, setUserFilters] = useState([]);
  const [isSaveFilterModalVisible, setSaveFilterModalVisible] = useState(false);
  const [newFilterName, setNewFilterName] = useState('');
  const [isLoadingFilters, setIsLoadingFilters] = useState(false);
  const [refreshId, setRefreshId] = useState(Date.now());

  /**
   * Loads user filters from the server
   */
  const loadUserFilters = useCallback(async () => {
    if (!user?.organisation_id || !user?.email) return;
    
    setIsLoadingFilters(true);
    try {
      const response = await getUserFilters(user.organisation_id, user.email, selectedObject?.id);
      if (response?.data) {
        setUserFilters(response.data);
      }
    } catch (error) {
      console.error('Error loading filters:', error);
      message.error('Failed to load saved filters');
    }
    setIsLoadingFilters(false);
  }, [user, selectedObject]);

  /**
   * Handles saving a new filter
   * 
   * @param {Array} queryGroups - The query groups to save
   */
  const handleSaveFilter = useCallback(async (queryGroups) => {
    if (!newFilterName.trim()) {
      message.error('Please enter a filter name');
      return;
    }

    if (queryGroups.length === 0) {
      message.error('No filter configuration to save');
      return;
    }

    try {
      const response = await saveUserFilter({
        name: newFilterName,
        filter_data: queryGroups,
        tenant_id: user?.organisation_id,
        user_email: user.email,
        model_id: selectedObject?.id
      });
      
      if (response.error) {
        if (response.error === 'A filter with this name already exists') {
          message.error('A filter with this name already exists. Please choose a different name.');
        } else {
          message.error('Failed to save filter');
        }
        return;
      }
      
      message.success('Filter saved successfully');
      setSaveFilterModalVisible(false);
      setNewFilterName('');
      setRefreshId(Date.now());
    } catch (error) {
      console.error('Error saving filter:', error);
      message.error('Failed to save filter');
    }
  }, [newFilterName, user, selectedObject]);

  /**
   * Handles deleting an existing filter
   * 
   * @param {string} filterId - The ID of the filter to delete
   */
  const handleDeleteFilter = useCallback(async (filterId) => {
    try {
      const response = await deleteUserFilter(filterId, user.email);
      if (response.error) {
        message.error(response.error);
        return;
      }
      message.success('Filter deleted successfully');
      loadUserFilters();
    } catch (error) {
      console.error('Error deleting filter:', error);
      message.error('Failed to delete filter');
    }
  }, [user, loadUserFilters]);

  // Load user filters when component mounts or when dependencies change
  useEffect(() => {
    loadUserFilters();
  }, [loadUserFilters, refreshId]);

  return {
    userFilters,
    isSaveFilterModalVisible,
    newFilterName,
    isLoadingFilters,
    setSaveFilterModalVisible,
    setNewFilterName,
    handleSaveFilter,
    handleDeleteFilter
  };
};

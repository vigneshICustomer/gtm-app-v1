/**
 * Custom hook for managing relationships in the Define Audience component
 * 
 * This hook encapsulates the logic for:
 * - Fetching model relationships
 * - Managing relationship loading state
 * - Error handling for relationship fetching
 */

import { useState, useEffect, useCallback } from 'react';
import { message } from 'antd';
import { getModelRelationships } from '../services/model';

/**
 * Hook for managing relationships state and operations
 * 
 * @param {Object} selectedObject - The selected audience object
 * @returns {Object} Relationships state and handler functions
 */
export const useRelationships = (selectedObject) => {
  const [relationships, setRelationships] = useState([]);
  const [isLoadingRelationships, setIsLoadingRelationships] = useState(false);

  /**
   * Fetches relationships for the selected object
   */
  const fetchRelationships = useCallback(async () => {
    if (!selectedObject?.id || selectedObject.type === "Audience") return;

    setIsLoadingRelationships(true);
    try {
      const response = await getModelRelationships({ model_id: selectedObject.id });
      if (response?.data?.success) {
        setRelationships(response.data.data);
      } else {
        throw new Error(response?.data?.error || 'Failed to fetch relationships');
      }
    } catch (error) {
      console.error('Error fetching relationships:', error);
      message.error('Failed to load relationships');
      setRelationships([]);
    } finally {
      setIsLoadingRelationships(false);
    }
  }, [selectedObject?.id, selectedObject?.type]);

  // Fetch relationships when selected object changes
  useEffect(() => {
    fetchRelationships();
  }, [fetchRelationships]);

  return {
    relationships,
    isLoadingRelationships,
    fetchRelationships
  };
};

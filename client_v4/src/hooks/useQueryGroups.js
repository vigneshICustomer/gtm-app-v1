/**
 * Custom hook for managing query groups in the Define Audience component
 * 
 * This hook encapsulates the logic for managing query groups, including:
 * - Adding/updating/removing groups and rules
 * - Handling different types of filters (property, event, relationship, etc.)
 * - Managing active groups for UI interactions
 */

import { useState, useCallback } from 'react';

/**
 * Hook for managing query groups state and operations
 * 
 * @returns {Object} Query groups state and handler functions
 */
export const useQueryGroups = () => {
  // Main state for query groups
  const [queryGroups, setQueryGroups] = useState([]);
  
  // State to track active joins for relationship filters
  const [activeJoins, setActiveJoins] = useState([]);
  
  // State to track the currently active group for UI interactions
  const [activeGroupInfo, setActiveGroupInfo] = useState(null);

  /**
   * Updates the query groups state
   * 
   * @param {Array} newGroups - The new query groups array
   */
  const handleQueryUpdate = useCallback((newGroups) => {
    setQueryGroups(newGroups);
  }, []);

  /**
   * Handles adding a property filter
   * 
   * @param {Object} rowData - The property data
   * @param {Array} currentGroupPath - Path to the current group
   * @param {string} currentGroupId - ID of the current group
   */
  const handlePropertyClick = useCallback((rowData, currentGroupPath, currentGroupId) => {
    // For segment type, we always create a new segment group
    if (rowData.type === 'segment') {
      setQueryGroups(prev => {
        const newGroup = {
          id: Date.now(),
          condition: "and",
          rules: [{
            id: Date.now(),
            ...rowData, // Preserve all properties including options
          }],
          groups: [], // Initialize empty groups array
          isSegmentGroup: true
        };
        return [...prev, newGroup];
      });
      return;
    }
    
    // If we have a group ID, find the group by ID
    if (currentGroupId) {
      // Create a deep copy of the groups
      const newGroups = JSON.parse(JSON.stringify(queryGroups));
      
      // Helper function to find a group by ID recursively
      const findGroupById = (groups, id) => {
        for (let i = 0; i < groups.length; i++) {
          if (groups[i].id === id) {
            return { group: groups[i], path: [i] };
          }
          
          if (groups[i].groups && groups[i].groups.length > 0) {
            const result = findGroupById(groups[i].groups, id);
            if (result) {
              return { 
                group: result.group, 
                path: [i, ...result.path] 
              };
            }
          }
        }
        return null;
      };
      
      const result = findGroupById(newGroups, currentGroupId);
      
      if (result) {
        // Check if there's an empty rule in the target group
        if (!result.group.rules) {
          result.group.rules = [];
        }
        
        // Find an empty rule (a rule with no field)
        const emptyRuleIndex = result.group.rules.findIndex(rule => !rule.field);
        
        if (emptyRuleIndex !== -1) {
          // Update the empty rule
          result.group.rules[emptyRuleIndex] = {
            ...result.group.rules[emptyRuleIndex],
            field: rowData.field,
            operator: "equal",
            value: "",
            type: rowData.type
          };
        } else {
          // No empty rule found, create a new one
          result.group.rules.push({
            id: Date.now(),
            field: rowData.field,
            operator: "equal",
            value: "",
            type: rowData.type
          });
        }
        
        setQueryGroups(newGroups);
        return;
      }
    }
    
    // Fallback to using path information if group ID is not available or group not found
    let groupInfo = null;
    
    if (currentGroupPath && currentGroupPath.length > 0) {
      // If currentGroupPath is provided and not empty, use it directly
      
      // The first element is the top-level group index
      const groupIndex = currentGroupPath[0];
      
      // The rest of the elements (if any) form the path to the nested group
      const path = currentGroupPath.length > 1 ? currentGroupPath.slice(1) : [];
      
      groupInfo = { groupIndex, path };
    } else if (activeGroupInfo) {
      // Fall back to activeGroupInfo if currentGroupPath is not available
      groupInfo = activeGroupInfo;
    }
    
    // If we have a group to add to, add the property to that group
    if (groupInfo) {
      // Create a deep copy of the groups
      const newGroups = JSON.parse(JSON.stringify(queryGroups));
      
      try {
        // Navigate to the target group
        let targetGroup = newGroups[groupInfo.groupIndex];
        
        if (!targetGroup) {
          throw new Error('Target group not found');
        }
        
        // Navigate through the path to find the nested group
        if (groupInfo.path && groupInfo.path.length > 0) {
          for (const index of groupInfo.path) {
            if (!targetGroup.groups || !targetGroup.groups[index]) {
              throw new Error('Nested group not found');
            }
            targetGroup = targetGroup.groups[index];
          }
        }
        
        // Check if there's an empty rule in the target group
        if (!targetGroup.rules) {
          targetGroup.rules = [];
        }
        
        // Find an empty rule (a rule with no field)
        const emptyRuleIndex = targetGroup.rules.findIndex(rule => !rule.field);
        
        if (emptyRuleIndex !== -1) {
          // Update the empty rule
          targetGroup.rules[emptyRuleIndex] = {
            ...targetGroup.rules[emptyRuleIndex],
            field: rowData.field,
            operator: "equal",
            value: "",
            type: rowData.type
          };
        } else {
          // No empty rule found, create a new one
          targetGroup.rules.push({
            id: Date.now(),
            field: rowData.field,
            operator: "equal",
            value: "",
            type: rowData.type
          });
        }
        
        setQueryGroups(newGroups);
      } catch (error) {
        // Fallback to creating a new group
        setQueryGroups(prev => {
          const newGroup = {
            id: Date.now(),
            condition: "and",
            rules: [{
              id: Date.now(),
              field: rowData.field,
              operator: "equal",
              value: "",
              type: rowData.type
            }],
            groups: [],
            isPropertyGroup: true
          };
          return [...prev, newGroup];
        });
      }
    } else {
      // If no active group, create a new property group
      setQueryGroups(prev => {
        const newGroup = {
          id: Date.now(),
          condition: "and",
          rules: [{
            id: Date.now(),
            field: rowData.field,
            operator: "equal",
            value: "",
            type: rowData.type
          }],
          groups: [],
          isPropertyGroup: true
        };
        return [...prev, newGroup];
      });
    }
  }, [queryGroups, activeGroupInfo]);

  /**
   * Handles adding a custom trait filter
   * 
   * @param {Object} rowData - The custom trait data
   */
  const handleCustomTraitClick = useCallback((rowData) => {
    setQueryGroups(prev => {
      const customTraitGroupIndex = prev.findIndex(group => group.isCustomTraitGroup);
      
      if (customTraitGroupIndex === -1) {
        // Create new custom trait group with a properly mutable array
        const newGroup = {
          id: Date.now(),
          condition: "and",
          rules: [{  // Create a new array directly
            id: Date.now(),
            field: rowData.field,
            operator: "equal",
            value: "",
            type: rowData.type
          }],
          groups: [], // Initialize empty groups array
          isCustomTraitGroup: true
        };
        return [...prev, newGroup];
      } else {
        // Check if there's an empty rule in the existing group
        const emptyRuleIndex = prev[customTraitGroupIndex].rules.findIndex(rule => !rule.field);
        
        if (emptyRuleIndex !== -1) {
          // Update the empty rule
          const newGroups = [...prev];
          newGroups[customTraitGroupIndex] = {
            ...newGroups[customTraitGroupIndex],
            rules: [...newGroups[customTraitGroupIndex].rules]
          };
          
          newGroups[customTraitGroupIndex].rules[emptyRuleIndex] = {
            ...newGroups[customTraitGroupIndex].rules[emptyRuleIndex],
            field: rowData.field,
            operator: "equal",
            value: "",
            type: rowData.type
          };
          
          return newGroups;
        } else {
          // No empty rule found, create a new one
          const newRules = [
            ...prev[customTraitGroupIndex].rules,
            {
              id: Date.now(),
              field: rowData.field,
              operator: "equal",
              value: "",
              type: rowData.type
            }
          ];

          const newGroups = [...prev];
          newGroups[customTraitGroupIndex] = {
            ...newGroups[customTraitGroupIndex],
            rules: newRules
          };
          return newGroups;
        }
      }
    });
  }, []);

  /**
   * Handles adding a relationship filter
   * 
   * @param {Array} newColumns - The new columns to add
   * @param {Object} relationInfo - Information about the relationship
   */
  const handleRelationshipFilterEntry = useCallback((newColumns, relationInfo) => {
    if (!relationInfo.targetTable) {
      console.error('Missing targetTable in relationInfo:', relationInfo);
      return;
    }
    
    const newGroup = {
      id: Date.now(),
      condition: "and",
      rules: [{  // Create a new array directly
        id: Date.now(),
        field: newColumns[0].field,
        operator: "equal",
        value: "",
        type: newColumns[0].type
      }],
      groups: [], // Initialize empty groups array
      isRelationship: true,
      relationLabel: relationInfo.label,
      columns: [...newColumns], // Ensure columns array is also mutable
      targetTable: relationInfo.targetTable
    };

    setQueryGroups(prev => [...prev, newGroup]);
    
    if (relationInfo) {
      setActiveJoins(prev => {
        const exists = prev.some(
          join => 
            join.sourceTable === relationInfo.sourceTable && 
            join.targetTable === relationInfo.targetTable &&
            join.alias === relationInfo.alias
        );
        if (!exists) {
          return [...prev, {
            sourceTable: relationInfo.sourceTable,
            targetTable: relationInfo.targetTable,
            sourceColumn: relationInfo.sourceColumn,
            targetColumn: relationInfo.targetColumn,
            alias: relationInfo.alias,
            targetQuery: relationInfo.targetQuery
          }];
        }
        return prev;
      });
    }
  }, []);

  /**
   * Handles adding an event filter
   * 
   * @param {Object} eventProperty - The event property data
   */
  const handleEventClick = useCallback((eventProperty) => {
    setQueryGroups(prev => {
      // Find existing event group or create new one
      const eventGroupIndex = prev.findIndex(group => group.isEventGroup);
      
      if (eventGroupIndex === -1) {
        // Create new event group with initial condition
        const newGroup = {
          id: Date.now(),
          condition: "and",
          isEventGroup: true,
          conditions: [{
            event: "Purchase Completed",
            count: 1,
            properties: [{
              field: eventProperty.field,
              operator: "equals",
              value: "",
              type: eventProperty.type,
              label: eventProperty.label
            }],
            timeWindow: null
          }],
          // Keep rules array for SQL generation
          rules: [{
            id: Date.now(),
            field: "event_count",
            operator: "greaterthan",
            value: "0",
            type: "number",
            isEventProperty: true
          }, {
            id: Date.now(),
            field: "event_type",
            operator: "equal",
            value: "Purchase Completed",
            type: "string",
            isEventProperty: true
          }, {
            id: Date.now(),
            field: eventProperty.field,
            operator: "equals",
            value: "",
            type: eventProperty.type,
            isEventProperty: true,
            label: eventProperty.label
          }],
          groups: [] // Initialize empty groups array
        };
        return [...prev, newGroup];
      } else {
        // Add new property to existing event group's first condition
        const newGroups = [...prev];
        const currentGroup = newGroups[eventGroupIndex];
        
        if (!currentGroup.conditions?.[0]) {
          currentGroup.conditions = [{
            event: "Purchase Completed",
            count: 1,
            properties: [],
            timeWindow: null
          }];
        }

        currentGroup.conditions[0].properties.push({
          field: eventProperty.field,
          operator: "equals",
          value: "",
          type: eventProperty.type,
          label: eventProperty.label
        });

        // Update rules array for SQL generation
        currentGroup.rules.push({
          id: Date.now(),
          field: eventProperty.field,
          operator: "equals",
          value: "",
          type: eventProperty.type,
          isEventProperty: true,
          label: eventProperty.label
        });

        return newGroups;
      }
    });
  }, []);

  /**
   * Handles loading a pre-built filter
   * 
   * @param {Array} filter - The pre-built filter to load
   */
  const handlePreBuiltFilterSelect = useCallback((filter) => {
    setQueryGroups(filter);
  }, []);

  return {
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
  };
};

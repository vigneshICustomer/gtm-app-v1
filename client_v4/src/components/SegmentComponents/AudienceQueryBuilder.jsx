import React, { useState, useCallback } from 'react';
import CustomQueryBuilder from './CustomQueryBuilder/CustomQueryBuilder';

const AudienceQueryBuilder = ({ formattedColumnsData, handleRuleChange }) => {
  // Initialize state with separate groups for relations and properties
  const [groups, setGroups] = useState([
    {
      id: 'relations-group',
      condition: 'and',
      rules: [],
      isRelationship: true,
      label: 'Relations Filter'
    },
    {
      id: 'properties-group',
      condition: 'and',
      rules: [],
      isPropertyGroup: true,
      label: 'Properties Filter'
    }
  ]);

  // Ensure each column object has all required properties
  const safeFormattedColumnsData = formattedColumnsData.map(col => ({
    field: col.field,
    label: col.label,
    type: col.type || 'string',
    values: col.values || [],
    template: col.template || null,
    format: col.format,
    step: col.step,
    min: col.min,
    max: col.max,
    joinInfo: col.joinInfo || null
  }));

  // Filter available columns based on group type
  const getAvailableColumns = (groupId) => {
    if (groupId === 'relations-group') {
      return safeFormattedColumnsData.filter(col => col.field.includes('.'));
    } else if (groupId === 'properties-group') {
      return safeFormattedColumnsData.filter(col => !col.field.includes('.'));
    }
    return safeFormattedColumnsData;
  };

  // Check if a group has valid rules
  const hasValidRules = (group) => {
    if (!group?.rules?.length) return false;
    return group.rules.some(rule => 
      rule.field && 
      rule.operator && 
      (rule.operator === 'has_records' || rule.value?.trim())
    );
  };

  // Get required joins based on active rules
  const getRequiredJoins = (groups) => {
    // Find the relation group
    const relationGroup = groups.find(g => g.isRelationship);

    // If no relation group or no valid rules, return empty array
    if (!relationGroup || !hasValidRules(relationGroup)) {
      return [];
    }

    // Get unique tables used in relation rules
    const usedTables = new Set(
      relationGroup.rules
        .filter(rule => 
          rule.field && 
          rule.field.includes('.') && 
          rule.operator && 
          (rule.operator === 'has_records' || rule.value?.trim())
        )
        .map(rule => rule.field.split('.')[0])
    );

    // If no tables are used, return empty array
    if (usedTables.size === 0) {
      return [];
    }

    // Get joins only for used tables
    return safeFormattedColumnsData
      .filter(col => {
        if (!col.joinInfo) return false;
        return usedTables.has(col.joinInfo.targetTable);
      })
      .map(col => col.joinInfo)
      .filter((join, index, self) => 
        // Remove duplicate joins
        index === self.findIndex(j => 
          j.sourceTable === join.sourceTable && 
          j.targetTable === join.targetTable
        )
      );
  };

  // Filter out empty groups and rules
  const cleanGroups = (groups) => {
    return groups
      .map(group => ({
        ...group,
        // Only keep valid rules
        rules: (group.rules || []).filter(rule => 
          rule.field && 
          rule.operator && 
          (rule.operator === 'has_records' || rule.value?.trim())
        )
      }))
      .filter(group => {
        // Always keep property group
        if (group.isPropertyGroup) return true;
        // Only keep relation group if it has valid rules
        if (group.isRelationship) return hasValidRules(group);
        return false;
      });
  };

  // Handle updates to the query builder groups
  const handleUpdateGroups = useCallback((updatedGroup, groupId) => {
    setGroups(prevGroups => {
      // Create new groups array with the updated group
      const newGroups = prevGroups.map(group => {
        if (group.id === groupId) {
          // If the updated group has no rules, keep the group but clear its rules
          return {
            ...group,
            ...updatedGroup[0],
            rules: updatedGroup[0].rules || []
          };
        }
        return group;
      });

      // Clean all groups
      const cleanedGroups = cleanGroups(newGroups);

      // Check if relation group has valid rules
      const relationGroup = cleanedGroups.find(g => g.isRelationship);
      const hasValidRelationRules = hasValidRules(relationGroup);

      // Only get joins if there are valid relation rules
      const joins = hasValidRelationRules ? getRequiredJoins(cleanedGroups) : [];

      // Create the complete rules object
      const rulesWithJoins = {
        groups: newGroups, // Keep original groups for UI
        cleanedGroups: cleanedGroups, // Send cleaned groups for query generation
        joins: joins // Only include joins if there are valid relation rules
      };

      // Pass the updated rules to the parent component
      handleRuleChange(rulesWithJoins);

      return newGroups;
    });
  }, [handleRuleChange, safeFormattedColumnsData]);

  // Handle query changes
  const handleQueryChange = useCallback((query) => {
    console.log('Generated SQL Query:', query);
  }, []);

  return (
    <div className="w-full space-y-6">
      {groups.map((group) => (
        <CustomQueryBuilder
          key={group.id}
          groups={[{ ...group }]}
          availableColumns={getAvailableColumns(group.id)}
          onUpdateGroups={(newGroups) => handleUpdateGroups(newGroups, group.id)}
          onQueryChange={handleQueryChange}
        />
      ))}
    </div>
  );
};

export default AudienceQueryBuilder;

/**
 * CustomQueryBuilder Component
 * 
 * This component is the main container for the query builder.
 * It has been refactored to use the QueryBuilderContext to reduce prop drilling.
 */

import React from 'react';
import RuleGroup from './RuleGroup';
import EventFilterGroup from '../EventFilter/EventFilterGroup';
import FilterDropdown from '../FilterDropdown';
import { Button } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useQueryBuilder } from '../../../contexts/QueryBuilderContext.jsx';

const CustomQueryBuilder = ({
  groups,
  availableColumns,
  onUpdateGroups,
  onQueryChange,
  filterDropdownProps,
  onSetActiveGroup
}) => {
  // Access shared state from context
  const {
    setActiveGroupInfo,
    handleQueryUpdate
  } = useQueryBuilder();
  // Notify parent component when query changes
  React.useEffect(() => {
    if (onQueryChange) {
      const whereClause = generateWhereClause(groups);
      onQueryChange(whereClause);
    }
  }, [groups, onQueryChange]);

  // Helper function to create a deep copy of groups with proper array handling
  const createGroupsCopy = () => {
    return groups.map(group => ({
      ...group,
      rules: Array.isArray(group.rules) ? [...group.rules] : [],
      groups: Array.isArray(group.groups) ? group.groups.map(nestedGroup => ({
        ...nestedGroup,
        rules: Array.isArray(nestedGroup.rules) ? [...nestedGroup.rules] : [],
        groups: Array.isArray(nestedGroup.groups) ? [...nestedGroup.groups] : []
      })) : []
    }));
  };

  // Add a new top-level group
  const handleAddTopLevelGroup = () => {
    const newGroup = {
      id: Date.now(),
      condition: 'and',
      rules: [],
      groups: [],
      isPropertyGroup: true
    };
    
    // Add the new group to the groups array
    const newGroups = [...groups, newGroup];
    onUpdateGroups(newGroups);
    handleQueryUpdate(newGroups);
    
    // Set the newly created group as the active group
    const newGroupIndex = groups.length;
    setActiveGroupInfo({
      groupIndex: newGroupIndex,
      path: []
    });
    
    console.log('Set new group as active:', {
      groupIndex: newGroupIndex,
      path: []
    });
  };

  // Add a rule to a group at any nesting level
  const handleAddRule = (groupIndex, path = []) => {
    // Create a deep copy of the groups
    const newGroups = createGroupsCopy();
    
    // Navigate to the target group
    let targetGroup = newGroups[groupIndex];
    for (const index of path) {
      targetGroup = targetGroup.groups[index];
    }
    
    // For segment groups or event groups, don't allow adding new rules directly
    if (targetGroup.isSegmentGroup || targetGroup.isEventGroup) {
      return;
    }

    // Create and add a new empty rule (without a field)
    // This will be updated when the user selects a field
    const newRule = {
      id: Date.now(),
      field: '', // Empty field indicates this is a new rule waiting for field selection
      operator: 'equal',
      value: '',
      type: 'string'
    };

    targetGroup.rules.push(newRule);
    onUpdateGroups(newGroups);
  };
  
  // Add a rule with a specific field to a group
  const handleAddRuleWithField = (groupIndex, path = [], field) => {
    // Create a deep copy of the groups
    const newGroups = createGroupsCopy();
    
    // Navigate to the target group
    let targetGroup = newGroups[groupIndex];
    for (const index of path) {
      targetGroup = targetGroup.groups[index];
    }
    
    // For segment groups or event groups, don't allow adding new rules directly
    if (targetGroup.isSegmentGroup || targetGroup.isEventGroup) {
      return;
    }

    // Create and add the new rule with the specified field
    const newRule = {
      id: Date.now(),
      field: field.field,
      operator: 'equal',
      value: '',
      type: field.type
    };

    targetGroup.rules.push(newRule);
    onUpdateGroups(newGroups);
  };

  // Add a nested group to a parent group
  const handleAddNestedGroup = (groupIndex, path = []) => {
    // Create a deep copy of the groups
    const newGroups = createGroupsCopy();
    
    // Navigate to the target group
    let targetGroup = newGroups[groupIndex];
    for (const index of path) {
      targetGroup = targetGroup.groups[index];
    }
    
    // Create and add the new nested group
    const newNestedGroup = {
      id: Date.now(),
      condition: 'and',
      rules: [],
      groups: [],
      isPropertyGroup: true
    };
    
    // Add the new nested group
    targetGroup.groups.push(newNestedGroup);
    
    // Get the index of the newly added nested group
    const nestedGroupIndex = targetGroup.groups.length - 1;
    
    // Update the groups
    onUpdateGroups(newGroups);
    
    // Set the newly created nested group as the active group
    if (onSetActiveGroup) {
      // For top-level groups
      if (path.length === 0) {
        onSetActiveGroup({
          groupIndex: groupIndex,
          path: [nestedGroupIndex]
        });
        
        console.log('Set new nested group as active (top-level):', {
          groupIndex,
          path: [nestedGroupIndex]
        });
      } else {
        // For nested groups, we need to construct the full path
        onSetActiveGroup({
          groupIndex: groupIndex,
          path: [...path, nestedGroupIndex]
        });
        
        console.log('Set new nested group as active (nested):', {
          groupIndex,
          path: [...path, nestedGroupIndex]
        });
      }
    }
  };

  // Delete a group at any nesting level
  const handleDeleteGroup = (groupIndex, path = []) => {
    // If no path is provided, it's a top-level group
    if (path.length === 0) {
      const newGroups = groups.filter((_, index) => index !== groupIndex);
      onUpdateGroups(newGroups);
      return;
    }
    
    // Create a deep copy of the groups
    const newGroups = createGroupsCopy();
    
    // Navigate to the parent group
    let parentGroup = newGroups[groupIndex];
    for (let i = 0; i < path.length - 1; i++) {
      parentGroup = parentGroup.groups[path[i]];
    }
    
    // Remove the group from its parent
    const lastIndex = path[path.length - 1];
    parentGroup.groups = parentGroup.groups.filter((_, index) => index !== lastIndex);
    
    onUpdateGroups(newGroups);
  };
  
  // Copy a group at any nesting level
  const handleCopyGroup = (groupIndex, path = []) => {
    // Create a deep copy of the groups
    const newGroups = createGroupsCopy();
    
    // If it's a top-level group
    if (path.length === 0) {
      // Get the group to copy
      const groupToCopy = JSON.parse(JSON.stringify(newGroups[groupIndex]));
      
      // Generate a new ID for the copied group
      groupToCopy.id = Date.now();
      
      // Add the copied group to the groups array
      newGroups.push(groupToCopy);
      onUpdateGroups(newGroups);
      return;
    }
    
    // For nested groups
    // Navigate to the parent group
    let parentGroup = newGroups[groupIndex];
    for (let i = 0; i < path.length - 1; i++) {
      parentGroup = parentGroup.groups[path[i]];
    }
    
    // Get the group to copy
    const lastIndex = path[path.length - 1];
    const groupToCopy = JSON.parse(JSON.stringify(parentGroup.groups[lastIndex]));
    
    // Generate a new ID for the copied group
    groupToCopy.id = Date.now();
    
    // Add the copied group to the parent's groups array
    parentGroup.groups.push(groupToCopy);
    
    onUpdateGroups(newGroups);
  };

  // Update a rule at any nesting level
  const handleUpdateRule = (groupIndex, ruleIndex, updatedRule, path = []) => {
    const newGroups = createGroupsCopy();
    
    // Navigate to the target group
    let targetGroup = newGroups[groupIndex];
    for (const index of path) {
      targetGroup = targetGroup.groups[index];
    }
    
    if (targetGroup && Array.isArray(targetGroup.rules)) {
      let finalRule = { ...updatedRule };
      
      // Apply specific rule type handling
      if (targetGroup.isSegmentGroup) {
        finalRule.type = 'segment';
        finalRule.options = targetGroup.rules[ruleIndex].options;
      } else if (targetGroup.isEventGroup) {
        finalRule.isEventProperty = true;
        finalRule.label = targetGroup.rules[ruleIndex].label;
      } else {
        finalRule.type = availableColumns.find(f => f.field === updatedRule.field)?.type || updatedRule.type;
      }
      
      targetGroup.rules[ruleIndex] = finalRule;
    }

    onUpdateGroups(newGroups);
  };

  // Delete a rule at any nesting level
  const handleDeleteRule = (groupIndex, ruleIndex, path = []) => {
    const newGroups = createGroupsCopy();
    
    // Navigate to the target group
    let targetGroup = newGroups[groupIndex];
    for (const index of path) {
      targetGroup = targetGroup.groups[index];
    }
    
    if (targetGroup && Array.isArray(targetGroup.rules)) {
      targetGroup.rules = targetGroup.rules.filter((_, idx) => idx !== ruleIndex);
    }

    onUpdateGroups(newGroups);
  };
  
  // Copy a rule at any nesting level
  const handleCopyRule = (groupIndex, ruleIndex, path = []) => {
    const newGroups = createGroupsCopy();
    
    // Navigate to the target group
    let targetGroup = newGroups[groupIndex];
    for (const index of path) {
      targetGroup = targetGroup.groups[index];
    }
    
    if (targetGroup && Array.isArray(targetGroup.rules)) {
      // Create a deep copy of the rule
      const ruleToCopy = JSON.parse(JSON.stringify(targetGroup.rules[ruleIndex]));
      
      // Generate a new ID for the copied rule
      ruleToCopy.id = Date.now();
      
      // Add the copied rule to the group
      targetGroup.rules.push(ruleToCopy);
    }

    onUpdateGroups(newGroups);
  };

  // Change the condition of a group at any nesting level
  const handleConditionChange = (groupIndex, newCondition, path = []) => {
    const newGroups = createGroupsCopy();
    
    // Navigate to the target group
    let targetGroup = newGroups[groupIndex];
    for (const index of path) {
      targetGroup = targetGroup.groups[index];
    }
    
    if (targetGroup) {
      targetGroup.condition = newCondition;
    }

    onUpdateGroups(newGroups);
  };

  const handleUpdateEventGroup = (groupIndex, updatedGroup) => {
    const newGroups = [...groups];
    newGroups[groupIndex] = updatedGroup;
    onUpdateGroups(newGroups);
  };

  // Recursive function to render a group and its nested groups
  const renderGroup = (group, groupIndex, path = []) => {
    if (group.isEventGroup) {
      return (
        <EventFilterGroup
          key={`event-${groupIndex}-${path.join('-')}`}
          group={group}
          onUpdateGroup={(updatedGroup) => handleUpdateEventGroup(groupIndex, updatedGroup)}
          onDeleteGroup={() => handleDeleteGroup(groupIndex, path)}
          onCopyGroup={() => handleCopyGroup(groupIndex, path)}
        />
      );
    }
    
    // Create a new path that includes the current group index
    const fullPath = path.length === 0 ? [groupIndex] : [...path];
    
    console.log('Rendering group:', { groupIndex, path, fullPath, group });
    
    return (
      <RuleGroup
        key={`${group.id}-${groupIndex}-${path.join('-')}`}
        group={group}
        path={fullPath}
        onAddRule={() => handleAddRule(groupIndex, path)}
        onAddNestedGroup={() => handleAddNestedGroup(groupIndex, path)}
        onDeleteGroup={() => handleDeleteGroup(groupIndex, path)}
        onCopyGroup={() => handleCopyGroup(groupIndex, path)}
        onUpdateRule={(ruleIndex, updatedRule) => 
          handleUpdateRule(groupIndex, ruleIndex, updatedRule, path)
        }
        onDeleteRule={(ruleIndex) => handleDeleteRule(groupIndex, ruleIndex, path)}
        onCopyRule={(ruleIndex) => handleCopyRule(groupIndex, ruleIndex, path)}
        onConditionChange={(value) => handleConditionChange(groupIndex, value, path)}
        availableFields={availableColumns}
        renderNestedGroup={(nestedGroup, nestedIndex) => {
          // For nested groups, we need to pass the correct path
          // The path should include the current path plus the index of the nested group
          const nestedPath = [...path, nestedIndex];
          console.log('Rendering nested group:', { 
            groupIndex, 
            nestedIndex, 
            path, 
            nestedPath,
            nestedGroup 
          });
          // Make sure we're passing the correct path to the nested group
          console.log('Passing path to nested group:', nestedPath);
          return renderGroup(nestedGroup, groupIndex, nestedPath);
        }}
        filterDropdownProps={{
          ...filterDropdownProps,
          // Pass the current group's path and ID to the filter dropdown
          currentGroupPath: fullPath,
          currentGroupId: group.id
        }}
      />
    );
  };

  return (
    <div className="space-y-6 bg-white p-6 rounded-lg shadow-sm">
      <div className="space-y-4">
        {groups.map((group, groupIndex) => (
          <div key={`cohort-${groupIndex}`} className="relative">
            {renderGroup(group, groupIndex)}
          </div>
        ))}
        
        {groups.length === 0 && (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-gray-500 text-[15px]">
              No filters added yet. Use the "Add Group" button below to start defining your Segments.
            </p>
          </div>
        )}
      </div>
      
      {/* Bottom actions */}
      <div className="flex justify-start items-center pt-2">
        <Button 
          type="default"
          icon={<PlusOutlined />}
          onClick={handleAddTopLevelGroup}
          className="flex items-center"
        >
          Add Group
        </Button>
      </div>

      <style jsx>{`
        :global(*) {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, 
                       "Helvetica Neue", Arial, sans-serif;
        }
      `}</style>
    </div>
  );
};

export default CustomQueryBuilder;

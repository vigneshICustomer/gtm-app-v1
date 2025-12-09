/**
 * RuleGroup Component
 * 
 * This component renders a group of rules in the query builder.
 * It has been refactored to use the QueryBuilderContext to reduce prop drilling.
 */

import React, { useMemo } from 'react';
import { Button } from 'antd';
import { DeleteOutlined, CalendarOutlined, PlusOutlined, CopyOutlined } from '@ant-design/icons';
import RuleComponent from './RuleComponent';
import EventFilterGroup from '../EventFilter/EventFilterGroup';
import { useQueryBuilder } from '../../../contexts/QueryBuilderContext.jsx';

const RuleGroup = ({
  group,
  path = [],
  onAddRule,
  onAddNestedGroup,
  onDeleteGroup,
  onCopyGroup,
  onUpdateRule,
  onDeleteRule,
  onCopyRule,
  onConditionChange,
  availableFields,
  renderNestedGroup,
  filterDropdownProps
}) => {
  // Access shared state from context
  const {
    setActiveGroupInfo,
    availableColumns
  } = useQueryBuilder();
  const conditions = [
    { value: 'and', label: 'AND' },
    { value: 'or', label: 'OR' }
  ];

  // Get the appropriate fields based on group type
  const groupFields = useMemo(() => {
    if (group.isSegmentGroup) {
      // For segment groups, we want to preserve the original rule structure
      return group.rules?.[0]?.options ? [{
        field: 'segment',
        label: 'Segment',
        type: 'segment',
        options: group.rules[0].options
      }] : [];
    } else if (group.isEventGroup) {
      // For event groups, fields are handled by EventFilterGroup
      return [];
    } else if (group.isRelationship) {
      return group.columns || [];
    } else if (group.isPropertyGroup) {
      return availableFields.filter(field => 
        !field.field.includes('.') && 
        field.field.toLowerCase().slice(-2) !== '_c'
      );
    } else if (group.isCustomTraitGroup) {
      return availableFields.filter(field => 
        field.field.toLowerCase().slice(-2) === '_c'
      );
    }
    return availableFields;
  }, [group, availableFields]);

  // Get styling properties based on group type
  const groupStyles = useMemo(() => {
    const styles = {
      backgroundColor: 'bg-gray-100',
      label: 'Filters',
      icon: null
    };
    
    if (group.isSegmentGroup) {
      styles.backgroundColor = 'bg-purple-50';
      styles.label = 'Segment Filters';
    } else if (group.isEventGroup) {
      styles.backgroundColor = 'bg-orange-50';
      styles.label = 'Event Filters';
      styles.icon = <CalendarOutlined className="text-orange-500 mr-2" />;
    } else if (group.isRelationship) {
      styles.backgroundColor = 'bg-blue-50';
      styles.label = group.relationLabel || 'Relationship Filters';
    } else if (group.isPropertyGroup) {
      styles.label = 'Property Filters';
    } else if (group.isCustomTraitGroup) {
      styles.label = 'Custom Trait Filters';
    }
    
    return styles;
  }, [group]);

  // If this is an event group, render EventFilterGroup instead
  if (group.isEventGroup) {
    return (
      <EventFilterGroup
        group={group}
        onUpdateGroup={(updatedGroup) => {
          onUpdateRule(0, {
            ...updatedGroup,
            isEventGroup: true
          });
        }}
        onDeleteGroup={onDeleteGroup}
      />
    );
  }

  // Handle rule updates while preserving special properties
  const handleRuleUpdate = (index, updatedRule) => {
    if (group.isSegmentGroup) {
      // Preserve options and type for segment rules
      onUpdateRule(index, {
        ...updatedRule,
        type: 'segment',
        options: group.rules[0].options
      });
    } else if (group.isEventGroup) {
      // Event rules are handled by EventFilterGroup
      onUpdateRule(index, {
        ...updatedRule,
        isEventProperty: true,
        label: group.rules[index].label
      });
    } else {
      onUpdateRule(index, updatedRule);
    }
  };

  // Calculate nesting level for visual indentation
  const nestingLevel = path.length;
  const indentClass = `pl-${6 + nestingLevel * 4}`;

  // Function to handle adding a rule and setting this group as active
  const handleAddRuleClick = () => {
    // Set the active group using the context
    setActiveGroupInfo({
      groupId: group.id
    });
    
    // Log the active group for debugging
    console.log("Set active group:", {
      groupId: group.id
    });
    
    // Call the original onAddRule function
    onAddRule();
  };

  return (
    <div className={`relative ${indentClass} bg-gray-50 rounded-lg p-4 mb-4 group-container`}>
      {/* Vertical line with color based on group type */}
      <div className={`absolute left-0 top-0 bottom-0 w-[3px] ${groupStyles.backgroundColor}`}></div>

      <div className="space-y-3">
        {/* Group Header */}
        <div className="flex items-center justify-between mb-4 group-header">
          <div className="flex items-center gap-3">
            <div className="flex rounded-md overflow-hidden shadow-sm">
              {conditions.map((condition) => (
                <button
                  key={condition.value}
                  onClick={() => onConditionChange(condition.value)}
                  className={`px-3 py-1.5 text-sm font-medium transition-colors
                    ${group.condition === condition.value
                      ? 'bg-gray-900 text-white'
                      : 'bg-white text-gray-600 hover:bg-gray-50'}`}
                  style={{
                    borderRight: condition.value === 'and' ? '1px solid #E5E7EB' : 'none'
                  }}
                >
                  {condition.label}
                </button>
              ))}
            </div>
            <span className="text-gray-600 text-sm font-medium flex items-center">
              {groupStyles.icon}
              {groupStyles.label}
            </span>
          </div>
          
          {/* Group action buttons */}
          <div className="flex items-center gap-2">
            {/* Copy Group button */}
            <CopyOutlined
              className="text-gray-400 cursor-pointer hover:text-blue-500 transition-colors p-1"
              onClick={onCopyGroup}
              title="Copy group"
            />
            
            {/* Delete Group button */}
            <DeleteOutlined
              className="text-gray-400 cursor-pointer hover:text-red-500 transition-colors p-1"
              onClick={onDeleteGroup}
              title="Delete group"
            />
          </div>
        </div>

        {/* Rules */}
        <div className="space-y-2 rules-container">
          {group.rules?.map((rule, index) => (
            <div key={`rule-${index}`} className="rule-container">
              <RuleComponent
                rule={rule}
                availableFields={groupFields}
                onFieldChange={(value) => handleRuleUpdate(index, { ...rule, field: value })}
                onOperatorChange={(value) => handleRuleUpdate(index, { ...rule, operator: value })}
                onValueChange={(value) => handleRuleUpdate(index, { ...rule, value })}
                onDelete={() => onDeleteRule(index)}
                onCopy={() => onCopyRule(index)}
                filterDropdownProps={{
                  ...filterDropdownProps,
                  currentGroupPath: path, // Ensure RuleComponent gets the correct path for this group
                  currentGroupId: group.id // Pass the group ID to the FilterDropdown component
                }}
              />
            </div>
          ))}
        </div>
        
        {/* Nested Groups */}
        {group.groups && group.groups.length > 0 && (
          <div className="nested-groups space-y-4 mt-4 pl-6 border-l-2 border-gray-300 ml-4">
            {group.groups.map((nestedGroup, nestedIndex) => 
              renderNestedGroup(nestedGroup, nestedIndex)
            )}
          </div>
        )}
        
        {/* Group Actions */}
        <div className="flex gap-4 mt-4">
          <Button
            type="default"
            icon={<PlusOutlined />}
            onClick={handleAddRuleClick}
            className="flex items-center"
          >
            Add rule
          </Button>
          
          <Button
            type="default"
            icon={<PlusOutlined />}
            onClick={onAddNestedGroup}
            className="flex items-center"
          >
            Add inner group
          </Button>
        </div>
      </div>

      <style jsx>{`
        .group-container {
          position: relative;
          margin-bottom: 16px;
        }
        
        .rule-container {
          position: relative;
          margin-bottom: 10px;
        }
        
        :global(.ant-btn-text) {
          border: none !important;
          box-shadow: none !important;
          padding: 4px 12px !important;
          height: 32px !important;
        }
        
        :global(.ant-btn-text:hover) {
          background: #F3F4F6 !important;
          color: #374151 !important;
        }
      `}</style>
    </div>
  );
};

export default RuleGroup;

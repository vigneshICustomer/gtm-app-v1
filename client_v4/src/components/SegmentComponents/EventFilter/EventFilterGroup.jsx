import React from 'react';
import { Button, DatePicker } from 'antd';
import { PlusOutlined, DeleteOutlined, CalendarOutlined, CopyOutlined } from '@ant-design/icons';
import FilterCondition from './FilterCondition';
import dayjs from 'dayjs';

const { RangePicker } = DatePicker;

const EventFilterGroup = ({ group, onUpdateGroup, onDeleteGroup, onCopyGroup }) => {
  const addCondition = () => {
    const newCondition = {
      event: "",
      eventType: "",
      count: 1,
      properties: [],
      timeWindow: null
    };

    onUpdateGroup({
      ...group,
      conditions: [...(group.conditions || []), newCondition]
    });
  };

  const updateCondition = (index, updatedCondition) => {
    const newConditions = [...(group.conditions || [])];
    newConditions[index] = updatedCondition;

    // Convert condition to rules for SQL generation
    const rules = [];
    
    // Add count rule if greater than 1
    if (updatedCondition.count > 1) {
      rules.push({
        field: "event_count",
        operator: "greaterthan",
        value: updatedCondition.count.toString(),
        type: "number",
        isEventProperty: true,
        eventCategory: updatedCondition.eventType,
        event: updatedCondition.event
      });
    }

    // Add event type rule
    if (updatedCondition.event) {
      rules.push({
        field: "event_type",
        operator: "equal",
        value: updatedCondition.event,
        type: "string",
        isEventProperty: true,
        eventCategory: updatedCondition.eventType,
        event: updatedCondition.event
      });
    }

    // Add property rules
    updatedCondition.properties?.forEach(prop => {
      rules.push({
        field: prop.field,
        operator: prop.operator,
        value: prop.value,
        type: prop.type,
        isEventProperty: true,
        eventCategory: updatedCondition.eventType,
        event: updatedCondition.event,
        label: prop.label
      });
    });

    // Add time window rule if present
    if (updatedCondition.timeWindow) {
      rules.push({
        field: "date",
        operator: "between",
        value: `${updatedCondition.timeWindow[0].format('YYYY-MM-DD')}|${updatedCondition.timeWindow[1].format('YYYY-MM-DD')}`,
        type: "date",
        isEventProperty: true,
        eventCategory: updatedCondition.eventType,
        event: updatedCondition.event
      });
    }

    onUpdateGroup({
      ...group,
      conditions: newConditions,
      rules
    });
  };

  const removeCondition = (index) => {
    const newConditions = [...(group.conditions || [])];
    newConditions.splice(index, 1);
    onUpdateGroup({
      ...group,
      conditions: newConditions,
      // Regenerate rules for remaining conditions
      rules: newConditions.flatMap(condition => {
        const rules = [];
        
        if (condition.count > 1) {
          rules.push({
            field: "event_count",
            operator: "greaterthan",
            value: condition.count.toString(),
            type: "number",
            isEventProperty: true,
            eventCategory: condition.eventType,
            event: condition.event
          });
        }

        if (condition.event) {
          rules.push({
            field: "event_type",
            operator: "equal",
            value: condition.event,
            type: "string",
            isEventProperty: true,
            eventCategory: condition.eventType,
            event: condition.event
          });
        }

        condition.properties?.forEach(prop => {
          rules.push({
            field: prop.field,
            operator: prop.operator,
            value: prop.value,
            type: prop.type,
            isEventProperty: true,
            eventCategory: condition.eventType,
            event: condition.event,
            label: prop.label
          });
        });

        if (condition.timeWindow) {
          rules.push({
            field: "date",
            operator: "between",
            value: `${condition.timeWindow[0].format('YYYY-MM-DD')}|${condition.timeWindow[1].format('YYYY-MM-DD')}`,
            type: "date",
            isEventProperty: true,
            eventCategory: condition.eventType,
            event: condition.event
          });
        }

        return rules;
      })
    });
  };

  const handleTimeWindowChange = (index, dates) => {
    const newConditions = [...(group.conditions || [])];
    newConditions[index] = {
      ...newConditions[index],
      timeWindow: dates
    };
    updateCondition(index, newConditions[index]);
  };

  return (
    <div className="relative pl-6">
      {/* Vertical line with orange color for event group */}
      <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-orange-50"></div>

      <div className="space-y-3">
        {/* Group Header */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <CalendarOutlined className="text-orange-500 mr-2" />
            <span className="text-gray-600 text-sm font-medium">
              Event Filters
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Button 
              type="text"
              icon={<PlusOutlined className="text-gray-500" />}
              onClick={addCondition}
              className="flex items-center hover:bg-gray-50 text-gray-600 font-medium"
            >
              Add Event
            </Button>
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

        {/* Event Conditions */}
        <div className="space-y-4">
          {group.conditions?.map((condition, index) => (
            <div key={index} className="space-y-2">
              <FilterCondition
                condition={condition}
                onUpdate={(updatedCondition) => updateCondition(index, updatedCondition)}
                onRemove={() => removeCondition(index)}
              />
              <div className="ml-4 flex items-center gap-2">
                <CalendarOutlined className="text-gray-400" />
                <RangePicker
                  value={condition.timeWindow}
                  onChange={(dates) => handleTimeWindowChange(index, dates)}
                  placeholder={['Start Date', 'End Date']}
                  className="w-64"
                />
              </div>
            </div>
          ))}

          {(!group.conditions || group.conditions.length === 0) && (
            <div className="text-center py-8 bg-gray-50 rounded-lg">
              <p className="text-gray-500 text-[15px]">
                No event filters added yet. Click "Add Event" to start defining event conditions.
              </p>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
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

export default EventFilterGroup;

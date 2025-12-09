import React from 'react';
import { Select, InputNumber, Button, Card } from 'antd';
import { PlusOutlined, CloseOutlined } from '@ant-design/icons';
import PropertyFilter from './PropertyFilter';
import { eventDefinitions } from './eventDefinitions';

const { Option } = Select;

const FilterCondition = ({ condition, onUpdate, onRemove }) => {
  const addProperty = () => {
    if (!condition.properties) {
      condition.properties = [];
    }
    onUpdate({
      ...condition,
      properties: [
        ...condition.properties,
        { field: "", operator: "equals", value: "", type: "string" }
      ]
    });
  };

  const updateProperty = (index, property) => {
    const newProperties = [...(condition.properties || [])];
    newProperties[index] = property;
    onUpdate({ ...condition, properties: newProperties });
  };

  const removeProperty = (index) => {
    const newProperties = [...(condition.properties || [])];
    newProperties.splice(index, 1);
    onUpdate({ ...condition, properties: newProperties });
  };

  const handleEventChange = (value) => {
    // Find the event definition to get its properties
    const [eventType, eventName] = value.split('|');
    const eventDef = eventDefinitions[eventType]?.events[eventName];
    
    onUpdate({
      ...condition,
      event: eventName,
      eventType,
      properties: [], // Reset properties when event changes
      availableProperties: eventDef?.properties || []
    });
  };

  // Get all available events for the dropdown
  const eventOptions = Object.entries(eventDefinitions).flatMap(([category, categoryData]) =>
    Object.entries(categoryData.events).map(([eventName]) => ({
      value: `${category}|${eventName}`,
      label: eventName,
      category: categoryData.label
    }))
  );

  // Group events by category
  const groupedEvents = eventOptions.reduce((acc, event) => {
    if (!acc[event.category]) {
      acc[event.category] = [];
    }
    acc[event.category].push(event);
    return acc;
  }, {});

  return (
    <Card className="mb-4 bg-white shadow-sm rounded-lg">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <span className="font-medium">Performed</span>
          <Select
            value={condition.eventType && condition.event ? `${condition.eventType}|${condition.event}` : undefined}
            style={{ width: 200 }}
            onChange={handleEventChange}
            placeholder="Select event"
          >
            {Object.entries(groupedEvents).map(([category, events]) => (
              <Select.OptGroup key={category} label={category}>
                {events.map(event => (
                  <Option key={event.value} value={event.value}>
                    {event.label}
                  </Option>
                ))}
              </Select.OptGroup>
            ))}
          </Select>
          <span className="text-gray-500">at least</span>
          <InputNumber
            min={1}
            value={condition.count || 1}
            onChange={(value) => onUpdate({ ...condition, count: value })}
            style={{ width: 60 }}
          />
          <span className="text-gray-500">time</span>
          <div className="flex-1" />
          <Button
            type="text"
            icon={<CloseOutlined />}
            onClick={onRemove}
            className="text-gray-400 hover:text-red-500"
          />
        </div>

        {condition.properties?.map((property, index) => (
          <PropertyFilter
            key={index}
            property={property}
            availableProperties={condition.availableProperties}
            onUpdate={(newProperty) => updateProperty(index, newProperty)}
            onRemove={() => removeProperty(index)}
          />
        ))}

        <div className="mt-2">
          <Button 
            icon={<PlusOutlined />} 
            onClick={addProperty}
            disabled={!condition.event}
            className="flex items-center"
          >
            Add Property Filter
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default FilterCondition;

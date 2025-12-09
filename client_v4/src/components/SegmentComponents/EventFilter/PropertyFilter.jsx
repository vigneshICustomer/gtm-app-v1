import React from 'react';
import { Select, Input, InputNumber, Button, Switch, DatePicker } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';

const { Option } = Select;

const PropertyFilter = ({ property, availableProperties = [], onUpdate, onRemove }) => {
  const getOperators = (type) => {
    switch (type) {
      case 'number':
        return [
          { value: 'equals', label: 'equals' },
          { value: 'greater_than', label: 'greater than' },
          { value: 'less_than', label: 'less than' },
          { value: 'between', label: 'between' }
        ];
      case 'string':
        return [
          { value: 'equals', label: 'equals' },
          { value: 'contains', label: 'contains' },
          { value: 'starts_with', label: 'starts with' },
          { value: 'ends_with', label: 'ends with' }
        ];
      case 'boolean':
        return [
          { value: 'equals', label: 'equals' }
        ];
      case 'array':
        return [
          { value: 'contains', label: 'contains' },
          { value: 'contains_all', label: 'contains all' },
          { value: 'contains_any', label: 'contains any' }
        ];
      case 'date':
        return [
          { value: 'equals', label: 'on' },
          { value: 'greater_than', label: 'after' },
          { value: 'less_than', label: 'before' },
          { value: 'between', label: 'between' }
        ];
      default:
        return [
          { value: 'equals', label: 'equals' },
          { value: 'not_equals', label: 'not equals' }
        ];
    }
  };

  const renderValueInput = () => {
    const selectedProperty = availableProperties.find(p => p.field === property.field);
    const type = selectedProperty?.type || property.type || 'string';

    switch (type) {
      case 'number':
        return property.operator === 'between' ? (
          <div className="flex items-center gap-2">
            <InputNumber
              value={property.value?.split(',')[0]}
              onChange={(value) => {
                const [_, max] = property.value?.split(',') || [];
                onUpdate({ ...property, value: `${value},${max || ''}` });
              }}
              className="w-24"
              placeholder="Min"
            />
            <span>and</span>
            <InputNumber
              value={property.value?.split(',')[1]}
              onChange={(value) => {
                const [min] = property.value?.split(',') || [];
                onUpdate({ ...property, value: `${min || ''},${value}` });
              }}
              className="w-24"
              placeholder="Max"
            />
          </div>
        ) : (
          <InputNumber
            value={property.value}
            onChange={(value) => onUpdate({ ...property, value: value?.toString() })}
            className="w-48"
            placeholder="Enter value"
          />
        );

      case 'boolean':
        return (
          <Switch
            checked={property.value === 'true'}
            onChange={(checked) => onUpdate({ ...property, value: checked.toString() })}
          />
        );

      case 'array':
        return (
          <Select
            mode="tags"
            value={property.value ? property.value.split(',') : []}
            onChange={(values) => onUpdate({ ...property, value: values.join(',') })}
            className="w-48"
            placeholder="Enter values"
          />
        );

      case 'date':
        return property.operator === 'between' ? (
          <DatePicker.RangePicker
            value={property.value ? [
              property.value.split(',')[0] && dayjs(property.value.split(',')[0]),
              property.value.split(',')[1] && dayjs(property.value.split(',')[1])
            ] : null}
            onChange={(dates) => {
              if (dates) {
                onUpdate({
                  ...property,
                  value: `${dates[0].format('YYYY-MM-DD')},${dates[1].format('YYYY-MM-DD')}`
                });
              } else {
                onUpdate({ ...property, value: '' });
              }
            }}
            className="w-64"
          />
        ) : (
          <DatePicker
            value={property.value ? dayjs(property.value) : null}
            onChange={(date) => {
              onUpdate({
                ...property,
                value: date ? date.format('YYYY-MM-DD') : ''
              });
            }}
            className="w-48"
          />
        );

      default:
        return (
          <Input
            value={property.value}
            onChange={(e) => onUpdate({ ...property, value: e.target.value })}
            className="w-48"
            placeholder="Enter value"
          />
        );
    }
  };

  return (
    <div className="flex items-center gap-2 mb-2">
      <span className="text-gray-500">Where</span>
      <Select
        value={property.field}
        style={{ width: 160 }}
        onChange={(value) => {
          const selectedProperty = availableProperties.find(p => p.field === value);
          onUpdate({ 
            ...property, 
            field: value,
            type: selectedProperty?.type || 'string',
            operator: 'equals',
            value: ''
          });
        }}
        placeholder="Select property"
      >
        {availableProperties.map(prop => (
          <Option key={prop.field} value={prop.field}>
            {prop.label}
          </Option>
        ))}
      </Select>
      <Select
        value={property.operator}
        style={{ width: 120 }}
        onChange={(value) => {
          onUpdate({
            ...property,
            operator: value,
            value: value === 'between' ? ',' : ''
          });
        }}
        placeholder="Select operator"
      >
        {getOperators(property.type).map(op => (
          <Option key={op.value} value={op.value}>
            {op.label}
          </Option>
        ))}
      </Select>
      {renderValueInput()}
      <Button
        icon={<CloseOutlined />}
        onClick={onRemove}
        type="text"
        className="text-gray-400 hover:text-red-500"
      />
    </div>
  );
};

export default PropertyFilter;

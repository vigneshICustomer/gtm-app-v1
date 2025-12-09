import React, { useEffect } from 'react';
import { Input, InputNumber, Checkbox, Select, DatePicker } from 'antd';
import operatorMap from '../helpers/operatorMap.json';
import { fields } from './WorkflowComponents/TagNodes/SetVariableOldLead';
import { useSetRecoilState } from 'recoil';
import { workflowDataAtom } from '../store/atoms/ChampionTrackingAtoms';

const { Option } = Select;

const FieldRenderer = ({ field, onAttributeChange, selectedAttributes, picklist }) => {
  const setWorkflowData = useSetRecoilState(workflowDataAtom)

  const { label, type } = field;
  const fieldInfo = operatorMap.operatorMap[type];

  if (!fieldInfo) {
    return <div>Unsupported field type: {type}</div>;
  }

  const handleTag = (label, value) => {
    console.log(fields?.find(field => field?.label === label)?.label)
    const tagLabel = fields?.find(field => field?.label === label)?.label
    console.log(value)
    setWorkflowData(prevWorkflowData => ({
      ...prevWorkflowData,
      tag_old_lead: {
        ...prevWorkflowData?.tag_old_lead,
        [tagLabel]: value
      }
    }))
  }

  // Function to get the field component based on the type
  const getFieldComponent = () => {
    switch (type) {
      case 'string':
      case 'email':
      case 'url':
      case 'phone':
        return <Input placeholder={`Enter ${label}`} onChange={e => handleTag(field?.label, e.target.value)} />;
      case 'textarea':
        return <Input.TextArea placeholder={`Enter ${label}`} />;
      case 'boolean':
        return <Checkbox>{label}</Checkbox>;
      case 'reference':
      case 'picklist':
      case 'multipicklist':
        return (
          <Select placeholder={`Select ${label}`} style={{ width: '100%' }} className='nopan nodrag' onChange={value => handleTag(field?.label, value)}>
            {picklist?.find(field => field?.label === label)?.picklist_values?.map((value) => (
              <Option key={value} value={value}>
                {value}
              </Option>
            ))}
          </Select>
        );
      case 'date':
      case 'datetime':
        return <DatePicker placeholder={`Select ${label}`} style={{ width: '100%' }} className='nopan nodrag' />;
      case 'double':
      case 'currency':
      case 'percent':
      case 'int':
      case 'number':
        return <InputNumber placeholder={`Enter ${label}`} style={{ width: '100%' }} className='nopan nodrag' />;
      default:
        return <Input placeholder={`Enter ${label}`} />;
    }
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
      <div style={{ flex: 2, textAlign: 'center', padding: '0 8px' }}>
        {/* <label>{label}</label> */}
        <Select
          style={{ flex: 1 }}
          value={field?.value}
          onChange={(value) => onAttributeChange(value)}
          className='nopan nodrag min-w-[6rem]'
        >
          {fields.map((item) => (
            <Option key={item?.value} value={item?.value} disabled={selectedAttributes?.includes(item?.value)} >
              {item?.label}
            </Option>
          ))}
        </Select>
      </div>
      {/* <div style={{ flex: 1, padding: '0 8px' }}>
        <Select placeholder="Select an operator" style={{ width: '100%' }} className='nopan nodrag' >
          {fieldInfo?.operators?.map((operator) => (
            <Option key={operator?.symbol} value={operator?.symbol}>
              {operator?.name} ({operator?.symbol})
            </Option>
          ))}
        </Select>
      </div> */}
      <div style={{ flex: 2, padding: '0 8px' }}>
        {getFieldComponent()}
      </div>
    </div>
  );
};

export default FieldRenderer;
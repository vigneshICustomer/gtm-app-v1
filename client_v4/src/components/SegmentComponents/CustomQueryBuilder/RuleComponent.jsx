/**
 * RuleComponent
 * 
 * This component renders a single rule in the query builder.
 * It has been refactored to use the QueryBuilderContext to reduce prop drilling.
 */

import React, { useMemo, useState, useEffect } from 'react';
import { Select, Input, InputNumber, DatePicker, Tooltip, Tag, Button } from 'antd';
import { DeleteOutlined, CalendarOutlined, InfoCircleOutlined, CopyOutlined } from '@ant-design/icons';
import { useRecoilValue } from 'recoil';
import { selectedAudienceAtom } from '../../../store';
import dayjs from 'dayjs';
import { authUserAtom } from '../../../store/atoms/AuthUserAtoms';
import { getPickListFromModelData } from '../../../services/model';
import FilterDropdown from '../FilterDropdown';
import { useQueryBuilder } from '../../../contexts/QueryBuilderContext.jsx';

/**
 * Extracts table information from a SQL query
 * @param {string} query - SQL query
 * @param {string} email - User email for domain-specific handling
 * @returns {Object} Table information including schema, table, and project
 */
const extractTableInfo = (query, email) => {
  if (!query) return { schema: 'public', table: '', project: null };
  
  const cleanQuery = query.trim();
  const isSpecialDomain = ['zillasecurity.com', 'reltio.com', 'whoozbuying.com'].includes(
    email?.split('@')[1] || ''
  );
  
  if (isSpecialDomain) {
    // Handle format: reltio-edw.icustomer.unified_account
    const match = cleanQuery.toLowerCase().match(/from\s+([\w-]+)\.([\w-]+)\.([\w-]+)/i);
    if (!match) {
      return { schema: 'public', table: '', project: null };
    }
    
    return {
      project: match[1],
      schema: match[2],
      table: match[3]
    };
  } else {
    // Handle standard PostgreSQL format
    const fromMatch = cleanQuery.toLowerCase().match(/from\s+([a-zA-Z_][a-zA-Z0-9_]*\.)?([a-zA-Z_][a-zA-Z0-9_]*)/i);
    if (!fromMatch) {
      return { schema: 'public', table: '', project: null };
    }
    
    return { 
      schema: fromMatch[1] ? fromMatch[1].slice(0, -1) : 'public',
      table: fromMatch[2],
      project: null
    };
  }
};

const RuleComponent = ({ 
  rule, 
  availableFields, 
  onFieldChange, 
  onOperatorChange, 
  onValueChange,
  onDelete,
  onCopy,
  filterDropdownProps
}) => {
  // Access shared state from context
  const contextValues = useQueryBuilder();
  const [picklistValues, setPicklistValues] = useState(null);
  const [loading, setLoading] = useState(false);
  const selectedAudience = useRecoilValue(selectedAudienceAtom);
  const authUser = useRecoilValue(authUserAtom)
  
  // Get selectedObject based on context
  const selectedObject = useMemo(() => {
    // For relationship fields, use the target table info
    if (availableFields[0]?.joinInfo?.targetTable) {
      return availableFields[0].joinInfo.targetTable;
    }
    // For regular fields, use the selected audience
    return selectedAudience;
  }, [availableFields, selectedAudience]);

  // Check if the field is special type 
  const isRelationField = rule.field?.includes('.');
  const isSegmentField = rule.type === 'segment';
  const isEventProperty = rule.isEventProperty;
  const isEventDateField = isEventProperty && rule.field === 'date';

  console.log('Rule in RuleComponent:', { 
    rule,
    isSegmentField,
    isEventProperty,
    options: rule.options,
    selectedObject,
    selectedAudience
  });

  // Fetch picklist values when field changes
  useEffect(() => {
    const fetchPicklistValues = async () => {
      if (!rule.field || isSegmentField || isEventProperty || rule.type === 'number') return;

      const {schema, table, project} = extractTableInfo(selectedObject.query, authUser.email)
      
      setLoading(true);
      try {
        if(rule.field === 'ic_technographics'){
          // TODO: Call the API to get the Tags of Technographics
          const mockTags = [
            "Legacy MDM", "Modern MDM", "CRM System", "ERP System", "Data Lake",
            "CDP (Customer Data Platform)", "ETL Tools", "On-Premise Infrastructure",
            "Cloud-Native", "Hybrid Cloud", "Containerization", "Serverless Computing",
            "SIEM Solution", "Identity & Access Management", "Endpoint Security",
            "Compliance & Governance", "Marketing Automation", "DMP (Data Management Platform)",
            "DSP (Demand-Side Platform)", "Retargeting Tools", "E-commerce Platform",
            "Payment Gateway", "BNPL (Buy Now, Pay Later)", "BI & Analytics", "ML & AI Platform",
            "RPA (Robotic Process Automation)", "Email Provider", "Video Conferencing",
            "Project Management", "Messaging Platform"
          ]
          setPicklistValues(mockTags)
        } else {
        const response = await getPickListFromModelData({project, schema, table, field: rule?.field});

        // Find the field in the response using the selected mapping strategy
          const fieldData = response.data

          setPicklistValues(fieldData.data || null);
        }
      } catch (error) {
        console.error('Error fetching picklist values:', error);
        setPicklistValues(null);
      } finally {
        setLoading(false);
      }
    };

    fetchPicklistValues();
  }, [rule.field, selectedObject]);

  // Get operators based on field type and whether it's a special field
  const operators = useMemo(() => {
    // If no field is selected yet, return empty array
    if (!rule.field && !isSegmentField) return [];

    // Special operators for segment fields
    if (isSegmentField) {
      return [
        { value: 'included_in', label: 'Is included in' },
        { value: 'not_included_in', label: 'Is not included in' }
      ];
    }

    // Special operators for event date field
    if (isEventDateField) {
      return [
        { value: 'equal', label: 'On' },
        { value: 'before', label: 'Before' },
        { value: 'after', label: 'After' },
        { value: 'between', label: 'Between' }
      ];
    }

    // const fieldType = availableFields.find(f => f.field === rule.field)?.type || 'string';
    const fieldType = rule.type
    
    // Special operators for relation fields
    if (isRelationField) {
      
      return selectedAudience?.key === "5e500a2d-f5b4-40ed-b516-80231ad76557" ? [
        { value: 'equal', label: 'Equals' },
        { value: 'notequal', label: 'Not Equal' },
        { value: 'contains', label: 'Contains' },
        { value: 'has_records', label: 'Has greater than 1 record in' },
        { value: 'greaterthan', label: 'Greater Than' },
        { value: 'lessthan', label: 'Less Than' }
      ] : [
        { value: 'equal', label: 'Equals' },
        { value: 'notequal', label: 'Not Equal' },
        { value: 'contains', label: 'Contains' },
        { value: 'has_records', label: 'Has greater than 1 record in' }
      ] 
    }

    // Regular operators for non-relation fields
    const commonOperators = [
      { value: 'equal', label: 'Equals' },
      { value: 'notequal', label: 'Not Equal' }
    ];

    switch (fieldType) {
      case 'number':
        return [
          ...commonOperators,
          { value: 'greaterthan', label: 'Greater Than' },
          { value: 'lessthan', label: 'Less Than' }
        ];
      case 'string':
        return [
          ...commonOperators,
          { value: 'contains', label: 'Contains' },
          { value: 'in', label: 'In' },
          { value: 'notin', label: 'Not In' }
        ];
      case 'array':
        return [
          { value: 'contains', label: 'Contains' },
          { value: 'notcontains', label: 'Does not contain' }
        ];
      case 'boolean':
        return commonOperators;
      default:
        return commonOperators;
    }
  }, [rule.field, availableFields, isRelationField, isSegmentField, isEventDateField]);

  // Group fields by type
  const groupedFields = useMemo(() => {
    if (isSegmentField) {
      return [{
        label: 'Segment',
        options: [{ value: 'segment', label: 'Segment' }]
      }];
    }

    if (isEventProperty) {
      return [{
        label: 'Event Properties',
        options: availableFields.map(field => ({
          value: field.field,
          label: field.label
        }))
      }];
    }

    const groups = {};
    availableFields.forEach(field => {
      const [object] = field.field.split('.');
      if (!groups[object]) {
        groups[object] = [];
      }
      groups[object].push(field);
    });
    return Object.entries(groups).map(([object, fields]) => ({
      label: object,
      options: fields.map(field => ({
        value: field.field,
        label: field.label || field.field.split('.')[1],
      }))
    }));
  }, [availableFields, isSegmentField, isEventProperty]);

  // Function to get technographics for a selected tag
  const getTechnographicsForTag = (tag) => {
    const technographicsMap = {
      "Legacy MDM": ["Informatica MDM", "SAP MDM", "IBM InfoSphere"],
      "Modern MDM": ["Reltio", "Profisee", "Semarchy", "Ataccama"],
      "CRM System": ["Salesforce", "HubSpot", "Zoho", "Microsoft Dynamics", "Pipedrive"],
      "ERP System": ["SAP ERP", "Oracle NetSuite", "Microsoft Dynamics 365", "Workday"],
      "Data Lake": ["AWS S3", "Google BigQuery", "Snowflake", "Databricks Delta Lake"],
      "CDP (Customer Data Platform)": ["Segment", "BlueConic", "mParticle", "Twilio Engage"],
      "ETL Tools": ["Talend", "Apache Nifi", "Fivetran", "Airbyte", "Informatica PowerCenter"],
      "On-Premise Infrastructure": ["Dell EMC", "HPE", "IBM Power Systems", "Oracle Exadata"],
      "Cloud-Native": ["AWS", "Google Cloud", "Azure", "Cloudflare"],
      "Hybrid Cloud": ["Red Hat OpenShift", "Nutanix", "VMware Tanzu"],
      "Containerization": ["Docker", "Kubernetes", "OpenShift", "Amazon ECS"],
      "Serverless Computing": ["AWS Lambda", "Google Cloud Functions", "Azure Functions"],
      "SIEM Solution": ["Splunk", "IBM QRadar", "LogRhythm", "ArcSight"],
      "Identity & Access Management": ["Okta", "Ping Identity", "ForgeRock", "Microsoft Entra ID"],
      "Endpoint Security": ["CrowdStrike", "SentinelOne", "Carbon Black", "Trend Micro"],
      "Compliance & Governance": ["OneTrust", "MetricStream", "ServiceNow GRC", "RSA Archer"],
      "Marketing Automation": ["Marketo", "HubSpot", "Pardot", "ActiveCampaign"],
      "DMP (Data Management Platform)": ["Adobe Audience Manager", "Salesforce DMP", "Oracle DMP"],
      "DSP (Demand-Side Platform)": ["The Trade Desk", "Google Display & Video 360", "Amazon DSP"],
      "Retargeting Tools": ["AdRoll", "Criteo", "Google Ads Remarketing"],
      "E-commerce Platform": ["Shopify", "Magento", "WooCommerce", "BigCommerce"],
      "Payment Gateway": ["Stripe", "PayPal", "Square", "Adyen"],
      "BNPL (Buy Now, Pay Later)": ["Affirm", "Klarna", "Afterpay", "Zip"],
      "BI & Analytics": ["Tableau", "Power BI", "Looker", "Qlik"],
      "ML & AI Platform": ["TensorFlow", "PyTorch", "Azure ML", "Google Vertex AI"],
      "RPA (Robotic Process Automation)": ["UiPath", "Automation Anywhere", "Blue Prism"],
      "Email Provider": ["Gmail", "Outlook", "ProtonMail", "Zoho Mail"],
      "Video Conferencing": ["Zoom", "Google Meet", "Microsoft Teams"],
      "Project Management": ["Jira", "Asana", "Monday.com", "ClickUp"],
      "Messaging Platform": ["Slack", "Microsoft Teams", "Discord", "Mattermost"]
    };
    
    return technographicsMap[tag] || [];
  };

  // Render the technographics info component
  const renderTechnographicsInfo = () => {
    if (rule.field !== 'ic_technographics' || !rule.value) return null;
    
    const technographics = getTechnographicsForTag(rule.value);
    if (technographics.length === 0) return null;
    
    return (
      <div className="ml-2 flex items-center">
        <Tooltip 
          title={
            <div>
              <div className="font-semibold mb-1">Technographics in this tag:</div>
              <div className="flex flex-wrap gap-1">
                {technographics.map((tech, index) => (
                  <Tag key={index} color="blue">{tech}</Tag>
                ))}
              </div>
            </div>
          }
          placement="right"
        >
          <InfoCircleOutlined className="text-blue-500 cursor-pointer" />
        </Tooltip>
      </div>
    );
  };

  // Render value input based on field type and other properties
  const renderValueInput = () => {
    // If operator is "has_records", don't show value input
    if (rule.operator === 'has_records') {
      const [tableName] = rule.field?.split('.') || [];
      return (
        <span className="text-gray-600 text-sm">
          {tableName}
        </span>
      );
    }

    const commonProps = {
      className: "w-48",
      size: "middle",
      placeholder: loading ? "Loading..." : "Select value",
      bordered: false,
      style: {
        background: '#F9FAFB',
        borderRadius: '6px',
        height: '36px'
      }
    };

    // For segment fields, show segment model selection
    if (isSegmentField) {
      return (
        <Select
          {...commonProps}
          value={rule.value}
          onChange={onValueChange}
          options={rule.options || []}
          loading={loading}
          placeholder="Select segment"
        />
      );
    }

    // For event date field
    if (isEventDateField) {
      return (
        <DatePicker
          {...commonProps}
          value={rule.value ? dayjs(rule.value) : null}
          onChange={(date) => onValueChange(date ? date.format('YYYY-MM-DD') : '')}
          format="YYYY-MM-DD"
          suffixIcon={<CalendarOutlined className="text-gray-400" />}
        />
      );
    }

    // If we have picklist values, render a Select component
    if (picklistValues?.length > 0) {
      return (
        <Select
          {...commonProps}
          value={rule.value}
          onChange={onValueChange}
          options={picklistValues.map(value => ({
            value: value,
            label: value
          }))}
          loading={loading}
        />
      );
    }

    // const fieldType = availableFields.find(f => f.field === rule.field)?.type || 'string';
    const fieldType = rule.type

    // Otherwise render based on field type
    switch (fieldType) {
      case 'number':
        return (
          <InputNumber
            {...commonProps}
            value={rule.value}
            onChange={(value) => {
              const stringValue = value?.toString() || '';
              onValueChange(stringValue);
            }}
          />
        );
      case 'boolean':
        return (
          <Select
            {...commonProps}
            value={rule.value}
            onChange={onValueChange}
            options={[
              { value: 'true', label: 'True' },
              { value: 'false', label: 'False' }
            ]}
          />
        );
      case 'array':
        return (
          <Select
            {...commonProps}
            mode="tags"
            value={rule.value ? rule.value.split(',') : []}
            onChange={(values) => onValueChange(values.join(','))}
            placeholder="Enter values"
          />
        );
      default:
        return (
          <Input
            {...commonProps}
            value={rule.value}
            onChange={(e) => onValueChange(e.target.value)}
            disabled={loading}
          />
        );
    }
  };

  const selectProps = {
    size: "middle",
    bordered: false,
    dropdownMatchSelectWidth: false,
    style: {
      background: '#F9FAFB',
      borderRadius: '6px',
      height: '36px'
    }
  };

  return (
    <div className="flex items-center gap-3 py-2 px-2 bg-white rounded-md shadow-sm mb-2">
      {/* Drag handle */}
      <div className="text-gray-300 cursor-move flex items-center">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M6 2.5C6 3.32843 5.32843 4 4.5 4C3.67157 4 3 3.32843 3 2.5C3 1.67157 3.67157 1 4.5 1C5.32843 1 6 1.67157 6 2.5Z" fill="currentColor"/>
          <path d="M6 8C6 8.82843 5.32843 9.5 4.5 9.5C3.67157 9.5 3 8.82843 3 8C3 7.17157 3.67157 6.5 4.5 6.5C5.32843 6.5 6 7.17157 6 8Z" fill="currentColor"/>
          <path d="M6 13.5C6 14.3284 5.32843 15 4.5 15C3.67157 15 3 14.3284 3 13.5C3 12.6716 3.67157 12 4.5 12C5.32843 12 6 12.6716 6 13.5Z" fill="currentColor"/>
          <path d="M13 2.5C13 3.32843 12.3284 4 11.5 4C10.6716 4 10 3.32843 10 2.5C10 1.67157 10.6716 1 11.5 1C12.3284 1 13 1.67157 13 2.5Z" fill="currentColor"/>
          <path d="M13 8C13 8.82843 12.3284 9.5 11.5 9.5C10.6716 9.5 10 8.82843 10 8C10 7.17157 10.6716 6.5 11.5 6.5C12.3284 6.5 13 7.17157 13 8Z" fill="currentColor"/>
          <path d="M13 13.5C13 14.3284 12.3284 15 11.5 15C10.6716 15 10 14.3284 10 13.5C10 12.6716 10.6716 12 11.5 12C12.3284 12 13 12.6716 13 13.5Z" fill="currentColor"/>
        </svg>
      </div>
      
      {/* Field selector */}
      <div className="w-1/3">
        {rule.field ? (
          <Select
            className="w-full"
            value={rule.field}
            onChange={onFieldChange}
            options={groupedFields}
            placeholder="Select field"
            suffixIcon={<i className="fas fa-chevron-down text-xs text-gray-400" />}
            bordered
          />
        ) : filterDropdownProps ? (
          <FilterDropdown 
            {...filterDropdownProps}
            onSelect={(field) => {
              onFieldChange(field.field);
            }}
            buttonText="Select Field"
            buttonClassName="w-full justify-start border border-gray-200 rounded-md py-1 px-3 text-left bg-blue-50"
          />
        ) : (
          <Select
            className="w-full"
            value={rule.field}
            onChange={onFieldChange}
            options={groupedFields}
            placeholder="Select field"
            suffixIcon={<i className="fas fa-chevron-down text-xs text-gray-400" />}
            bordered
          />
        )}
      </div>
      
      {/* Operator selector */}
      <div className="w-1/5">
        <Select
          className="w-full"
          value={rule.operator}
          onChange={onOperatorChange}
          options={operators}
          placeholder="Select operator"
          suffixIcon={<i className="fas fa-chevron-down text-xs text-gray-400" />}
          bordered
        />
      </div>
      
      {/* Value input */}
      <div className="w-1/3 flex items-center">
        {renderValueInput()}
        {renderTechnographicsInfo()}
      </div>
      
      {/* Action buttons */}
      <div className="flex-shrink-0 flex gap-1">
        {/* Copy button */}
        <Button
          type="text"
          icon={<CopyOutlined />}
          onClick={onCopy}
          className="text-gray-400 hover:text-blue-500"
          title="Copy rule"
        />
        
        {/* Delete button */}
        <Button
          type="text"
          icon={<DeleteOutlined />}
          onClick={onDelete}
          className="text-gray-400 hover:text-red-500"
          title="Delete rule"
        />
      </div>
    </div>
  );
};

export default RuleComponent;

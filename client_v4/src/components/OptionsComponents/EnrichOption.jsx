import { Button, Checkbox, Input, notification, message, Modal, Spin, Alert, Tag, Tooltip } from "antd";
import React, { useState, useEffect } from "react";
import axios from 'axios';
import { enrichColumns } from "../../services/InsightsServices";
import {
  FieldTimeOutlined,
  InfoCircleOutlined
} from "@ant-design/icons";
import { useRecoilState, useRecoilValue } from "recoil";
import { activeSessionAtom } from "../../store";
import { jwtDecode } from "jwt-decode";
import { loginToken } from "../../store/atoms/AuthUserAtoms";

const { Search } = Input;

const EnrichOption = ({ data, selectedRows, query_id, handleCloseModal, fetchData }) => {
  const [activeOption, setActiveOption] = useState(0);
  const [selectedFields, setSelectedFields] = useState(new Set());
  const [hasMissingValues, setHasMissingValues] = useState(false);
  const [activeSession, setActiveSession] = useRecoilState(activeSessionAtom);
  const [loading, setLoading] = useState(false);
  const [enrichmentStatus, setEnrichmentStatus] = useState({ visible: false, message: '', percentage: 0 });
  const [entityType, setEntityType] = useState(null);
  const [entityError, setEntityError] = useState('');
  const jwtToken = useRecoilValue(loginToken);

  const header = [
    { name: "Enrich Missing" },
    { name: "Add Enrichment" },
  ];

  const accountEnrichmentKeys = [
    "account_name",
    "account_url",
    "account_industry",
    "account_subindustry",
    "sic_code",
    "gics_code",
    "naics_code",
    "account_revenue",
    "account_employees",
    "account_size",
    "account_address",
    "account_phone",
    "account_country",
    "account_continent",
    "account_countrycode",
    "account_continentcode",
    "account_linkedin",
  ];

  const peopleEnrichmentKeys = [
    "first_name",
    "last_name",
    "job_title",
    "location",
    "linkedin_url",
    "company_name",
    "present_company_since",
    "last_company",
    "last_title",
    "followerCount",
    "skills",
    "language",
    "certificate"
  ];

  // Email validation regex
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  // Validate email format
  const isValidEmail = (email) => {
    return email && email.trim() !== '' && emailRegex.test(email.trim());
  };

  // Detect entity type based on headers
  useEffect(() => {
    if (data.length) {
      const headers = Object.keys(data[0]);
      
      // Check for account entity required fields
      const hasAccountIdentifiers = headers.some(header => 
        ['account_url', 'account_name'].includes(header)
      );

      // Check for people entity required fields
      const hasPeopleIdentifiers = headers.some(header => 
        ['first_name', 'last_name', 'email', 'company_name', 'company_website', 'linkedin_url'].includes(header)
      );

      if (hasAccountIdentifiers) {
        setEntityType('account');
        setEntityError('');
      } else if (hasPeopleIdentifiers) {
        setEntityType('people');
      } else {
        setEntityError('Required identifier fields are missing. For Account Entity, need account_url or account_name. For People Entity, need first_name, last_name, email, company_name, company_website, or linkedin_url.');
      }
    }
  }, [data]);

  // Validate emails whenever selectedRows changes or entity type is set to people
  useEffect(() => {
    if (entityType === 'people' && selectedRows.length > 0) {
      const invalidEmails = selectedRows.filter(row => !isValidEmail(row.email));
      if (invalidEmails.length > 0) {
        setEntityError(`${invalidEmails.length} row(s) have missing or invalid email addresses. Please ensure all selected rows have valid email addresses for enrichment.`);
      } else {
        setEntityError('');
      }
    }
  }, [selectedRows, entityType]);

  const addEnrichmentKeys = entityType === 'account' ? accountEnrichmentKeys : peopleEnrichmentKeys;
  const addEnrichmentKeySet = new Set(addEnrichmentKeys);

  // Check if a column has any null values in selected rows
  const hasNullValues = (column) => {
    return selectedRows.some(row => 
      row[column] === null || row[column] === undefined || row[column] === ""
    );
  };

  // Get columns that have null values in selected rows
  const getColumnsWithNullValues = () => {
    const columnsWithNull = new Set();
    const availableColumns = Object.keys(selectedRows[0] || {});
    
    selectedRows.forEach(row => {
      availableColumns.forEach(column => {
        if (addEnrichmentKeySet.has(column) && 
            (row[column] === null || row[column] === undefined || row[column] === "")) {
          columnsWithNull.add(column);
        }
      });
    });
    
    return Array.from(columnsWithNull);
  };

  // Get existing columns from selected rows
  const getExistingColumns = () => {
    if (!selectedRows.length) return new Set();
    return new Set(Object.keys(selectedRows[0]));
  };

  const enrichMissingOptions = data.length && selectedRows.length
    ? getColumnsWithNullValues().map(key => ({ label: key, value: key }))
    : [];

  const existingColumns = getExistingColumns();
  const addEnrichmentOptions = addEnrichmentKeys.map((key) => {
    const exists = existingColumns.has(key);
    const hasMissing = exists && hasNullValues(key);
    return {
      label: key,
      value: key,
      exists,
      hasMissing
    };
  });

  const handleCheckboxChange = (value) => {
    setSelectedFields(prev => {
      const newSet = new Set(prev);
      if (newSet.has(value)) {
        newSet.delete(value);
      } else {
        newSet.add(value);
      }
      return newSet;
    });
  };

  const checkForMissingValues = () => {
    if (activeOption === 0) {
      setHasMissingValues(enrichMissingOptions.length > 0);
    }
  };

  useEffect(() => {
    checkForMissingValues();
  }, [selectedFields, selectedRows, activeOption, enrichMissingOptions]);

  // Clear selected fields when switching tabs
  useEffect(() => {
    setSelectedFields(new Set());
  }, [activeOption]);

  const handleEnrich = async () => {
    if (!entityType || entityError) {
      notification.error({
        message: 'Cannot Proceed',
        description: entityError,
      });
      return;
    }

    if (activeOption === 0 && !hasMissingValues) {
      notification.info({
        message: 'No Missing Values',
        description: 'There are no missing values in your selected data.',
      });
      return;
    }

    const fields_to_enrich = Array.from(selectedFields);
    const user_email = jwtDecode(jwtToken)?.email;
    const session_id = activeSession;

    const enrichedRecords = selectedRows.map(record => ({
      ...record,
      user_email: user_email,
      query_id: query_id,
      session_id: session_id,
    }));

    if (enrichedRecords.length < 50) {
      setLoading(true);
      handleCloseModal();
      try {
        const response = await enrichColumns({
          query_id: query_id,
          records: enrichedRecords,
          account_fields_to_enrich: entityType === 'account' ? fields_to_enrich : [],
          people_fields_to_enrich: entityType === 'people' ? fields_to_enrich : [],
          session_id: session_id,
          functionality: "enrich",
          entity_type: entityType
        });

        // let percentage=70, status;
        
        // if (activeOption === 0) {
        //   // Enrich Missing: Calculate based on null values that were filled
        //   let initialNullCount = 0;
        //   selectedRows.forEach(record => {
        //     selectedFields.forEach(field => {
        //       if (record[field] === null || record[field] === undefined || record[field] === "") {
        //         initialNullCount++;
        //       }
        //     });
        //   });

        //   let filledNullCount = 0;
        //   response.data.data.forEach(record => {
        //     selectedFields.forEach(field => {
        //       const originalRecord = selectedRows.find(r => r.s_no === record.s_no);
        //       if ((originalRecord[field] === null || originalRecord[field] === undefined || originalRecord[field] === "") &&
        //           (record[field] !== null && record[field] !== undefined && record[field] !== '')) {
        //         filledNullCount++;
        //       }
        //     });
        //   });
          
        //   percentage = initialNullCount > 0 ? Math.round((filledNullCount / initialNullCount) * 100) : 100;
        // } else {
        //   // Add Enrichment: Handle both new fields and existing fields with missing values
        //   let totalFields = selectedRows.length * selectedFields.size;
        //   let populatedFields = 0;
          
        //   response.data.data.forEach(record => {
        //     selectedFields.forEach(field => {
        //       const originalRecord = selectedRows.find(r => r.s_no === record.s_no);
        //       const isExistingField = field in originalRecord;
              
        //       if (isExistingField) {
        //         // For existing fields, only count if it was null and is now filled
        //         if ((originalRecord[field] === null || originalRecord[field] === undefined || originalRecord[field] === "") &&
        //             (record[field] !== null && record[field] !== undefined && record[field] !== '')) {
        //           populatedFields++;
        //         }
        //       } else {
        //         // For new fields, count if they were successfully populated
        //         if (record[field] !== null && record[field] !== undefined && record[field] !== '') {
        //           populatedFields++;
        //         }
        //       }
        //     });
        //   });
          
        //   percentage = Math.round((populatedFields / totalFields) * 100);
        // }
        
        // status = percentage === 100 ? 'fully' : 'partially';
        
        setEnrichmentStatus({
          visible: true,
          message: `Data has been enriched in realtime and additional enrichment will be applied automatically as they become available.`,
          percentage: 78
        });
        
        setLoading(false);
      } catch (error) {
        console.error('Error enriching columns:', error);
        setLoading(false);
        fetchData();
        message.error('Failed to enrich data within the timeframe, but will email you once your data is ready!');
      }
    } else {
      notification.info({
        message: 'Enrichment in Progress',
        description: 'We are enriching your data. You will be notified via email once the process is completed.',
      });
      handleCloseModal();
      try {
        await enrichColumns({
          query_id: query_id,
          records: enrichedRecords,
          account_fields_to_enrich: entityType === 'account' ? fields_to_enrich : [],
          people_fields_to_enrich: entityType === 'people' ? fields_to_enrich : [],
          entity_type: entityType
        });
      } catch (error) {
        console.error('Error starting data enrichment:', error);
      }
    }
  };

  const getFieldTooltip = (option) => {
    if (!option.exists) return null;
    if (option.hasMissing) return "This field exists but has missing values that can be enriched";
    return "This field already exists and has no missing values";
  };

  return (
    <div className='flex flex-col min-h-[500px] max-h-[80vh] w-full p-2'>
      <div className="flex flex-col gap-4">
        <div className="flex text-[16px]" style={{ fontWeight: 600 }}>
          Enrich
        </div>
        {entityType && (
          <Alert
            message={`Entity Type: ${entityType === 'account' ? 'Account Entity' : 'People Entity'}`}
            type="info"
            showIcon
          />
        )}
        {entityError && (
          <Alert
            message="Error"
            description={entityError}
            type="error"
            showIcon
          />
        )}
      </div>
      <div className="flex justify-between items-center pl-1 pr-4 pt-2">
        {header.map((tab, index) => (
          <div
            key={index}
            className={`${activeOption === index
              ? "text-white bg-[#2966BC]"
              : "bg-gray-300 font-semibold"
              } flex justify-center items-center border ${index === header.length - 1 ? "rounded-r-md" : "border-r-black"
              } ${index === 0 ? "rounded-l-md" : ""
              } px-2 py-1 text-sm cursor-pointer flex-1`}
            onClick={() => setActiveOption(index)}
          >
            {tab.name}
          </div>
        ))}
      </div>
      <div className="p-4 mt-2 flex flex-col flex-grow overflow-auto">
        {activeOption === 0 && !hasMissingValues && (
          <Alert
            message="No Missing Values"
            description={
              <div>
                <p>The selected data has no missing values that can be enriched.</p>
                <p>Click on "Add Enrichment" tab to add new enrichment columns to your data.</p>
              </div>
            }
            type="info"
            showIcon
            icon={<InfoCircleOutlined />}
            className="mb-4"
          />
        )}
        <div className="flex flex-col gap-2 mb-2">
          <div className="flex justify-center">
            <Search
              placeholder="Search"
              allowClear
              className="extendSearch"
              style={{ width: 200 }}
            />
          </div>
          <div className="flex justify-start">
            <Checkbox
              className="text-[16px] font-semibold"
              onChange={(e) => {
                const options = activeOption === 0 ? enrichMissingOptions : addEnrichmentOptions;
                const availableFields = options
                  .filter(option => activeOption === 0 || !(option.exists && !option.hasMissing))
                  .map(option => option.value);
                
                if (e.target.checked) {
                  setSelectedFields(new Set(availableFields));
                } else {
                  setSelectedFields(new Set());
                }
              }}
              checked={
                selectedFields.size > 0 && 
                selectedFields.size === (activeOption === 0 
                  ? enrichMissingOptions.length 
                  : addEnrichmentOptions.filter(option => !(option.exists && !option.hasMissing)).length)
              }
              indeterminate={
                selectedFields.size > 0 && 
                selectedFields.size < (activeOption === 0 
                  ? enrichMissingOptions.length 
                  : addEnrichmentOptions.filter(option => !(option.exists && !option.hasMissing)).length)
              }
            >
              Select All
            </Checkbox>
          </div>
        </div>
        <div className="flex mt-2 flex-col overflow-y-auto mb-4">
          {(activeOption === 0 ? enrichMissingOptions : addEnrichmentOptions).map(
            (option) => (
              <div className="flex mt-2 justify-start items-center gap-2" key={option.value}>
                <Tooltip title={getFieldTooltip(option)}>
                  <div className={option.exists && !option.hasMissing ? "opacity-60" : ""}>
                    <Checkbox
                      className="text-[16px]"
                      checked={selectedFields.has(option.value)}
                      onChange={() => handleCheckboxChange(option.value)}
                      disabled={activeOption === 1 && option.exists && !option.hasMissing}
                    >
                      {option.label}
                    </Checkbox>
                  </div>
                </Tooltip>
                {activeOption === 1 && option.exists && (
                  option.hasMissing ? (
                    <Tag color="orange">Has missing values</Tag>
                  ) : (
                    <Tag color="blue">Already exists</Tag>
                  )
                )}
              </div>
            )
          )}
        </div>
        <div className="flex justify-center sticky bottom-0 bg-white py-4">
          <Button
            onClick={handleEnrich}
            disabled={(activeOption === 0 && !hasMissingValues) || !entityType || entityError}
          >
            {activeOption === 0
              ? hasMissingValues
                ? "Enrich missing values"
                : "No missing values"
              : "Add enrichment columns"}
          </Button>
        </div>
      </div>
      <Modal visible={loading} footer={null} closable={false} maskClosable={false}>
        <div className="flex flex-col items-center gap-4 p-4">
          <Spin size="large" />
          <div className="flex items-center gap-2">
            <p className="text-lg font-semibold">Data Enrichment is in Progress</p>
          </div>
          <p className="text-gray-600 text-center">
            This may take upto 90 seconds. Please do not close this window or navigate away.
          </p>
        </div>
      </Modal>

      <Modal
        title="Enrichment Status"
        visible={enrichmentStatus.visible}
        onOk={() => setEnrichmentStatus(prev => ({ ...prev, visible: false }))}
        onCancel={() => setEnrichmentStatus(prev => ({ ...prev, visible: false }))}
        footer={[
          <Button key="ok" type="primary" onClick={() => {
                setEnrichmentStatus(prev => ({ ...prev, visible: false }))
                fetchData()
              }}
          >
            OK
          </Button>
        ]}
      >
        <div className="flex flex-col items-center gap-4 p-4">
          <p className="text-lg">{enrichmentStatus.message}</p>
          {/* <p className="text-2xl font-bold">{enrichmentStatus.percentage}% Enriched</p> */}
        </div>
      </Modal>
    </div>
  );
};

export default EnrichOption;

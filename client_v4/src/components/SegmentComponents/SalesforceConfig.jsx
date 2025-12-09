import { Input, message, Radio, Select, Table, Button, Divider, Space } from "antd";
import React, { useState, useRef } from "react";
import { ArrowRightOutlined, PlusOutlined } from "@ant-design/icons";
import { useRecoilValue } from "recoil";
import salesforce from "../../assets/images/salesforceImg.png";
import snowflake from "../../assets/images/snowflakeImg.png";
import refreshBlackImg from "../../assets/images/refresh.png";
import refreshImg from "../../assets/images/refreshWhite.png";
import { newSegmentNameAtom } from "../../store";
import AgentCustomBtn from "../AgentCustomBtn/AgentCustomBtn";
import { authUserAtom } from "../../store/atoms/AuthUserAtoms";
import { pushSegmentToSalesforce } from "../../services/audience";
import { useNavigate } from "react-router-dom";

const SalesforceConfig = () => {
  const [value, setValue] = useState(1);
  const [secValue, setSecValue] = useState(1);
  const [mapping, setMapping] = useState(true);
  const [suggestMapping, setSuggestMapping] = useState(true);
  const [newFieldName, setNewFieldName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef(null);
  const segmentTableName = useRecoilValue(newSegmentNameAtom);
  const segmentName = useRecoilValue(newSegmentNameAtom);
  const user = useRecoilValue(authUserAtom);
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();

  const getOperationType = (value) => {
    switch (value) {
      case 1:
        return "upsert";
      case 2:
        return "update";
      case 3:
        return "insert";
      default:
        return "upsert";
    }
  };

  const [salesforceFields, setSalesforceFields] = useState([
    { label: "Name", value: "Name" },
    { label: "ic_account_url__c", value: "ic_account_url__c" },
    { label: "ic_account_street__c", value: "ic_account_street__c" },
    { label: "ic_account_city__c", value: "ic_account_city__c" },
    { label: "ic_account_state__c", value: "ic_account_state__c" },
    { label: "ic_account_zip__c", value: "ic_account_zip__c" },
    { label: "ic_account_country__c", value: "ic_account_country__c" },
    { label: "ic_account_continent__c", value: "ic_account_continent__c" },
    { label: "ic_account_countrycode__c", value: "ic_account_countrycode__c" },
    { label: "ic_account_continentcode__c", value: "ic_account_continentcode__c" },
    { label: "ic_account_industry__c", value: "ic_account_industry__c" },
    { label: "ic_account_subindustry__c", value: "ic_account_subindustry__c" },
    { label: "ic_account_gicscode__c", value: "ic_account_gicscode__c" },
    { label: "ic_account_size_range__c", value: "ic_account_size_range__c" },
    { label: "ic_account_phone__c", value: "ic_account_phone__c" },
    { label: "ic_account_revenue__c", value: "ic_account_revenue__c" },
    { label: "ic_account_employees_range__c", value: "ic_account_employees_range__c" }
  ]);

  const defaultDataMapping = [
    {
      key: "2",
      users: "account_name",
      hubField: "Name",
      examples: "Example Corp"
    },
    {
      key: "3",
      users: "account_url",
      hubField: "ic_account_url__c",
      examples: "https://example.com"
    },
    {
      key: "4",
      users: "account_addressstreet",
      hubField: "ic_account_street__c",
      examples: "123 Main St"
    },
    {
      key: "5",
      users: "account_addresscity",
      hubField: "ic_account_city__c",
      examples: "San Francisco"
    },
    {
      key: "6",
      users: "account_addressstate",
      hubField: "ic_account_state__c",
      examples: "CA"
    },
    {
      key: "7",
      users: "account_addresszip",
      hubField: "ic_account_zip__c",
      examples: "94105"
    },
    {
      key: "8",
      users: "account_country",
      hubField: "ic_account_country__c",
      examples: "United States"
    },
    {
      key: "9",
      users: "account_continent",
      hubField: "ic_account_continent__c",
      examples: "North America"
    },
    {
      key: "10",
      users: "account_countrycode",
      hubField: "ic_account_countrycode__c",
      examples: "US"
    },
    {
      key: "11",
      users: "account_continentcode",
      hubField: "ic_account_continentcode__c",
      examples: "NA"
    },
    {
      key: "12",
      users: "account_industry",
      hubField: "ic_account_industry__c",
      examples: "Technology"
    },
    {
      key: "13",
      users: "account_subindustry",
      hubField: "ic_account_subindustry__c",
      examples: "Software"
    },
    {
      key: "14",
      users: "gics_code",
      hubField: "ic_account_gicscode__c",
      examples: "45102010"
    },
    {
      key: "15",
      users: "account_size",
      hubField: "ic_account_size_range__c",
      examples: "1000-5000"
    },
    {
      key: "16",
      users: "account_phone",
      hubField: "ic_account_phone__c",
      examples: "+1-555-123-4567"
    },
    {
      key: "17",
      users: "account_revenue",
      hubField: "ic_account_revenue__c",
      examples: "$10M-50M"
    },
    {
      key: "18",
      users: "account_employees",
      hubField: "ic_account_employees_range__c",
      examples: "1000-5000"
    }
  ];

  const [dataMapping, setDataMapping] = useState(defaultDataMapping);

  const initialFieldMappings = defaultDataMapping.reduce((acc, mapping) => {
    acc[mapping.users] = mapping.hubField;
    return acc;
  }, {});

  const [fieldMappings, setFieldMappings] = useState(initialFieldMappings);

  const onNewFieldNameChange = (event) => {
    setNewFieldName(event.target.value);
  };

  const addNewField = (e) => {
    e.preventDefault();
    if (newFieldName) {
      setSalesforceFields([...salesforceFields, { label: newFieldName, value: newFieldName }]);
      setNewFieldName('');
      setTimeout(() => {
        inputRef.current?.focus();
      }, 0);
    }
  };

  const columns = [
    {
      title: (
        <div className="flex items-center gap-1.5">
          <img src={snowflake} alt="test-snowFlake" width={14} />
          <p className="body_Regular !font-bold">{segmentName} (Segment)</p>
          <div className="flex justify-center items-center border border-character p-1 rounded-full cursor-pointer">
            <img src={refreshBlackImg} alt="refreshBlack" width={14} />
          </div>
        </div>
      ),
      dataIndex: "users",
      key: "users",
      render: () => (
        <div className="flex items-center gap-1.5">
          <Select
            defaultValue={"ic_accountid"}
            options={[
              { label: "ic_accountid", value: "ic_accountid" },
            ]}
            className="w-full"
          />
          <ArrowRightOutlined className="text-secondary ml-6" />
        </div>
      ),
    },
    {
      title: (
        <div className="flex items-center gap-1.5">
          <img src={salesforce} alt="test" width={14} />
          <p className="body_Regular">
            Field from <span className="font-bold">Salesforce</span>
          </p>
          <div className="flex justify-center items-center border border-character p-1 rounded-full cursor-pointer">
            <img src={refreshBlackImg} alt="refreshBlack" width={14} />
          </div>
        </div>
      ),
      dataIndex: "hubField",
      key: "hubField",
      render: () => (
        <div className="flex items-center gap-1.5">
          <Select
            defaultValue={"ic_accountid"}
            options={[
              { label: "ic_accountid", value: "ic_accountid" },
            ]}
            className="w-full"
          />
        </div>
      ),
    },
  ];

  const data = [
    {
      key: "1",
    },
  ];

  const columnsMapping = [
    {
      title: (
        <div className="flex items-center gap-1.5 ml-5">
          <img src={snowflake} alt="test-snowFlake" width={14} />
          <p className="body_Regular !font-bold">{segmentName} (Segment)</p>
          <div className="flex justify-center items-center border border-character p-1 rounded-full cursor-pointer">
            <img src={refreshBlackImg} alt="refreshBlack" width={14} />
          </div>
        </div>
      ),
      dataIndex: "users",
      key: "users",
      render: (users) => (
        <div className="flex items-center gap-1.5">
          <Select
            disabled={true}
            value={users}
            className={`w-full`}
          />
          <ArrowRightOutlined className="text-secondary ml-6" />
        </div>
      ),
    },
    {
      title: (
        <div className="flex items-center gap-1.5">
          <img src={salesforce} alt="test" width={14} />
          <p className="body_Regular">
            Field from <span className="font-bold">Salesforce</span>
          </p>
          <div className="flex justify-center items-center border border-character p-1 rounded-full cursor-pointer">
            <img src={refreshBlackImg} alt="refreshBlack" width={14} />
          </div>
        </div>
      ),
      dataIndex: "hubField",
      key: "hubField",
      render: (hubField, record) => (
        <div className="flex items-center gap-1.5">
          <Select
            value={hubField}
            className="w-full"
            disabled={hubField === "Name"}
            showSearch
            placeholder="Select a field or create new"
            onChange={(value) => handleFieldChange(record.key, value)}
            dropdownRender={(menu) => (
              <>
                {menu}
                <Divider style={{ margin: '8px 0' }} />
                <Space style={{ padding: '0 8px 4px' }}>
                  <Input
                    placeholder="Enter new field name"
                    ref={inputRef}
                    value={newFieldName}
                    onChange={onNewFieldNameChange}
                    onKeyDown={(e) => e.stopPropagation()}
                  />
                  <Button type="text" icon={<PlusOutlined />} onClick={addNewField}>
                    Add field
                  </Button>
                </Space>
              </>
            )}
            options={salesforceFields}
          />
        </div>
      ),
    },
    {
      title: "Examples",
      dataIndex: "examples",
      key: "examples",
      render: (examples) => (
        <div className="w-full flex justify-between items-center">
          <p>e.g. {examples}</p>
        </div>
      ),
    }
  ];

  const onChange = (e, type) => {
    if (type === 1) {
      setValue(e.target.value);
    } else if (type === 2) {
      setSecValue(e.target.value);
    }
  };

  const handleFieldChange = (key, value) => {
    setDataMapping(prevMapping => 
      prevMapping.map(item => 
        item.key === key ? { ...item, hubField: value } : item
      )
    );

    const updatedMapping = dataMapping.find(item => item.key === key);
    if (updatedMapping) {
      setFieldMappings(prev => ({
        ...prev,
        [updatedMapping.users]: value
      }));
    }
  };

  const handleFinish = async () => {
    if(!segmentTableName){
      message.info("Something went wrong while saving the Segment");
      return;
    }
    
    try {
      setIsLoading(true);
      messageApi.open({
        type: 'loading',
        content: "Pushing to salesforce",
        duration: 0,
      });
      
      // FIXME: Enable this when Sync Segment is activated
      // const response = await pushSegmentToSalesforce({
      //   email: user?.email,
      //   object: "account",
      //   tableName: `segment_data_${segmentTableName.replaceAll('-', '_')}`,
      //   fieldMappings: {ic_accountid: "ic_accountid__c", ...fieldMappings},
      //   operationType: getOperationType(secValue)
      // });
      const response = {
        status: 200
      }
      
      if(response.status === 200){
        messageApi.destroy();
        message.success("Pushed Successfully");
      }
      navigate('/audiences');
    } catch (e) {
      console.error("Something went wrong", e);
      message.error("Something went wrong");
    } finally {
      messageApi.destroy();
      setIsLoading(false);
      navigate('/audiences');
    }
  };

  return (
    <>
      {contextHolder}
      <div className="h-screen overflow-y-scroll">
        <div className="h4_Medium text-primary px-32 py-4 flex items-center gap-3">
          <img src={salesforce} alt="hbImg" width={24} />
          <p>Configure Sync to Salesforce</p>
        </div>
        <div className="px-36 flex flex-col justify-center gap-10">
          <div className="flex flex-col gap-2 justify-center border-b border-character pb-10">
            <p className="h5_Regular">
              What would you like iCustomer to Send to Salesforce?
            </p>
            <Radio.Group
              onChange={(e) => onChange(e, 1)}
              value={value}
              className="flex flex-col gap-2"
            >
              <Radio
                value={1}
                className={`${
                  value === 1 && "bg-light-primary"
                } hover:bg-light-primary rounded-md duration-300 ease-in-out flex gap-1.5 items-end p-2`}
              >
                <div className="flex flex-col gap-0.5 items-start justify-start ">
                  <p className="h5_Regular">Object</p>
                  <p className="body_Regular text-secondary">
                    Sync records to objects such as users or organizations in
                    Salesforce.
                  </p>
                </div>
              </Radio>
              <Radio
                value={2}
                disabled={true}
                className={`${
                  value === 2 && "bg-light-primary"
                } hover:bg-light-primary rounded-md duration-300 ease-in-out flex gap-1.5 items-end p-2`}
              >
                <div className="flex flex-col gap-0.5 items-start justify-start ">
                  <p className="h5_Regular">Event</p>
                  <p className="body_Regular text-secondary">
                    Sync records as events to Salesforce. This is often in the form
                    of a track call.
                  </p>
                </div>
              </Radio>
              <Radio
                value={3}
                disabled={true}
                className={`${
                  value === 3 && "bg-light-primary"
                } hover:bg-light-primary rounded-md duration-300 ease-in-out flex gap-1.5 items-end p-2`}
              >
                <div className="flex flex-col gap-0.5 items-start justify-start ">
                  <p className="h5_Regular">Segment</p>
                  <p className="body_Regular text-secondary">
                    Create, sync, and keep up-to-date the query result as a
                    segment in Salesforce.
                  </p>
                </div>
              </Radio>
            </Radio.Group>
          </div>
          <div className="flex flex-col justify-center gap-2 border-b border-character pb-10">
            <p className="h5_Regular">
              Which Salesforce Object would you like to sync data to?
            </p>
            <div className="flex items-center gap-2 w-1/2">
              <Select
                placeholder="Select an object..."
                className="w-2/3"
                defaultValue={"accounts"}
                options={[
                  { label: "Accounts", value: "accounts" },
                  { label: "Contacts", value: "contacts" },
                ]}
              />
              <AgentCustomBtn otherClasses={"flex items-center gap-2"}>
                <img src={refreshImg} alt="refresh" width={14} />
                <p>Refresh</p>
              </AgentCustomBtn>
            </div>
          </div>
          <div className="flex flex-col gap-2 justify-center border-b border-character pb-10">
            <p className="h5_Regular">
              How do you want to update the records in Salesforce?
            </p>
            <Radio.Group
              onChange={(e) => onChange(e, 2)}
              value={secValue}
              className="flex flex-col gap-2"
            >
              <Radio
                value={1}
                className={`${
                  secValue === 1 && "bg-light-primary"
                } hover:bg-light-primary rounded-md duration-300 ease-in-out flex gap-1.5 items-end p-2`}
              >
                <div className="flex flex-col gap-0.5 items-start justify-start ">
                  <p className="h5_Regular">Upsert</p>
                  <p className="body_Regular text-secondary">
                    Push new records & update records that change in Salesforce.
                  </p>
                </div>
              </Radio>
              <Radio
                value={2}
                disabled={true}
                className={`${
                  secValue === 2 && "bg-light-primary"
                } hover:bg-light-primary rounded-md duration-300 ease-in-out flex gap-1.5 items-end p-2`}
              >
                <div className="flex flex-col gap-0.5 items-start justify-start ">
                  <p className="h5_Regular">Update</p>
                  <p className="body_Regular text-secondary">
                    Update particular fields on existing records.
                  </p>
                </div>
              </Radio>
              <Radio
                value={3}
                className={`${
                  secValue === 3 && "bg-light-primary"
                } hover:bg-light-primary rounded-md duration-300 ease-in-out flex gap-1.5 items-end p-2`}
              >
                <div className="flex flex-col gap-0.5 items-start justify-start ">
                  <p className="h5_Regular">Insert</p>
                  <p className="body_Regular text-secondary">
                    Push new records & do not update the records as they change in
                    Snowflake.
                  </p>
                </div>
              </Radio>
            </Radio.Group>
          </div>
          {secValue === 1 && (
            <div className="flex flex-col gap-2 justify-center border-b border-character pb-10">
              <p className="h5_Regular">
                How should records between your query results & Salesforce be matched?
              </p>
              <p className="h5_Regular text-secondary">
                Records in the query results & destination are matched when the ID
                value is equivalent.
              </p>
              <Table dataSource={data} columns={columns} pagination={false} />
            </div>
          )}
          <div className="flex flex-col gap-2 justify-center border-b border-character pb-10">
            <p className="h5_Regular">
              Which columns would you like to sync to Salesforce fields?
            </p>
            <p className="h5_Regular text-secondary">
              Configure how the columns in your query results should be mapped to
              fields in Salesforce
            </p>
            {mapping && (
              <Table
                dataSource={dataMapping}
                columns={columnsMapping}
                pagination={false}
                className="overflow-scroll"
              />
            )}
          </div>
        </div>
        <div className="flex justify-end items-center mr-6">
          <Button 
            className="bg-primary text-white" 
            onClick={handleFinish} 
            loading={isLoading}
          >
            Finish
          </Button>
        </div>
      </div>
    </>
  );
};

export default SalesforceConfig;

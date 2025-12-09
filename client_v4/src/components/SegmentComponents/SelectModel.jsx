import React, { useEffect, useState } from "react";
import { Input, Table, Tag, Tooltip, message } from "antd";
import snowflake from "../../assets/images/snowflakeImg.png";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import { activeSegmentAtom, entityColumnsAtom, selectedAudienceAtom } from "../../store";
import { getAllAudience } from "../../services/audience";
import { authUserAtom } from "../../store/atoms/AuthUserAtoms";
import {
  CheckCircleOutlined,
  SyncOutlined,
} from '@ant-design/icons';
import { convertToLabel, getTypeFromColumn } from "../../helpers/utilFunctions";
import { getModelColumns, getModels } from "../../services/model";

const { Search } = Input;

const SelectModel = () => {
  const setActiveSegment = useSetRecoilState(activeSegmentAtom);
  const [tableData, setTableData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const authUser = useRecoilValue(authUserAtom);
  const [selectedObject, setSelectedObject] = useRecoilState(selectedAudienceAtom)
  const [columnData, setColumnData] = useRecoilState(entityColumnsAtom);
  const [messageApi, contextHolder] = message.useMessage();

  // const namedEntities = [
  //   {
  //     key: "salesforce_account",
  //     name: "Accounts",
  //     type: "Model",
  //     labels: "Salesforce",
  //     status: true,
  //     lastUpdated: {
  //       createdAt: Date.now(),
  //       createdBy: authUser?.email,
  //     },
  //   },
  //   {
  //     key: "salesforce_lead",
  //     name: "Leads",
  //     type: "Model",
  //     labels: "Salesforce",
  //     status: true,
  //     lastUpdated: {
  //       createdAt: Date.now(),
  //       createdBy: authUser?.email,
  //     },
  //   },
  //   {
  //     key: "salesforce_contact",
  //     name: "Contacts",
  //     type: "Model",
  //     labels: "Salesforce",
  //     status: true,
  //     lastUpdated: {
  //       createdAt: Date.now(),
  //       createdBy: authUser?.email,
  //     },
  //   },
  //   {
  //     key: "salesforce_opportunity",
  //     name: "Opportunities",
  //     type: "Model",
  //     labels: "Salesforce",
  //     status: true,
  //     lastUpdated: {
  //       createdAt: Date.now(),
  //       createdBy: authUser?.email,
  //     },
  //   }
  // ];

  const prepareTableData = async () => {
    try {
      setIsLoading(true);
  
      // Get Audience Data
      const audienceResponse = await getAllAudience({
        organisation_id: authUser?.organisation_id,
      });
      const transformedAudienceData = audienceResponse.data.map((item) => ({
        key: item.id,
        name: item.audience_name,
        type: "Audience",
        labels: "Salesforce",
        status: item.status,
        lastUpdated: {
          createdAt: item.created_at,
          createdBy: item.created_by,
        },
      }));
      const excludedIds = [
        '11458da4-2e9e-4a25-a8d8-2a9bad85728f',
        '6294f95f-4c07-484d-8e2a-e57e871f326b',
        '90ccc064-7b46-443e-8db2-492feeff82ce',
      ];
      // Get Models Data
      const modelsResponse = await getModels({
        type: 'all',
        tenant_id: authUser.organisation_id
      });
      const transformedModelsData = modelsResponse?.data?.data
      ?.filter((x) => !excludedIds.includes(x?.id))
      .map((x) => ({
        key: x?.id,
        name: x?.model,
        type: 'Model',
        labels: 'Salesforce',
        status: true,
        lastUpdated: {
          createdAt: x.updated_at,
          createdBy: x.createdBy || 'jiten@zillasecurity.com',
        },
        ...x,
      })) || [];
  
      // const staticModel = {
      //   key: 'fb337c5a-1b2a-401e-981f-ef57bc476870',
      //   name: 'B2C',
      //   type: 'Model',
      //   labels: 'Custom',
      //   status: true,
      //   query: "SELECT * FROM dev.b2c_account_data",
      //   lastUpdated: {
      //     createdAt: new Date('2024-12-04'),
      //     createdBy: 'nachiket@icustomer.ai',
      //   },
      // };
  
      const combinedData = [
        ...transformedAudienceData,
        ...transformedModelsData,
        // staticModel,
      ];
  
      setTableData(combinedData);
      setFilteredData(combinedData);
    } catch (error) {
      console.error("Error preparing table data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
    },
    {
      title: "Type",
      dataIndex: "type",
      filters: [
        { text: 'Audience', value: 'Audience' },
        { text: 'Model', value: 'Model' }
      ],
      onFilter: (value, record) => record.type === value,
      render: (type) => (
        <div className="flex justify-start items-center gap-1">
          <img src={snowflake} alt={type} width={14} />
          <p>{type}</p>
        </div>
      ),
    },
    {
      title: <div className="flex gap-2">
          <h1>Status</h1>
          <Tooltip title={"Refresh"}>
            <SyncOutlined spin={isLoading} onClick={prepareTableData}/>
          </Tooltip>
        </div>,
      dataIndex: "status",
      render: (status) => (
        <div className="flex justify-start items-center">
          <Tag
            color={status === true ? "success" : status === false ? "processing" : "error"}
            icon={status === true ? <CheckCircleOutlined /> : <SyncOutlined spin={status === false} />}
          >
            {status === true ? "Ready" : status === false ? "Processing" : "Failed"}
          </Tag>
        </div>
      )
    },
    {
      title: "Labels",
      dataIndex: "labels",
      render: (label) => (
        <div className="flex justify-start items-center gap-1">
          <p>{label || "--"}</p>
        </div>
      ),
    },
    {
      title: "Last Updated",
      dataIndex: "lastUpdated",
      defaultSortOrder: 'descend',
      sorter: (a, b) => {
        const dateA = new Date(a.lastUpdated.createdAt).getTime();
        const dateB = new Date(b.lastUpdated.createdAt).getTime();
        return dateA - dateB;
      },
      render: ({ createdAt, createdBy }) => {
        const getInitials = (email) => {
          const [namePart] = email.split("@");
          const [firstName, lastName] = namePart.split(".");
          return lastName ? `${firstName[0]}${lastName[0]}`.toUpperCase() : firstName[0].toUpperCase();
        };

        const initials = getInitials(createdBy);

        return (
          <div className="flex justify-start items-center gap-2">
            <p>{createdAt instanceof Date ? createdAt.toLocaleDateString() : new Date(createdAt).toLocaleDateString()}</p>
            <Tooltip title={createdBy}>
              <div className="bg-gray-200 rounded-full py-0.5 px-2">
                {initials}
              </div>
            </Tooltip>
          </div>
        );
      },
    },
  ];

  const handleSearch = (value) => {
    setSearchText(value);
    if (!value) {
      setFilteredData(tableData);
      return;
    }

    const searchLower = value.toLowerCase();
    const filtered = tableData.filter(item => 
      item.name.toLowerCase().includes(searchLower)
    );
    setFilteredData(filtered);
  };

  async function getCatalogData(selectedObject){
    const loadingMessage = messageApi.loading('Loading columns...', 0);
    try {
      const {data} = await getModelColumns({id: selectedObject.key});
      
      let newColumns = data.columns.map((item) => ({
        field: item.col_name,
        label: convertToLabel(item.col_name),
        type: getTypeFromColumn(item.col_type),
        description: item.description
      }));

      if(authUser.organisation_name === "b2c.com"){ //Remove the below metioned fields for B2C Tenant
        console.log(authUser)
        newColumns = newColumns.filter(x => !(["account_id", "customer_name"].includes(x.field)))
      }

      setColumnData(newColumns);
      loadingMessage();
      messageApi.success('Columns loaded successfully');
    } catch (error) {
      console.error('Error in getCatalogData:', error);
      loadingMessage();
      messageApi.error('Failed to load columns: ' + (error.message || 'Unknown error'));
      setColumnData([]);
    }
  }

  const handleClick = (record) => {
    if (record.status) {
      console.log("Selected Model ", record)
      setSelectedObject(record);
      setActiveSegment(1);
      if(record.type !== "Audience"){
        getCatalogData(record);
      }
    }
  };

  useEffect(() => {
    prepareTableData();
  }, []);

  return (
    <>
      {contextHolder}
      <div className="h4_Medium text-primary px-32 py-4">Select a Parent Model</div>
      <Search
        placeholder="Search by name..."
        onSearch={handleSearch}
        onChange={(e) => handleSearch(e.target.value)}
        value={searchText}
        className="extendSearch mx-36 mb-4"
        allowClear
      />
      <div className="px-36 flex flex-col justify-center gap-4">
        <style>
          {`
            .ant-table-row.disabled {
              opacity: 0.5;
              pointer-events: none;
            }
          `}
        </style>
        <Table
          onRow={(record) => ({
            onClick: () => handleClick(record),
            className: !record.status ? "disabled" : "",
          })}
          loading={isLoading}
          pagination={true}
          columns={columns}
          dataSource={filteredData}
          className="cursor-pointer"
        />
      </div>
    </>
  );
};

export default SelectModel;

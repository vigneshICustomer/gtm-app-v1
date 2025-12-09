import React, { useEffect, useRef, useState, useCallback } from "react";
import { Card, Tooltip, Input, Table, Collapse, Upload, message, Modal, Button, Select, Steps } from "antd";
import piedpiper from "../../../assets/images/piedpiper.png";
import builtwith from "../../../assets/images/builtwith.png";
import ddenterprises from "../../../assets/images/ddenterprises.png";
import doublee from "../../../assets/images/doublee.png";
import databricks from "../../../assets/images/databricks.png";
import AgentCustomBtn from "../../AgentCustomBtn/AgentCustomBtn";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import { activeICPAtom } from "../../../store";
import debounce from 'lodash/debounce';
import axios from 'axios';
import Papa from 'papaparse';

import {
  modelDataAtom,
  columnsDataAtom,
  queryColumnsAtom,
  selectedRowKeysAtom,
  selectedTechnologyOptionAtom,
  samFilterCount,
  sqlQueryAtom,
  customerAccountData,
  lookAlikeResultsAtom,
  isLookALikeModelRunningAtom,
  isLookALikeModelReadyAtom,
  isLookALikeModelErrorAtom
} from "../../../store/atoms/SegmentAtoms";
import { InboxOutlined } from '@ant-design/icons';
import { FetchModels } from "../../../services/Settings";
import { createStyles, useTheme } from 'antd-style';
import { processLookALike, searchMasterData, createTrainingData } from "../../../services/audience";
import {AnimatePresence, motion} from 'framer-motion'
import LoaderComponent from "../../LoaderComponent";
import { error } from "logrocket";
import LookAlikeTimelineLoader from "./LookALikeLoader";
import { getSchemaName } from "../../../helpers/utilFunctions";
import { getModels, previewModelWithSqlQuery } from "../../../services/model";
import { authUserAtom, loginToken } from "../../../store/atoms/AuthUserAtoms";
import {lookalikeMockData} from "../../../lookalike_mock"

const useStyle = createStyles(({ token }) => ({
  'my-modal-body': {
    background: token.blue1,
    padding: token.paddingSM,
  },
  'my-modal-mask': {
    boxShadow: `inset 0 0 15px #fff`,
  },
  'my-modal-header': {
    borderBottom: `1px dotted ${token.colorPrimary}`,
  },
  'my-modal-footer': {
    color: token.colorPrimary,
  },
  'my-modal-content': {
    border: '1px solid #333',
  },
}));

const { Search } = Input;
const { Dragger } = Upload;

const LookAlike = () => {
  const { styles } = useStyle();
  const token = useTheme();
  const setActiveICP = useSetRecoilState(activeICPAtom);
  const [modelData, setModelData] = useRecoilState(modelDataAtom);
  const [columnsData, setColumnsData] = useRecoilState(columnsDataAtom);
  const [queryColumns, setQueryColumns] = useRecoilState(queryColumnsAtom);
  const [selectedRowKeys, setSelectedRowKeys] = useRecoilState(selectedRowKeysAtom);
  const [isLoading, setIsLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState([false, false]);
  const searchInputRef = useRef(null);
  const [searchResults, setSearchResults] = useState([]);
  const [selectedData, setSelectedData] = useRecoilState(customerAccountData);
  const [combinedData, setCombinedData] = useState([]);
  const sqlQuery = useRecoilValue(sqlQueryAtom);
  const [activeToggle, setActiveToggle] = useState('1');
  const [csvData, setCsvData] = useState(null);
  const [isModelRunning, setIsModelRunning] = useRecoilState(isLookALikeModelRunningAtom);
  const [isModelReady, setIsModelReady] = useRecoilState(isLookALikeModelReadyAtom);
  const [isModelError, setIsModelError] = useRecoilState(isLookALikeModelErrorAtom);
  const [lookAlikeResults, setLookAlikeResults] = useRecoilState(lookAlikeResultsAtom)
  const [csvSelectedRowKeys, setCsvSelectedRowKeys] = useState([]);
  const [allModels, setAllModels] = useState([]);
  const [selectedModel, setSelectedModel] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const user = useRecoilValue(authUserAtom)
  const jwtToken = useRecoilValue(loginToken)

  const validateModelColumns = (fields) => {
    const requiredColumns = ['account_country', 'account_url', 'account_name'];
    const missingColumns = requiredColumns.filter(col => 
      !fields.some(field => field.name === col)
    );
    
    if (missingColumns.length > 0) {
      message.error(`This model cannot be used as it's missing required columns: ${missingColumns.join(', ')}`);
      setCurrentStep(0);
      setSelectedModel(null);
      return false;
    }
    return true;
  };

  const fetchAllModels = async () => {
    try {
      const response = await getModels({ type: 'all', tenant_id: user.organisation_id });
      if (response?.data?.data) {
        setAllModels(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching models:", error);
      message.error("Failed to fetch models");
    }
  };

  useEffect(() => {
    fetchAllModels();
  }, []);

  useEffect(() => {
    if (selectedModel) {
      fetchModelsData();
    }
  }, [selectedModel]);

  const validateMandatoryFields = (data) => {
    const mandatoryFields = ['account_name', 'account_country', 'account_url'];
    const missingFields = [];

    for (const field of mandatoryFields) {
      if (!data.every(item => item[field])) {
        missingFields.push(field);
      }
    }

    return missingFields;
  };

  console.log({selectedData});

  const handleCsvUpload = (info) => {
    const { status, originFileObj } = info.file;
    if (info.file.status !== 'uploading') {
      console.log(info.file, info.fileList);
    }
    if (status === 'done') {
      Papa.parse(originFileObj, {
        complete: (result) => {
          console.log('Parsed CSV:', result.data);
          const missingFields = validateMandatoryFields(result.data);
          if (missingFields.length > 0) {
            message.error(`Missing mandatory fields: ${missingFields.join(', ')}`);
          } else {
            setCsvData(result.data);
            // Select all rows by default
            setCsvSelectedRowKeys(result.data.map((_, index) => index));
            message.success(`${info.file.name} file uploaded and validated successfully.`);
          }
        },
        header: true,
        skipEmptyLines: true
      });
    } else if (status === 'error') {
      message.error(`${info.file.name} file upload failed.`);
    }
  };

  const callCreateTrainingData = async () => {
    try {
      let data;
      if (activeToggle === '1') {
        data = {
          customer_accounts: selectedData,
          is_csv: false,
          sql_query: sqlQuery,
          schema: getSchemaName(jwtToken)
        };
      } else {
        data = {
          customer_accounts: csvData.filter((_, index) => csvSelectedRowKeys.includes(index)),
          is_csv: true,
          sql_query: sqlQuery
        };
      }
      setIsModelRunning(true)
      setActiveICP(2);
      // const response = await createTrainingData(data);
      const response = {
        status: 200,
        data: {
          message: "Training data created and predictions made successfully"
        }
      }
      console.log('Training data created:', response);
      if(response.status === 200 && response?.data?.message === "Training data created and predictions made successfully"){
        setLookAlikeResults(lookalikeMockData)
        setIsModelReady(true)
        message.success('Look-a-like process completed successfully');
      } else {
        throw new Error(response?.data?.error || "Look a like process failed, Try again")
      }
    } catch (error) {
      console.error('Error processing look-alike Model:', error);
      setIsModelError({
        error: true,
        message: error?.message || "Look a like process failed, Try again"
      })
      message.error('Look a like process failed, Try again');
    } finally {
      setIsModelRunning(false)
    }
  };

  const searchAccounts = async (query) => {
    try {
      const response = await searchMasterData({query})
      const newSearchResults = response.data.map(x => ({
        ...x,
        key: x.id
      }));
      setSearchResults(newSearchResults);
      updateCombinedData(newSearchResults, selectedData);
    } catch (error) {
      console.error("Error searching accounts:", error);
      message.error("Failed to search accounts. Please try again.");
    }
  };

  const updateCombinedData = (newSearchResults, currentSelectedData) => {
    const combinedSet = new Set([...currentSelectedData.map(item => item.id), ...newSearchResults.map(item => item.id)]);
    const newCombinedData = [...currentSelectedData, ...newSearchResults.filter(item => !currentSelectedData.some(selected => selected.id === item.id))];
    setCombinedData(newCombinedData);
  };

  const debouncedSearch = useCallback(
    debounce((value) => {
      if (value) {
        searchAccounts(value);
      } else {
        setSearchResults([]);
        setCombinedData(selectedData);
      }
    }, 300),
    [selectedData]
  );

  const handleSearch = (value) => {
    debouncedSearch(value);
  };

  const classNames = {
    body: styles['my-modal-body'],
    mask: styles['my-modal-mask'],
    header: styles['my-modal-header'],
    footer: styles['my-modal-footer'],
    content: styles['my-modal-content'],
  };

  const modalStyles = {
    header: {
      borderRadius: 0,
      paddingInlineStart: 5,
    },
    body: {
      borderRadius: 5,    
    },
    mask: {
      backdropFilter: 'blur(10px)',
    },
    footer: {
      
    },
  };

  const onSearch = (value) => {
    console.log(value);
  };

  const toggleModal = (idx, target) => {
    setIsModalOpen((p) => {
      p[idx] = target;
      return [...p];
    });
  };

  const onSelectChange = (newSelectedRowKeys, selectedRows) => {
    if (newSelectedRowKeys.length >= 30) {
      setSelectedRowKeys(newSelectedRowKeys);
      setSelectedData(selectedRows);
      updateCombinedData(searchResults, selectedRows);
    } else {
      message.warning('You must select at least 30 accounts.');
    }
  };

  const onCsvSelectChange = (newSelectedRowKeys) => {
    if (newSelectedRowKeys.length >= 30) {
      setCsvSelectedRowKeys(newSelectedRowKeys);
    } else {
      message.warning('You must select at least 30 accounts.');
    }
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
    getCheckboxProps: (record) => ({
      disabled: selectedRowKeys.length <= 30 && selectedRowKeys.includes(record.key),
    }),
  };

  const csvRowSelection = {
    selectedRowKeys: csvSelectedRowKeys,
    onChange: onCsvSelectChange,
    getCheckboxProps: (record) => ({
      disabled: csvSelectedRowKeys.length <= 30 && csvSelectedRowKeys.includes(record.key),
    }),
  };

  const customRequest = ({ file, onSuccess }) => {
    setTimeout(() => {
      onSuccess("ok");
    }, 0);
  };

  const handleModelSelect = (modelId) => {
    setSelectedModel(modelId);
  };

  const fetchModelsData = async () => {
    if (!selectedModel) return;
    
    setIsLoading(true);
    try {
        const selectedModelDetails = allModels.filter(x => selectedModel === x.id)[0]

        console.log({selectedModelDetails})

        const resp = await previewModelWithSqlQuery({query: selectedModelDetails.query})

        console.log({resp})
        // Validate required columns
        if (!validateModelColumns(resp?.data?.fields)) {
          return;
        }

       
        const modelDataWithKeys = resp?.data?.rows.map((x, index) => ({
          ...x,
          key: index + 1,
        }));
        setModelData(modelDataWithKeys);
        setSelectedRowKeys(modelDataWithKeys.map(x => x.key));
        setSelectedData(modelDataWithKeys);
        setColumnsData(resp?.data?.fields)
        const fieldsData = resp?.data?.fields.map(x => {
            if(["account_name", "account_industry", "account_url", "account_revenue", "account_employees", "account_linkedin"].includes(x.name)){
              return {
                title: x?.name.split(/[-_]/).pop().replace(/(^\w)/g, g => g[0].toUpperCase()).trim(),
                dataIndex: x?.name,
                key: x?.name
            };
            }
        }).filter(x => x);
        setQueryColumns(fieldsData);
        setCurrentStep(1);
    } catch (error) {
        console.error("Error fetching models data:", error);
        message.error("Failed to fetch model data");
        setCurrentStep(0);
        setSelectedModel(null);
    } finally {
        setIsLoading(false);
    }
  };

  const renderModelSelection = () => (
    <div className="max-h-[40vh] overflow-auto">
      <Table
        dataSource={allModels}
        columns={[
          {
            title: 'Model Name',
            dataIndex: 'model',
            key: 'model',
          },
          {
            title: 'Description',
            dataIndex: 'description',
            key: 'description',
          },
          {
            title: 'Action',
            key: 'action',
            render: (_, record) => (
              <Button 
                type="primary"
                onClick={() => handleModelSelect(record.id)}
                loading={isLoading && selectedModel === record.id}
              >
                {selectedModel === record.id ? 'Loading...' : 'Select'}
              </Button>
            ),
          },
        ]}
        pagination={true}
        loading={isLoading}
        size="small"
      />
    </div>
  );

  const renderAccountsTable = () => (
    <div className="max-h-[40vh] overflow-auto">
      <Steps
        size="small"
        current={currentStep}
        items={[
          {
            title: 'Select Model',
          },
          {
            title: 'Select Accounts',
          },
        ]}
        className="mb-4"
      />
      {selectedModel && (
        <>
          <div className="mb-4 flex justify-between items-center">
            <h3>Selected Model: {allModels.find(m => m.id === selectedModel)?.model}</h3>
            <Button type="link" onClick={() => setCurrentStep(0)}>Change Model</Button>
          </div>
          <Table
            dataSource={modelData}
            columns={queryColumns}
            pagination={true}
            loading={isLoading}
            size="small"
            scroll={{x:1500}}
            sticky={{
              offsetHeader: 0,
            }}
            rowSelection={rowSelection}
          />
        </>
      )}
    </div>
  );

  const items = [
    {
      key: '1',
      label: <div className="flex justify-between items-center">
        <h1>Select Customer Accounts for Look-a-like from your CRM based models</h1>
        <p>Selected Accounts: <span>{selectedRowKeys.length} out of {modelData.length}</span></p>
      </div>,
      children: currentStep === 0 ? renderModelSelection() : renderAccountsTable()
      },
    // {
    //   key: '2',
    //   label: 'Upload a CSV to select your customer accounts',
    //   children: <>
    //     <Dragger
    //       accept=".csv"
    //       beforeUpload={(file) => {
    //         const isCsv = file.type === 'text/csv';
    //         if (!isCsv) {
    //           message.error('You can only upload CSV files!');
    //         }
    //         return isCsv || Upload.LIST_IGNORE;
    //       }}
    //       customRequest={customRequest}
    //       onChange={handleCsvUpload}
    //     >
    //       <p className="ant-upload-drag-icon">
    //         <InboxOutlined />
    //       </p>
    //       <p className="ant-upload-text">Click or drag file to this area to upload</p>
    //       <p className="ant-upload-hint">
    //         Please make sure that you have Account URL (account_url) or Account Name (account_name) column specified in the CSV Record
    //       </p>
    //     </Dragger>
    //     {csvData && (
    //       <div className="max-h-[40vh] overflow-auto mt-4">
    //         <Table
    //           dataSource={csvData.map((row, index) => ({ ...row, key: index }))}
    //           columns={Object.keys(csvData[0]).map(key => ({ title: key, dataIndex: key, key: key }))}
    //           pagination={true}
    //           size="small"
    //           scroll={{x:1500}}
    //           sticky={{
    //             offsetHeader: 0,
    //           }}
    //           rowSelection={csvRowSelection}
    //         />
    //       </div>
    //     )}
    //   </>,
    // },
  ];

  const handleAfterOpenChange = (open) => {
    if (open && searchInputRef.current) {
      setTimeout(() => {
        searchInputRef.current.focus();
      }, 0);
    }
  };

  const handleAddtoList = () => {
    const updateModelData = (newSearchResults, currentSelectedData) => {
      const combinedSet = new Set([...currentSelectedData.map(item => item.id), ...newSearchResults.map(item => item.id)]);
      const newCombinedData = [...currentSelectedData, ...newSearchResults.filter(item => !currentSelectedData.some(selected => selected.id === item.id))];
      setModelData(newCombinedData);
    };
    updateModelData(modelData, selectedData)
    toggleModal(0, false)
  }

  const [filterDataCount, setFilterDataCount] = useRecoilState(samFilterCount);

  const handleNext = async () => {
    await callCreateTrainingData();
    console.log("NEXT");
  };

  return (
    <>
      <Modal
        title="Search Customers and add them here"
        open={isModalOpen[0]}
        onOk={handleAddtoList}
        onCancel={() => toggleModal(0, false)}
        classNames={`min-w-1/2`}
        styles={modalStyles}
        width={1000}
        afterOpenChange={handleAfterOpenChange}
        footer={[
          <>
          <Button key="submit" type="">Cancel</Button>
          </>,
          <>
          <Button key="submit" type="primary" onClick={handleAddtoList}>Add to list</Button>
          </>
        ]}
      >
        <Search
          placeholder="Search by account name or URL"
          onSearch={handleSearch}
          onChange={(e) => handleSearch(e.target.value)}
          enterButton
          className="my-2"
          allowClear
          ref={searchInputRef}
        />
        <Table
          dataSource={combinedData}
          columns={queryColumns}
          pagination={true}
          loading={isLoading}
          size="small"
          scroll={{y: 300}}
          rowSelection={{
            type: 'checkbox',
            ...rowSelection,
          }}
        />
        <p><span className="font-bold">{selectedData.length > 0 ? selectedData.length : 0}</span> Records Selected</p>
      </Modal>
      {
        // !isModelRunning ? 
        // <LookAlikeTimelineLoader /> : 
        <div className="grid grid-cols-12 min-h-[80vh]">
        <Card
          title={
            <div className="relative w-fit">
              <span className="h4_Medium !font-bold text-primary">Look-a-Like</span>{" "}
              <Tooltip
                title={
                  <p>
                    <span className="font-bold">Define Lookalike List</span> to add
                    accounts you want to replicate. We'd suggest adding anywhere
                    between 10-50 lookalikes to start.{" "}
                    <span className="font-bold">
                      This list should NOT be your entire customer list.
                    </span>{" "}
                    Instead, focus on the best of the best — high NPS accounts,
                    customers in hot segments, or the top opportunities you'd most
                    like to clone.
                  </p>
                }
                color="#2966BC"
                placement="right"
              >
                <span className="cursor-help border bg-primary rounded-full text-white px-2 py-0 absolute top-0 text-sm z-50 -right-6">
                  i
                </span>
              </Tooltip>
            </div>
          }
          className="col-span-10"
        >
          <Collapse
            accordion={true}
            items={items}
            defaultActiveKey="1"
            onChange={(key) => {
              setActiveToggle(key);
              if (key === '1') {
                setCurrentStep(0);
              }
            }}
          />
          <div className="w-full mt-6 flex justify-between">
            <AgentCustomBtn otherClasses={"!bg-white !text-primary"} onClick={() => setActiveICP(0)}>
              Back
            </AgentCustomBtn>
          </div>
        </Card>
        <AnimatePresence>
          {
          <>
            <motion.div 
              className="response-container col-span-2 px-4 bg-[#fafafa] flex flex-col justify-between"
              initial={{ opacity: 0, scaleX: 0 }}  
              animate={{ opacity: 1, scaleX: 1 }}  
              exit={{ opacity: 0, scaleX: 0 }}  
              transition={{ duration: 0.5 }}  
              style={{ originX: 0 }}  
            >
                <div className="top-dynamic-section-result flex-1">
                  <h3 className="py-2 mx-4 pl-4 rounded">
                    <span className="h4_Medium !font-bold text-primary ">Result Summary</span>
                  </h3>
                  <div className="middle-container flex align-middle items-center justify-center h-[87.5%]">
                    <div className="results-container flex flex-col justify-evenly gap-y-4 ">
                    <div className="flex flex-col items-center justify-center">
                        <dd className="text-gray-800 text-center mb-3.5">Total Number of new Accounts that matches Criteria</dd>
                        <dt className="mb-2 text-3xl font-extrabold">{filterDataCount}</dt>
                    </div>
                    <div className="flex flex-col items-center justify-center">
                        <dd className="text-gray-800 text-center mb-3.5">Number of Customer Accounts for LookAlike selected</dd>
                        <dt className="mb-2 text-3xl font-extrabold">{activeToggle === '1' ? selectedRowKeys.length : selectedRowKeys.length }</dt>
                    </div>
                    <div className="flex flex-col items-center justify-center">
                        <dd className="text-gray-800 text-center mb-3.5">Total Number of Accounts that Match Criteria</dd>
                        <dt className="mb-2 text-3xl font-extrabold">{Number(filterDataCount) + (activeToggle === '1' ? Number(selectedRowKeys.length) : csvSelectedRowKeys.length)}</dt>
                    </div>
                    </div>
                  </div>
                </div>
                <div className="bottom flex justify-end mb-4">
                  <>
                    <Button 
                      onClick={handleNext} 
                      disabled={activeToggle === '1' ? selectedRowKeys.length < 30 : csvSelectedRowKeys.length < 30} 
                      className="bg-primary text-white py-4 px-6"
                    >
                      Continue
                    </Button>
                  </>
                </div>
              </motion.div>
          
            </>
          }
        </AnimatePresence>
      </div>
      }
    </>
  );
};

export default LookAlike;

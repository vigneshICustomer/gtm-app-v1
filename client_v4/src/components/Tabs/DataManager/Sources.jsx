import React, { useState, useEffect } from 'react';
import { Button, Input, Card, Progress, Table, Dropdown, Badge } from 'antd';
// import {
//     SalesforceOutlined,
//     HubspotOutlined,
//     DatabaseOutlined,
//     CloudServerOutlined,
//     HddOutlined,
// } from '@ant-design/icons';
import Sources_part2 from './Sources_part2';
import sfimg from '../../../assets/images/salesforceImg.png';
import hubspot from '../../../assets/images/hubspot.png';
import databricks from '../../../assets/images/databricks.png';
import redshift from '../../../assets/images/redshift.png';
import bigquery from '../../../assets/images/bigquery.png';
import postgres from '../../../assets/images/postgres.png';
import mysql from '../../../assets/images/mysql.png';
import s3 from '../../../assets/images/s3.png';
import gcloud from '../../../assets/images/gcloudstorage.png';
import azurepng from '../../../assets/images/azurepng.png';
import reltio from '../../../assets/images/reltio.png';
import snowflake from '../../../assets/images/snowflake_logo.png'
import clickhouse from '../../../assets/images/clickhouse.jpg'
import rockset from '../../../assets/images/rockset.png'
import kafka from '../../../assets/images/kafka.png'
import es from '../../../assets/images/es.png'
import singlestore from '../../../assets/images/singlestore.jpg'
import athena from '../../../assets/images/athena.png'
import http from '../../../assets/images/http.png'
import trino from '../../../assets/images/trino.png'
import { useRecoilValue } from 'recoil';
import { authUserAtom } from '../../../store/atoms/AuthUserAtoms';
import { integrationStatusAtom } from '../../../store/atoms/IntegrationAtoms';
import { jwtDecode } from 'jwt-decode';
import { CheckOutlined } from '@ant-design/icons';


const Sources = () => {
    const [selectedModel, setSelectedModel] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedSource, setSelectedSource] = useState(null);
    const [isConnecting, setIsConnecting] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);
    const [isCompleted, setIsCompleted] = useState(false);
    const authUser = useRecoilValue(authUserAtom)

    
    const connectedApps = useRecoilValue(integrationStatusAtom)
    const sourceOptions = authUser.organisation_id === '10885d41-8569-44ea-ba7e-56d26f4b641c' ? [{ label: 'Salesforce', logo: sfimg, value: 'a' }, { label: 'Hubspot', logo: hubspot, value: 'b' },{ label: 'Google BigQuery', logo: bigquery, value: 'e' }] : [
        { label: 'Google BigQuery', logo: bigquery, value: 'a' },
        { label: 'Salesforce', logo: sfimg, value: 'b' },
        { label: 'Hubspot', logo: hubspot, value: 'c' },
        
        { label: 'Databricks', logo: databricks, value: 'd' },
        { label: 'Reltio', logo: reltio, value: 'e' },
        { label: 'Amazon Redshift', logo: redshift, value: 'f' },
      
        { label: 'Postgres', logo: postgres, value: 'g' },
        { label: 'MySQL', logo: mysql, value: 'h' },
        { label: 'Amazon S3', logo: s3, value: 'i' },
        { label: 'Google Cloud Storage', logo: gcloud, value: 'j' },
        { label: 'Azure Archive Storage', logo: azurepng, value: 'k' },
        { label: 'Snowflake', logo: snowflake, value: 'l' },
        { label: 'Clickhouse', logo: clickhouse, value: 'm' },
        { label: 'Rockset', logo: rockset, value: 'n' },
        { label: 'Trino', logo: trino, value: 'o' },
        { label: 'Kafka', logo: kafka, value: 'p' },
        { label: 'Elastic Search', logo: es, value: 'q' },
        { label: 'Singlestore', logo: singlestore, value: 'r' },
        // { label: 'MotherDuck', logo: snowflake, value: 'k' },
        { label: 'Amazon Athena', logo: athena, value: 's' },
        { label: 'HTTP Request', logo: http, value: 't' },
        // Add more options as needed
    ];
    const defaultModelsData = [
        {
            key: '1',
            table: 'Google BigQuery',
            type: 'Warehouse',
        },
        // ...connectedApps.map((app, index) => ({
        //     key: `${index + 2}`, 
        //     table: app,
        //     type: 'Integration',
        // })),
    ]
    const [modelsData, setModelsData] = useState(defaultModelsData);
    const [types, setTypes] = useState([...new Set(modelsData?.map(data => data?.type))])
    
    const columns = [
        {
            title: 'Name',
            dataIndex: 'table',
            key: 'table',
            // render: (text, record) => (
            //     <Button type="link" onClick={() => handleModelClick(record)}>
            //         {text}
            //     </Button>
            // ),
        },
        {
            title: 'Type',
            dataIndex: 'type',
            key: 'type',
        },
    ];
    const steps = [
        'Check network connectivity',
        `Validate ${selectedSource?.label} credentials`,
        'Verify permission to list schemas and tables',
        'Verify permission to write to planner schema',
        'Verify permission to write to audit schema',
    ];

    useEffect(() => {
        if (isConnecting && currentStep < steps.length) {
            const timer = setTimeout(() => {
                setCurrentStep((prevStep) => prevStep + 1);
            }, 2000);
            return () => clearTimeout(timer);
        } else if (currentStep === steps.length) {
            setIsCompleted(true);
        }
    }, [isConnecting, currentStep]);

    const handleModelClick = (model) => {
        setSelectedModel(model);
    };

    const handleOpenSourceSelection = () => {
        setIsModalOpen(true);
    };

    const handleSourceCardClick = (source) => {
        if(source.label == "Salesforce"){
            window.location.href = 'https://app.icustomer.ai/api_v3/oauth/login?tenant_id='+authUser.organisation_id+'&user_name='+authUser.username?.replace("|", " ")+'&email='+authUser.email+'&tenant_name='+authUser.organisation_name+'&source=salesforce_v4&user_id='+authUser.user_id
        }  else if (source.label == "Hubspot"){
            window.location.href = 'https://app.icustomer.ai/api_v3/oauth/login?tenant_id='+authUser.organisation_id+'&user_name='+authUser.username?.replace("|", " ")+'&email='+authUser.email+'&tenant_name='+authUser.organisation_name+'&source=hubspot_v4&user_id='+authUser.user_id
        }  else if(source.label == "Google BigQuery"){
            const userId = authUser?.user_id;
            const clientId = import.meta.env.VITE_GOOGLE_BIGQUERY_CLIENT_ID;
            const redirectUri = "https://app.icustomer.ai/api_v3/integration/handleGBQcode";
            const scope = encodeURIComponent("https://www.googleapis.com/auth/bigquery https://www.googleapis.com/auth/cloud-platform");

            const oauthUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=${scope}&access_type=offline&prompt=consent&state=${encodeURIComponent(JSON.stringify({ user_id: userId, source: import.meta.env.VITE_GBQ_SOURCE }))}`;

            window.location.href = oauthUrl;
        }
        else {
            setSelectedSource(source);
        }
    };

    const handleConnect = () => {
        setIsConnecting(true);
    };

    const onBack = () => {
        setSelectedModel(null)
        isModalOpen(false)
    }
    const onChange = (e) => {
        const value = e.target.value
        if (value?.trim() === "") {
            setModelsData([...defaultModelsData])
            return;
        }
        setModelsData(defaultModelsData?.filter(data => data?.table?.toLowerCase()?.includes(value?.toLowerCase())))
    }

    const handleClick = (type) => {
        console.log(type);
    
        const typeExists = modelsData?.some(data => data?.type === type);
    
        if (typeExists) {
            console.log("Exists");
            // Remove the item with the matching type
            setModelsData(modelsData.filter(data => data?.type !== type));
        } else {
            console.log("Does not exist");
            // Find all records in defaultModelsData with the same type
            const recordsToAdd = defaultModelsData.filter(data => data?.type === type);
            setModelsData([...modelsData, ...recordsToAdd]);
        }
    };       

    const [items, setItems] = useState(types?.map((type, index) => (
        {
            key: `${index}_${type}`,
            label: (
                <div className={`${!(modelsData?.map(data => data?.type)?.includes(type)) && 'pl-[1.4rem]'}`}>{type}</div>
            ),
            icon: (modelsData?.map(data => data?.type)?.includes(type)) ? <CheckOutlined /> : null,
            onClick: () => handleClick(type)
        }
    )))

    useEffect(() => {
        setItems(types?.map((type, index) => (
            {
                key: `${index}_${type}`,
                label: (
                    <div className={`${!(modelsData?.map(data => data?.type)?.includes(type)) && 'pl-[1.4rem]'}`}>{type}</div>
                ),
                icon: (modelsData?.map(data => data?.type)?.includes(type)) ? <CheckOutlined /> : null,
                onClick: () => handleClick(type)
            }
        )))
    }, [modelsData])

    return (
        <div>
            {!selectedModel && !isModalOpen ? (
                <>
                {authUser?.role !== "Viewer" &&
                    <div className='flex justify-between mb-2'>
                        <div className='flex justify-center gap-4'>
                            <Input placeholder={"Search"} className='w-[65%]' onChange={onChange} />
                            <Dropdown
                                menu={{
                                    items,
                                }}
                            >
                                <Button>
                                    Type
                                </Button>
                            </Dropdown>
                            <Button type="primary" onClick={handleOpenSourceSelection}>Add Source</Button>
                        </div>
                    </div>
                }
                    <Table
                        dataSource={modelsData}
                        columns={columns}
                        pagination={false}
                    />
                </>
            ) : isModalOpen ? (
                <>
                    {selectedSource ? (
                        <>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
                                <div className='justify-start items-center' style={{ display: 'flex', marginBottom: '20px' }}>
                                    <img src={selectedSource.logo} alt={selectedSource.label} style={{ width: 40, height: 40, marginRight: 8 }} />
                                    <span className='text-[25px]'>{'Connect to ' + selectedSource.label}</span>
                                </div>
                                {isConnecting ? (
                                    <>
                                        {steps.map((step, index) => (
                                            <div key={index} style={{ marginBottom: 10 }}>
                                                <Progress
                                                    percent={index < currentStep ? 100 : 0}
                                                    showInfo={false}
                                                    status={index < currentStep ? 'success' : 'normal'}
                                                />
                                                <span style={{ marginLeft: 10 }}>{step}</span>
                                            </div>
                                        ))}
                                        {isCompleted && (
                                            <Button type='primary' onClick={() => setIsModalOpen(false)}>Completed</Button>
                                        )}
                                    </>
                                ) : (
                                    <>
                                        <div style={{ width: '80%', marginBottom: '20px' }}>
                                            <h3 className='text-[grey]'>Step 1</h3>
                                            <p><strong>Configure your credentials</strong></p>
                                            <Input placeholder="Credentials" className="mb-4 mt-2" />
                                            <Button>Refresh</Button>
                                            <Button type="primary" style={{ marginLeft: '10px' }}>New credentials</Button>
                                        </div>
                                        <div style={{ width: '80%' }}>
                                            <h3 className='text-[grey]'>Step 2</h3>
                                            <p className='mb-4'><strong>Configure your {selectedSource.label} source</strong></p>
                                            <h3 style={{ fontWeight: 600 }}>Project</h3>
                                            <p className='text-[12px] text-[grey]'>This is the unique identifier for the Google Cloud project to which your {selectedSource.label} data warehouse belongs. The project ID can be found in the Google Cloud web console by clicking on your project name in the top navigation bar or by visiting the project settings page. Visit our docs for details.</p>
                                            <Input placeholder="Project ID" className="mb-4 mt-2" />
                                            <h3 style={{ fontWeight: 600 }}>Dataset location</h3>
                                            <p className='text-[12px] text-[grey]'>This is the geographic location of your {selectedSource.label} dataset(s). It can be found by querying the INFORMATION_SCHEMA.SCHEMATA view or by visiting the Google Cloud web console and clicking on a {selectedSource.label} dataset in the Explorer panel. For details, see {selectedSource.label} docs.</p>
                                            <Input placeholder="Dataset location" className="mb-4 mt-2" />
                                        </div>
                                        <div style={{ width: '80%' }}>
                                            <h3 className='text-[grey]'>Step 3</h3>
                                            <p className='mb-4'><strong>Choose your sync engine</strong></p>
                                            <h3 style={{ fontWeight: 600 }}>Lightning sync engine</h3>
                                            <p className='text-[12px] text-[grey]'>This option provides optimal performance for {selectedSource.label} and other enhanced platform features.</p>
                                            <Input placeholder="Lightning sync engine configuration" className="mb-4 mt-2" />
                                        </div>
                                        <div className='flex justify-end gap-4 my-2'>
                                            <Button onClick={() => setSelectedSource(null)}>Cancel</Button>
                                            <Button type='primary' onClick={handleConnect}>Connect</Button>
                                        </div>
                                    </>
                                )}
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="grid grid-cols-3 gap-4">
                                {sourceOptions.map((source) => (
                                    <Card
                                        key={source.value}
                                        onClick={(source.label === "Salesforce" || source.label === "Hubspot" || source.label === "Google BigQuery") ? 
                                            () => handleSourceCardClick(source) : null}
                                        hoverable={(source.label === "Salesforce" || source.label === "Hubspot" || source.label === "Google BigQuery")}
                                        style={{ 
                                            textAlign: 'center', 
                                            alignItems: 'center', 
                                            display: 'flex', 
                                            justifyContent: 'center', 
                                            gap: 2, 
                                            backgroundColor: (source.label === "Google BigQuery" || source.label === "Salesforce" || source.label === "Hubspot") ? '#f3f3f3' : '#e0e0e0',
                                            opacity: (source.label === "Google BigQuery" || source.label === "Salesforce" || source.label === "Hubspot") ? 1 : 0.5,
                                            cursor: (source.label === "Salesforce" || source.label === "Hubspot" || source.label === "Google BigQuery") ? 'pointer' : 'not-allowed'
                                        }}
                                    >
                                        <div className='flex justify-center items-center relative w-full'>
                                            {source.label === "Google BigQuery" && (
                                                <div style={{ position: 'absolute', top: '-20px', right: '-165px' }}>
                                                    <Badge count="Integrated" style={{ backgroundColor: '#52c41a' }} />
                                                </div>
                                            )}
                                            <img src={source.logo} alt={source.label} style={{ width: 40, height: 40, marginRight: 8 }} />
                                            <span className='font-bold text-black text-[15px]'>{source.label}</span>
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        </>
                    )}
                </>
            ) : (
                <>
                    <Sources_part2 source={selectedModel} onBack={onBack} />
                </>
            )}
        </div>
    );
};

export default Sources;

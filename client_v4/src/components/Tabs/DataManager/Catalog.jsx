import React, { useState, useEffect } from 'react';
import { Table, Button, Input, Spin, Alert , Badge } from 'antd';
import AmplitudeProductEvents from './AmplitudeProductEvents';
import { jwtDecode } from 'jwt-decode';
import snowflake from '../../../assets/images/bigquery.png';
import { useRecoilValue } from 'recoil';
import { authUserAtom } from '../../../store/atoms/AuthUserAtoms';
import { FetchCatalogueV2 } from '../../../services/Settings';

const ORGANIZATION_CONFIGS = {
    'talkable.com': {
        defaultData: []
    },
    'zillasecurity.com': {
        needsFetch: true
    },
    'reltio.com': {
        needsFetch: true
    },
    'whoozbuying.com': {
        needsFetch: true
    },
    'icustomer.ai': {
        defaultData: [
            {
                key: '2',
                table: 'Account',
                description: 'Represents organizations or individuals involved in business relationships. Accounts typically store information like company name, address, industry, and associated contacts.',
                type: <img src={snowflake} height={20} width={20} alt="Snowflake" />,
                slug: 'account'
            },
            {
                key: '6',
                table: 'Contact',
                slug: 'contact',
                description: 'Represents individuals who are associated with accounts and opportunities. Contacts typically include details like name, email, phone, and role in the organization.',
                type: <img src={snowflake} height={20} width={20} alt="Snowflake" />,
            }
        ]
    }
};

const Catalog = ({ table }) => {
    const [selectedModel, setSelectedModel] = useState(null);
    const [modelsData, setModelsData] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredData, setFilteredData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    
    const authUser = useRecoilValue(authUserAtom)
    const organization = authUser?.organisation_name;

    const handleModelClick = (model) => {
        setSelectedModel(model);
    };

    const transformCatalogData = (rawData) => {
        return rawData.map((row, idx) => ({
            key: idx + 1,
            table: row?.table_name,
            description: {
                text: `This ${row.table_type.toLowerCase()} named as ${row.table_name.toLowerCase()} is created by the platform to maintain the unified entity of the ${row.table_name.toLowerCase()} object in the dataset ${row.table_schema}`,
                tableName: row?.table_name,
                tableNameLower: row?.table_name.toLowerCase()
            },
            type: <img src={snowflake} height={20} width={20} alt="Snowflake" />,
            slug: row?.table_name
        }));
    };

    const fetchCatalogData = async (organization) => {
        try {
            setIsLoading(true);
            setError(null);
            
            const response = await FetchCatalogueV2();
            
            if (response?.data?.status === "success") {
                const transformedData = transformCatalogData(response.data.data);
                setModelsData(transformedData.filter(x => x.table != 'schema_info_table_for_assistant'));
            } else {
                throw new Error(response?.data?.message || 'Failed to fetch catalog data');
            }
        } catch (err) {
            setError(err.message || 'An error occurred while fetching the catalog');
            setModelsData([]);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        const organization = authUser?.organisation_name;
        const config = ORGANIZATION_CONFIGS[organization] || { defaultData: [] };

        if (config.needsFetch) {
            fetchCatalogData(organization);
        } else {
            setModelsData(config.defaultData);
            setIsLoading(false);
        }
    }, [authUser]);

    useEffect(() => {
        const filtered = modelsData.filter(
            (item) =>
                item.table.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredData(filtered);
    }, [searchTerm, modelsData]);
    
    const columns = [
        {
            title: 'Unified Master DB',
            dataIndex: 'table',
            key: 'table',
            render: (text, record) => (
                <Button type="link" onClick={() => handleModelClick(record)}>
                    {text.toLowerCase()}
                </Button>
            ),
        },
        {
            title: 'Description',
            dataIndex: 'description',
            key: 'description',
            render: (description, record) => {
                if (typeof description === 'object' && description.text && description.tableName) {
                    // Split the text by the lowercase table name to highlight it
                    const parts = description.text.split(description.tableNameLower);
                    
                    return (
                        <div>
                            <p style={{ border: "0px solid" }}>
                                {parts.map((part, index) => (
                                    <React.Fragment key={index}>
                                        {part}
                                        {index < parts.length - 1 && (
                                            <Badge count={description.tableNameLower} style={{ backgroundColor: '#8bc34a', color: '#fff', fontWeight: 'normal' }} />
                                        )}
                                    </React.Fragment>
                                ))}
                            </p>
                        </div>
                    );
                }
                
                // Fallback for old data format
                return (
                    <div>
                        <p style={{ border: "0px solid" }}>{description}</p>
                    </div>
                );
            },
        },
        {
            title: 'Type',
            dataIndex: 'type',
            key: 'type',
        },
    ];

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    if (selectedModel) {
        return <AmplitudeProductEvents model={selectedModel} onBack={() => setSelectedModel(null)} />;
    }

    return (
        <div>
            <div className='flex justify-between mb-2'>
                <div className='flex justify-center gap-4'>
                    <Input
                        placeholder="Search"
                        className='w-[65%]'
                        value={searchTerm}
                        onChange={handleSearch}
                        disabled={isLoading}
                    />
                    <Button disabled={isLoading}>Source</Button>
                    <Button disabled={isLoading}>Type</Button>
                </div>
            </div>

            {error && (
                <Alert
                    message="Error"
                    description={error}
                    type="error"
                    showIcon
                    className="mb-4"
                />
            )}

            <Table
                dataSource={filteredData}
                columns={columns}
                pagination={false}
                loading={isLoading}
                locale={{
                    emptyText: isLoading ? 'Loading...' : 'No data available'
                }}
            />
        </div>
    );
};

export default Catalog;

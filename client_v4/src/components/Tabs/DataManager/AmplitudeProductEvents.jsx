import React, { useState, useEffect, useMemo } from 'react';
import { Card, Table, Button, Tabs, Input, Tag, Alert, Space } from 'antd';
import { FetchCatalogueColumnsV2 } from '../../../services/Settings';
import { jwtDecode } from "jwt-decode";
import { useRecoilValue } from 'recoil';
import { authUserAtom } from '../../../store/atoms/AuthUserAtoms';

const ORGANIZATION_CONFIGS = {
    'talkable.com': {
        schema_name: 'talkable_master'
    },
    'zillasecurity.com': {
        schema_name: 'zillasecurity_master',
        useV2Api: true
    },
    'icustomer.ai': {
        schema_name: 'icustomer'
    }
};

const AmplitudeProductEvents = ({ model, onBack }) => {
    const [activeTab, setActiveTab] = useState('columns');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [catalogueData, setCatalogueData] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [aiUsageFilter, setAiUsageFilter] = useState(null);
  
    const authUser = useRecoilValue(authUserAtom)
    const isOrgAdmin = useMemo(() => authUser?.role === 'Admin', [authUser]);
    
    const transformColumnData = (data) => {
        return data.map(item => ({
            key: item.column_name || item.column,
            column_name: item.column_name || item.column,
            description: item.description || "No description available",
            data_type: item.data_type,
            ai_usage: item.ai_usage || 'Included'
        }) );
    };

    const fetchCatalogueData = async (organization, tableName) => {
        if (!isOrgAdmin) {
            setError('You need organization admin access to view this section. Please contact your administrator.');
            return;
        }

        setIsLoading(true);
        setError(null);

        try {
            const orgConfig = authUser.organisation_name
            
            const response = await FetchCatalogueColumnsV2({ 
                table_name: tableName,
                schema_name: orgConfig
            });

            if (response?.data?.status === "success") {
                const transformedData = transformColumnData(response.data.data);
                setCatalogueData(transformedData);
            } else {
                throw new Error(response?.data?.message || 'Failed to fetch catalog data');
            }
        } catch (error) {
            console.error("Error fetching catalogue data:", error);
            if (error?.response?.status === 401) {
                setError('You need organization admin access to view this section. Please contact your administrator.');
            } else {
                setError(error.message || 'An error occurred while fetching the catalog data');
            }
            setCatalogueData([]);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (model?.slug) {
            const organization = authUser?.organisation_name;
            fetchCatalogueData(organization, model.slug);
        }
    }, [model?.slug, authUser]);

    const filteredData = useMemo(() => {
        return catalogueData.filter(item => {
            const matchesSearch = searchTerm ? 
                (item.column_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                 item.description.toLowerCase().includes(searchTerm.toLowerCase())) :
                true;
            
            const matchesAiUsage = aiUsageFilter ? 
                item.ai_usage === aiUsageFilter :
                true;

            return matchesSearch && matchesAiUsage;
        });
    }, [catalogueData, searchTerm, aiUsageFilter]);

    const columns = [
        {
            title: 'Column',
            dataIndex: 'column_name',
            key: 'column_name',
            sorter: (a, b) => a.column_name.localeCompare(b.column_name)
        },
        {
            title: 'Description',
            dataIndex: 'description',
            key: 'description',
            render: (text) => <p>{text}</p>
        },
        {
            title: 'Type',
            dataIndex: 'data_type',
            key: 'data_type',
            render: (text) => <Tag color="grey">{text}</Tag>,
            filters: [
                ...new Set(catalogueData.map(item => item.data_type))
            ].map(type => ({ text: type, value: type })),
            onFilter: (value, record) => record.data_type === value
        },
        {
            title: 'AI Usage',
            dataIndex: 'ai_usage',
            key: 'ai_usage',
            render: (text) => (
                <Tag color={text === 'Failed' ? 'red' : 'green'}>
                    {text}
                </Tag>
            ),
            filters: [
                { text: 'Included', value: 'Included' },
                { text: 'Failed', value: 'Failed' }
            ],
            onFilter: (value, record) => record.ai_usage === value
        }
    ];

    const tabItems = [
        {
            key: 'columns',
            label: 'Columns',
            children: (
                <>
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
                        loading={isLoading}
                        dataSource={filteredData}
                        columns={columns}
                        pagination={{
                            defaultPageSize: 10,
                            showSizeChanger: true,
                            showTotal: (total) => `Total ${total} items`
                        }}
                    />
                </>
            )
        }
    ];

    return (
        <Card
            title={model?.table}
            extra={
                <Button type="primary" onClick={onBack}>
                    Back
                </Button>
            }
        >
            <p>{typeof model?.description === 'object' ? model?.description.text : model?.description}</p>
            
            {!isOrgAdmin && (
                <Alert
                    message="Organization Admin Access Required"
                    description="You need organization admin access to view the catalogue columns. Please contact your administrator if you need access."
                    type="warning"
                    showIcon
                    className="mb-4"
                />
            )}
            
            <Space direction="vertical" className="w-full">
                <div className="flex justify-start gap-3 items-center">
                    <span>Sources: </span>
                    <Tag>{model?.table}</Tag>
                </div>

                <Space className="w-full justify-start">
                    <Input 
                        placeholder="Search columns or descriptions"
                        allowClear
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ width: 300 }}
                    />
                    <Button 
                        onClick={() => setAiUsageFilter(aiUsageFilter ? null : 'Included')}
                        type={aiUsageFilter ? 'primary' : 'default'}
                    >
                        AI Usage
                    </Button>
                </Space>
            </Space>

            <Tabs
                activeKey={activeTab}
                onChange={setActiveTab}
                items={tabItems}
                className="mt-4"
            />
        </Card>
    );
};

export default AmplitudeProductEvents;

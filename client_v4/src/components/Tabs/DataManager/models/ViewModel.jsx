import React, { useEffect, useState } from 'react';
import { Card, Table, Button, Tabs, DatePicker, Avatar, Badge, Tag, Input, Select, message, Tooltip, Checkbox } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import 'dayjs/locale/en';
import { FetchModels } from '../../../../services/Settings';
import { getModelDetails, updateModelQuery, getTableColumns, previewModelWithSqlQuery, getModelColumns, checkPicklistEligibility, updateModelPicklistValues } from '../../../../services/model';
import RelationshipsTab from './RelationshipsTab';
import './ViewModel.css';
import { getDistinctFinderSqlGenerator } from '../../../../helpers/utilFunctions';

const { TextArea } = Input;

// Function to format cell content
const formatCellContent = (value) => {
    if (value === null || value === undefined) return '-';
    
    if (typeof value === 'object') {
        try {
            return JSON.stringify(value, null, 1);
        } catch (e) {
            return String(value);
        }
    }
    
    return String(value);
};

const TableCellContent = ({ content }) => {
    const formattedContent = formatCellContent(content);
    return (
        <Tooltip title={formattedContent} mouseEnterDelay={0.5}>
            <div className="table-cell-content">
                {formattedContent}
            </div>
        </Tooltip>
    );
};

const syncData = [
    {
        key: '1',
        status: 'Failed',
        model: 'Account Fit Score',
        destination: 'Salesforce',
        syncMode: 'Update',
        createdBy: 'David Slavich',
        lastRun: 'May 1, 2024 at 8:39 AM PDT',
    },
];

const SyncStatus = () => (
    <Table
        className="view-model-table"
        dataSource={syncData}
        columns={[
            {
                title: 'Status',
                dataIndex: 'status',
                key: 'status',
                width: 180,
                render: (text) => (
                    <Tag color={text === 'Failed' ? 'red' : 'green'}>
                        {text}
                    </Tag>
                )
            },
            {
                title: 'Model',
                dataIndex: 'model',
                key: 'model',
                width: 180,
                render: (text) => <TableCellContent content={text} />
            },
            {
                title: 'Destination',
                dataIndex: 'destination',
                key: 'destination',
                width: 180,
                render: (text) => <TableCellContent content={text} />
            },
            {
                title: 'Sync mode',
                dataIndex: 'syncMode',
                key: 'syncMode',
                width: 180,
                render: (text) => (
                    <Tag color="blue">{text}</Tag>
                )
            },
            {
                title: 'Created by',
                dataIndex: 'createdBy',
                key: 'createdBy',
                width: 180,
                render: (text) => (
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        <Avatar icon={<UserOutlined />} size="small" />
                        <TableCellContent content={text} />
                    </div>
                )
            },
            {
                title: 'Last run',
                dataIndex: 'lastRun',
                key: 'lastRun',
                width: 180,
                render: (text) => <TableCellContent content={text} />
            },
        ]}
        pagination={false}
        scroll={{ x: true }}
        size="small"
    />
);

const ColumnsData = ({data, model, exampleData, isLoading}) => {
    const [selectedRows, setSelectedRows] = useState([]);
    const [checkingPicklist, setCheckingPicklist] = useState({});
    const [isEditingPicklist, setIsEditingPicklist] = useState(false);
    const [hasChanges, setHasChanges] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    const handleCheckboxChange = async (record) => {
        setCheckingPicklist(prev => ({ ...prev, [record.key]: true }));
        try {
            console.log("Checking picklist eligibility for", record)
            console.log("Model", model)
            console.log({checkingPicklist: checkingPicklist})
            const {distinctElementsQuery, distinctCountQuery} = getDistinctFinderSqlGenerator(model?.query, record.key)
            console.log({distinctElementsQuery, distinctCountQuery})
            const response = await checkPicklistEligibility({sqlQuery: distinctCountQuery})
            if(response.status === 200 && response.data.data.distinct_count < 500 && response.data.data.distinct_count > 0){
                setSelectedRows(prev => {
                    const newSelection = prev.includes(record.key) 
                        ? prev.filter(key => key !== record.key)
                        : [...prev, record.key];
                    setHasChanges(true);
                    return newSelection;
                });
                message.success(`${record.label} is eligible for picklist`);
            } else {
                message.warning(`${record.label} is not eligible for picklist`);
            }
        } catch (error) {
            console.error('Error checking picklist eligibility:', error);
            message.error('Failed to check picklist eligibility');
        } finally {
            setCheckingPicklist(prev => ({ ...prev, [record.key]: false }));
            console.log({selectedRows})
        }
    };

    const handleSaveChanges = async () => {
        setIsSaving(true);
        try {
            // Make API call to save selected picklist fields
            const response = await updateModelPicklistValues({id: model?.id, picklist_values: selectedRows})
            console.log({response})
            message.success('Picklist fields saved successfully');
            setHasChanges(false);
            setIsEditingPicklist(false);
        } catch (error) {
            console.error('Error saving picklist fields:', error);
            message.error('Failed to save picklist fields');
        } finally {
            setIsSaving(false);
        }
    };

    const columns = [
        {
            title: 'Label',
            dataIndex: 'label',
            key: 'label',
            width: 180,
            render: (text) => <TableCellContent content={text} />
        },
        {
            title: 'Example',
            dataIndex: 'example',
            key: 'example',
            width: 180,
            render: (text) => <TableCellContent content={text} />
        },
        {
            title: 'Type',
            dataIndex: 'type',
            key: 'type',
            width: 180,
            render: (text) => <TableCellContent content={text} />
        },
        {
            title: 'Source',
            dataIndex: 'source',
            key: 'source',
            width: 180,
            render: (text) => <TableCellContent content={text} />
        },
    ];

    if (isEditingPicklist) {
        columns.unshift({
            title: 'Enable Picklist',
            dataIndex: 'key',
            key: 'enablePicklist',
            width: 120,
            render: (_, record) => (
                <Checkbox
                    checked={selectedRows.includes(record.key)}
                    onChange={() => handleCheckboxChange(record)}
                    loading={checkingPicklist[record.key]}
                />
            )
        });
    }

    useEffect(() => {
        if(model?.picklist_values ? model?.picklist_values.length : [].length > 0){
            setSelectedRows(model?.picklist_values)
        }
    })

    return (
        <div>
            <div style={{ marginBottom: 16, textAlign: 'right' }}>
                {!isEditingPicklist ? (
                    <Button 
                        disabled={isLoading}
                        type="primary"
                        onClick={() => setIsEditingPicklist(true)}
                    >
                        Edit Picklist
                    </Button>
                ) : (
                    <Button 
                        type="primary"
                        onClick={handleSaveChanges}
                        loading={isSaving}
                        disabled={!hasChanges || isLoading}
                    >
                        {hasChanges ? 'Save Changes' : 'No Changes'}
                    </Button>
                )}
            </div>
            <Table
                className="view-model-table"
                dataSource={data.map((item) => ({
                    key: item.name,
                    label: item.name,
                    example: exampleData[item.name],
                    type: item.format,
                    source: model?.source,
                }))}
                loading={isLoading}
                columns={columns}
                pagination={true}
                scroll={{ x: true }}
                size="small"
            />
        </div>
    );
};

const SQLEditor = ({ model, onUpdate }) => {
    const [query, setQuery] = useState(model?.query || 'SELECT\n  *\nFROM\n  PUBLIC.users');
    const [primaryKey, setPrimaryKey] = useState(model?.primary_key || '');
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [availableColumns, setAvailableColumns] = useState([]);
    const [isLoadingColumns, setIsLoadingColumns] = useState(false);

    const fetchAvailableColumns = async () => {
        setIsLoadingColumns(true);
        try {
            const response = await getModelColumns({ id: model?.id });
            if (response.data?.success && response.data?.columns) {
                setAvailableColumns(response.data.columns);
            } else {
                throw new Error(response.data?.error || 'Failed to get columns');
            }
        } catch (error) {
            console.error('Error fetching columns:', error);
            message.error('Failed to fetch columns: ' + (error.message || 'Unknown error'));
        } finally {
            setIsLoadingColumns(false);
        }
    };

    useEffect(() => {
        fetchAvailableColumns();
    }, []);

    const handleSave = async () => {
        setIsSaving(true);
        try {
            await updateModelQuery({
                id: model?.id,
                query,
                primaryKey
            });
            message.success('Model updated successfully');
            setIsEditing(false);
            if (onUpdate) onUpdate();
        } catch (error) {
            message.error('Failed to update model');
            console.error(error);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="view-model-card">
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '16px'
            }}>
                <div>
                    {isEditing ? (
                        <>
                            <Button 
                                type="primary" 
                                onClick={handleSave} 
                                loading={isSaving}
                                className="view-model-button"
                                style={{ marginRight: '8px' }}
                            >
                                Save
                            </Button>
                            <Button onClick={() => setIsEditing(false)} className="view-model-button">
                                Cancel
                            </Button>
                        </>
                    ) : (
                        <Button type="primary" onClick={() => setIsEditing(true)} className="view-model-button">
                            Edit
                        </Button>
                    )}
                </div>
            </div>

            <div style={{ marginBottom: '16px' }}>
                <div style={{ marginBottom: '8px', fontWeight: 500 }}>Primary Key</div>
                <Select
                    style={{ width: '100%' }}
                    value={primaryKey}
                    onChange={setPrimaryKey}
                    disabled={!isEditing}
                    loading={isLoadingColumns}
                    placeholder="Select primary key"
                >
                    {availableColumns.map(column => (
                        <Select.Option key={column.col_name} value={column.col_name}>
                            {column.col_name} ({column.col_type})
                        </Select.Option>
                    ))}
                </Select>
            </div>

            <div style={{ marginBottom: '16px' }}>
                <div style={{ marginBottom: '8px', fontWeight: 500 }}>SQL Query</div>
                {isEditing ? (
                    <TextArea
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        autoSize={{ minRows: 6 }}
                        style={{
                            fontFamily: 'monospace',
                            backgroundColor: '#f5f5f5',
                            padding: '16px',
                            borderRadius: '4px'
                        }}
                    />
                ) : (
                    <div style={{
                        backgroundColor: '#f5f5f5',
                        padding: '16px',
                        borderRadius: '4px',
                        fontFamily: 'monospace',
                        whiteSpace: 'pre-wrap',
                        minHeight: '200px'
                    }}>
                        {query}
                    </div>
                )}
            </div>
        </div>
    );
};

const ViewModel = ({ model, onBack }) => {
    const [activeTab, setActiveTab] = useState('query');
    const [modelData, setModelData] = useState([]);
    const [columnsData, setColumnsData] = useState([]);
    const [queryColumns, setQueryColumns] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const fetchModelsData = async () => {
        setIsLoading(true);
        try {
            const { data } = await previewModelWithSqlQuery({ query: model?.query });
            setModelData(data?.rows);
            setColumnsData(data?.fields)
            const fieldsData = data?.fields.map(x => ({
                title: x?.name.replace(/(^\w)/g, g => g[0].toUpperCase()).replace(/([-_]\w)/g, g => " " + g[1].toUpperCase()).trim(),
                dataIndex: x?.name,
                key: x?.name,
                width: 180,
                render: (text) => <TableCellContent content={text} />
            }));
            setQueryColumns(fieldsData);
        } catch (error) {
            console.error("Error fetching models data:", error);
            message.error("Failed to fetch model data");
        } finally {
            setIsLoading(false);
        }
    };
    
    useEffect(() => {
        fetchModelsData();
    }, []);

    const tabItems = [
        {
            key: 'query',
            label: 'Query',
            children: <SQLEditor model={model} onUpdate={fetchModelsData} />
        },
        {
            key: 'view',
            label: 'View',
            children: (
                <Table
                    className="view-model-table"
                    dataSource={modelData}
                    columns={queryColumns}
                    pagination={true}
                    loading={isLoading}
                    scroll={{ x: true }}
                    size="small"
                />
            ),
        },
        {
            key: 'syncs',
            label: 'Syncs',
            disabled: true,
            children: <SyncStatus />,
        },
        {
            key: 'columns',
            label: 'Columns',
            children: <ColumnsData data={columnsData} model={model} exampleData={modelData[0]} isLoading={isLoading}/>,
        },
        {
            key: 'relationships',
            label: 'Relationships',
            children: <RelationshipsTab model={model} />,
        },
    ];

    return (
        <Card
            className="view-model-card"
            title={model.model}
            extra={
                <Button type="primary" onClick={onBack} className="view-model-button">
                    Back
                </Button>
            }
        >
            <p>{model.description}</p>
            <div className="my-2 flex justify-start gap-3 items-center">
                <div className='px-2' style={{ borderRight: "2px solid #EEE" }}>
                    <span>Sources: </span>
                    <Button style={{ borderRadius: "20px" }}>
                        {model?.source || "Salesforce Demo"}
                    </Button>
                </div>
                <div className="flex items-center">
                    <div style={{ borderRight: "2px solid #EEE" }}>
                        <span>Created at: </span>
                        <DatePicker
                            defaultValue={dayjs(model?.created_at)}
                            format="MMM DD, YYYY"
                            style={{ marginRight: '10px' }}
                            disabled
                        />
                    </div>
                    <div className='px-2 flex items-center'>
                        <Avatar
                            icon={<UserOutlined className='text-[15px]' />}
                            style={{ backgroundColor: '#87d068', marginRight: '5px', width: "25px", height: "25px" }}
                        />
                        <span>{model.createdBy}</span>
                    </div>
                </div>
            </div>
            <Tabs
                activeKey={activeTab}
                onChange={(key) => setActiveTab(key)}
                items={tabItems}
            />
        </Card>
    );
};

export default ViewModel;

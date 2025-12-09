import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, Select, message, Spin } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { 
    getModelRelationships, 
    createModelRelationship, 
    deleteModelRelationship,
    getAvailableModels,
    getModelColumnsForRelationship 
} from '../../../../services/model';

const { Option } = Select;

const RelationshipsTab = ({ model }) => {
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [form] = Form.useForm();
    const [relationships, setRelationships] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isLoadingData, setIsLoadingData] = useState(false);
    const [availableModels, setAvailableModels] = useState([]);
    const [sourceColumns, setSourceColumns] = useState([]);
    const [targetColumns, setTargetColumns] = useState([]);
    const [selectedTargetModel, setSelectedTargetModel] = useState(null);

    const relationshipTypes = [
        { value: 'one_to_one', label: 'One to One' },
        { value: 'one_to_many', label: 'One to Many' },
        { value: 'many_to_one', label: 'Many to One' }
    ];

    // Fetch relationships for current model
    const fetchRelationships = async () => {
        setIsLoadingData(true);
        try {
            const response = await getModelRelationships({ model_id: model.id });
            if (response?.data?.success) {
                setRelationships(response.data.data);
            } else {
                throw new Error(response?.data?.error || 'Failed to load relationships');
            }
        } catch (error) {
            console.error('Error fetching relationships:', error);
            message.error('Failed to load relationships');
        } finally {
            setIsLoadingData(false);
        }
    };

    // Fetch available models for relationships
    const fetchAvailableModels = async () => {
        try {
            const response = await getAvailableModels(model.tenant_id);
            if (response?.data?.success) {
                // Filter out the current model
                const models = response.data.data.filter(m => m.id !== model.id);
                setAvailableModels(models);
            } else {
                throw new Error(response?.data?.error || 'Failed to load models');
            }
        } catch (error) {
            console.error('Error fetching models:', error);
            message.error('Failed to load available models');
        }
    };

    // Fetch columns for source model
    const fetchSourceColumns = async () => {
        try {
            const response = await getModelColumnsForRelationship(model.id);
            if (response?.data?.success) {
                setSourceColumns(response.data.columns);
            } else {
                throw new Error(response?.data?.error || 'Failed to load source columns');
            }
        } catch (error) {
            console.error('Error fetching source columns:', error);
            message.error('Failed to load source columns');
        }
    };

    // Fetch columns for target model
    const fetchTargetColumns = async (modelId) => {
        try {
            const response = await getModelColumnsForRelationship(modelId);
            if (response?.data?.success) {
                setTargetColumns(response.data.columns);
            } else {
                throw new Error(response?.data?.error || 'Failed to load target columns');
            }
        } catch (error) {
            console.error('Error fetching target columns:', error);
            message.error('Failed to load target columns');
        }
    };

    useEffect(() => {
        fetchRelationships();
        fetchAvailableModels();
        fetchSourceColumns();
    }, [model.id]);

    const handleTargetModelChange = (modelId) => {
        setSelectedTargetModel(modelId);
        fetchTargetColumns(modelId);
        form.setFieldsValue({ target_column: undefined }); // Reset target column selection
    };

    const handleAdd = () => {
        setIsModalVisible(true);
    };

    const handleDelete = async (record) => {
        try {
            const response = await deleteModelRelationship(record.id);
            if (response?.data?.success) {
                message.success('Relationship deleted successfully');
                fetchRelationships();
            } else {
                throw new Error(response?.data?.error || 'Failed to delete relationship');
            }
        } catch (error) {
            console.error('Error deleting relationship:', error);
            message.error('Failed to delete relationship');
        }
    };

    const handleModalOk = async () => {
        try {
            const values = await form.validateFields();
            setLoading(true);
            
            const response = await createModelRelationship({
                source_model_id: model.id,
                target_model_id: values.target_model,
                source_column: values.source_column,
                target_column: values.target_column,
                relationship_type: values.relationship_type,
                alias: values.alias,
                description: values.description
            });

            if (response?.data?.success) {
                message.success('Relationship added successfully');
                setIsModalVisible(false);
                form.resetFields();
                fetchRelationships();
            } else {
                throw new Error(response?.data?.error || 'Failed to create relationship');
            }
        } catch (error) {
            console.error('Error creating relationship:', error);
            message.error(error.message || 'Failed to create relationship');
        } finally {
            setLoading(false);
        }
    };

    const handleModalCancel = () => {
        setIsModalVisible(false);
        form.resetFields();
        setSelectedTargetModel(null);
    };

    const columns = [
        {
            title: 'Target Model',
            dataIndex: 'target_model_name',
            key: 'target_model_name',
            width: 180,
            render: (text) => (
                <div style={{ 
                    maxHeight: '48px',
                    overflowY: 'auto',
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                    fontSize: '12px',
                    padding: '2px 0',
                    lineHeight: '1.4'
                }}>
                    {text}
                </div>
            )
        },
        {
            title: 'Relationship Type',
            dataIndex: 'relationship_type',
            key: 'relationship_type',
            width: 180,
            render: (text) => (
                <div style={{ 
                    maxHeight: '48px',
                    overflowY: 'auto',
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                    fontSize: '12px',
                    padding: '2px 0',
                    lineHeight: '1.4'
                }}>
                    {text.replace(/_/g, ' ').split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                </div>
            )
        },
        {
            title: 'Source Column',
            dataIndex: 'source_column',
            key: 'source_column',
            width: 180,
            render: (text) => (
                <div style={{ 
                    maxHeight: '48px',
                    overflowY: 'auto',
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                    fontSize: '12px',
                    padding: '2px 0',
                    lineHeight: '1.4'
                }}>
                    {text}
                </div>
            )
        },
        {
            title: 'Target Column',
            dataIndex: 'target_column',
            key: 'target_column',
            width: 180,
            render: (text) => (
                <div style={{ 
                    maxHeight: '48px',
                    overflowY: 'auto',
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                    fontSize: '12px',
                    padding: '2px 0',
                    lineHeight: '1.4'
                }}>
                    {text}
                </div>
            )
        },
        {
            title: 'Join Alias',
            dataIndex: 'alias',
            key: 'alias',
            width: 180,
            render: (text) => (
                <div style={{ 
                    maxHeight: '48px',
                    overflowY: 'auto',
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                    fontSize: '12px',
                    padding: '2px 0',
                    lineHeight: '1.4'
                }}>
                    {text}
                </div>
            )
        },
        {
            title: 'Description',
            dataIndex: 'description',
            key: 'description',
            width: 180,
            render: (text) => (
                <div style={{ 
                    maxHeight: '48px',
                    overflowY: 'auto',
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                    fontSize: '12px',
                    padding: '2px 0',
                    lineHeight: '1.4'
                }}>
                    {text || '-'}
                </div>
            )
        },
        {
            title: 'Actions',
            key: 'actions',
            width: 120,
            render: (_, record) => (
                <Button 
                    type="link" 
                    danger 
                    icon={<DeleteOutlined />}
                    onClick={() => handleDelete(record)}
                >
                    Delete
                </Button>
            )
        }
    ];

    return (
        <div style={{ 
            backgroundColor: '#fff',
            borderRadius: '4px',
            padding: '16px',
            boxShadow: '0 1px 2px rgba(0, 0, 0, 0.03)'
        }}>
            <div style={{ marginBottom: '16px' }}>
                <Button 
                    type="primary" 
                    icon={<PlusOutlined />} 
                    onClick={handleAdd}
                >
                    Add Relationship
                </Button>
            </div>

            <Spin spinning={isLoadingData}>
                <Table
                    dataSource={relationships}
                    columns={columns}
                    pagination={true}
                    scroll={{ x: true }}
                    size="small"
                    rowKey="id"
                />
            </Spin>

            <Modal
                title="Add Relationship"
                open={isModalVisible}
                onOk={handleModalOk}
                onCancel={handleModalCancel}
                confirmLoading={loading}
                width={600}
            >
                <Form
                    form={form}
                    layout="vertical"
                >
                    <Form.Item
                        name="target_model"
                        label="Target Model"
                        rules={[{ required: true, message: 'Please select target model' }]}
                    >
                        <Select 
                            placeholder="Select target model"
                            onChange={handleTargetModelChange}
                            showSearch
                            optionFilterProp="children"
                        >
                            {availableModels.map(model => (
                                <Option key={model.id} value={model.id}>
                                    {model.model}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>

                    <Form.Item
                        name="relationship_type"
                        label="Relationship Type"
                        rules={[{ required: true, message: 'Please select relationship type' }]}
                    >
                        <Select placeholder="Select relationship type">
                            {relationshipTypes.map(type => (
                                <Option key={type.value} value={type.value}>
                                    {type.label}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>

                    <Form.Item
                        name="source_column"
                        label="Source Column"
                        rules={[{ required: true, message: 'Please select source column' }]}
                    >
                        <Select 
                            placeholder="Select source column"
                            showSearch
                            optionFilterProp="children"
                        >
                            {sourceColumns.map(column => (
                                <Option key={column.col_name} value={column.col_name}>
                                    {column.col_name} ({column.col_type})
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>

                    <Form.Item
                        name="target_column"
                        label="Target Column"
                        rules={[{ required: true, message: 'Please select target column' }]}
                    >
                        <Select 
                            placeholder="Select target column"
                            disabled={!selectedTargetModel}
                            showSearch
                            optionFilterProp="children"
                        >
                            {targetColumns.map(column => (
                                <Option key={column.col_name} value={column.col_name}>
                                    {column.col_name} ({column.col_type})
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>

                    <Form.Item
                        name="alias"
                        label="Join Alias"
                        rules={[
                            { required: true, message: 'Please enter join alias' },
                            { pattern: /^[a-zA-Z][a-zA-Z0-9_]*$/, message: 'Alias must start with a letter and contain only letters, numbers, and underscores' }
                        ]}
                        tooltip="This alias will be used in SQL joins. Example: 'opp' for Opportunities, 'cont' for Contacts"
                    >
                        <Input placeholder="Enter join alias (e.g., opp, cont)" />
                    </Form.Item>

                    <Form.Item
                        name="description"
                        label="Description"
                    >
                        <Input.TextArea 
                            placeholder="Enter relationship description"
                            rows={3}
                        />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default RelationshipsTab;

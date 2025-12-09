import React, { useState } from 'react';
import { Select, Form, Card, Button, message, Table, Spin } from 'antd';
import { cleanAndNormalizeData, peopleCleanAndNormalizeData } from '../../services/InsightsServices';

const CleanNormaliseOption = ({ data, handleCloseModal, query_id, fetchData }) => {
    const [selectedEntity, setSelectedEntity] = useState(null);
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const [results, setResults] = useState(null);

    const entities = [
        { value: 'account', label: 'Account', fields: ['Account Name', 'Website'] },
        { value: 'people', label: 'People', fields: ['First Name', 'Last Name', 'Email'] }
    ];

    const getEntityDescription = (entityValue) => {
        if (entityValue === 'people') {
            return (
                <div className="mb-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                        <div className="font-medium mb-2">Field Cleaning:</div>
                        <div className="text-sm">
                            The following cleaning operations will be performed:
                            <ul className="list-disc ml-4 mt-1">
                                <li>First Name & Last Name:
                                    <ul className="list-disc ml-4 mt-1">
                                        <li>Whitespace trimming</li>
                                        <li>Special character removal</li>
                                        <li>Capitalizing first letter</li>
                                    </ul>
                                </li>
                                <li>Email:
                                    <ul className="list-disc ml-4 mt-1">
                                        <li>Whitespace trimming</li>
                                        <li>Special character removal</li>
                                    </ul>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            );
        }
        return null;
    };

    const tableFields = data && data.length > 0 ? Object.keys(data[0]) : [];

    const findBestMatch = (targetField, availableFields) => {
        // Convert to lowercase for better matching
        targetField = targetField.toLowerCase().replace(/\s+/g, '_');
        const fieldMap = {
            'account_name': ['account', 'account_name', 'accountname', 'company', 'company_name', 'organization'],
            'website': ['website', 'web', 'url', 'domain', 'website_url', 'web_url'],
            'first_name': ['first_name', 'firstname', 'fname', 'first'],
            'last_name': ['last_name', 'lastname', 'lname', 'last'],
            'email': ['email', 'email_address', 'emailaddress', 'mail']
        };

        // Find matching field
        for (const field of availableFields) {
            const normalizedField = field.toLowerCase();
            // Check if the field exactly matches any of the variations
            for (const [key, variations] of Object.entries(fieldMap)) {
                if (variations.includes(normalizedField) && key.includes(targetField.toLowerCase())) {
                    return field;
                }
            }
        }
        return null;
    };

    const handleEntityChange = (value) => {
        setSelectedEntity(value);
        setResults(null);

        if (!data || data.length === 0) return;

        const tableFields = Object.keys(data[0]);
        const mappings = {};

        if (value === 'account') {
            const accountNameMatch = findBestMatch('account_name', tableFields);
            const websiteMatch = findBestMatch('website', tableFields);

            if (accountNameMatch) mappings['Account Name'] = accountNameMatch;
            if (websiteMatch) mappings['Website'] = websiteMatch;
        } else if (value === 'people') {
            const firstNameMatch = findBestMatch('first_name', tableFields);
            const lastNameMatch = findBestMatch('last_name', tableFields);
            const emailMatch = findBestMatch('email', tableFields);

            if (firstNameMatch) mappings['First Name'] = firstNameMatch;
            if (lastNameMatch) mappings['Last Name'] = lastNameMatch;
            if (emailMatch) mappings['Email'] = emailMatch;
        }

        form.setFieldsValue({ mappings });
    };

    const getColumns = () => {
        if (selectedEntity === 'people') {
            const columns = [
                {
                    title: 'Original First Name',
                    dataIndex: 'input_first_name',
                    key: 'input_first_name',
                },
                {
                    title: 'Cleaned First Name',
                    dataIndex: 'output_first_name',
                    key: 'output_first_name',
                },
                {
                    title: 'Original Last Name',
                    dataIndex: 'input_last_name',
                    key: 'input_last_name',
                },
                {
                    title: 'Cleaned Last Name',
                    dataIndex: 'output_last_name',
                    key: 'output_last_name',
                }
            ];

            // Add email columns if Email field is mapped
            if (form.getFieldValue(['mappings', 'Email'])) {
                columns.push(
                    {
                        title: 'Original Email',
                        dataIndex: 'input_email',
                        key: 'input_email',
                    },
                    {
                        title: 'Normalized Email',
                        dataIndex: 'output_email',
                        key: 'output_email',
                    }
                );
            }

            return columns;
        }

        // Default account columns
        const columns = [
            {
                title: 'Original Account Name',
                dataIndex: 'input_account_name',
                key: 'input_account_name',
            },
            {
                title: 'Normalized Account Name',
                dataIndex: 'output_account_name',
                key: 'output_account_name',
            },
            {
                title: 'Account Status',
                dataIndex: 'output_account_name_standardiser_status',
                key: 'account_status',
            },
            {
                title: 'Account Comments',
                dataIndex: 'output_account_name_standardiser_comments',
                key: 'account_comments',
            }
        ];

        // Add website columns if Website field is mapped
        if (form.getFieldValue(['mappings', 'Website'])) {
            columns.push(
                {
                    title: 'Original Website',
                    dataIndex: 'input_website_name',
                    key: 'input_website_name',
                },
                {
                    title: 'Normalized Website',
                    dataIndex: 'output_website_name',
                    key: 'output_website_name',
                },
                {
                    title: 'Website Status',
                    dataIndex: 'output_website_validator_status',
                    key: 'website_status',
                },
                {
                    title: 'Website Comments',
                    dataIndex: 'output_website_validator_comments',
                    key: 'website_comments',
                }
            );
        }

        return columns;
    };

    const onFinish = async (values) => {
        try {
            setLoading(true);
            const payload = {
                data,
                mappings: values.mappings,
                entity: values.entity,
                query_id
            };

            const response = values.entity === 'people' 
                ? await peopleCleanAndNormalizeData(payload)
                : await cleanAndNormalizeData(payload);
            
            if (response.data.status === 'success') {
                setResults(response.data.data);
                message.success('Data cleaned and normalized successfully');
            } else {
                message.error('Failed to clean and normalize data');
            }
        } catch (error) {
            console.error('Error in clean and normalize:', error);
            message.error(error.response?.data?.message || 'Error processing request');
        } finally {
            setLoading(false);
        }
    };

    const handleCloseOrCancel = async(type) => {
        if(type === 'Close' && fetchData){
            await fetchData();
        }
        handleCloseModal()
    }

    return (
        <Spin spinning={loading}>
            <div className="p-4">
                <div className="flex text-[16px] mb-5" style={{fontWeight: 600}}>
                    Clean and Normalize
                </div>
                <Form form={form} onFinish={onFinish} layout="vertical">
                    <Form.Item
                        name="entity"
                        label="Select Entity"
                        rules={[{ required: true, message: 'Please select an entity' }]}
                    >
                        <Select
                            placeholder="Select an entity"
                            onChange={handleEntityChange}
                            options={entities.map(entity => ({
                                ...entity,
                                label: entity.disabled ? `${entity.label} (Coming Soon)` : entity.label
                            }))}
                        />
                    </Form.Item>

                    {selectedEntity && (
                        <>
                            {getEntityDescription(selectedEntity)}
                            <Card title="Map the Fields to clean and normalize" className="mt-4">
                            {entities.find(e => e.value === selectedEntity)?.fields.map(field => (
                                <Form.Item
                                    key={field}
                                    name={['mappings', field]}
                                    label={field}
                                    rules={[{ required: true, message: `Please map ${field}` }]}
                                >
                                    <Select
                                        placeholder={`Select field for ${field}`}
                                        options={tableFields.map(f => ({ label: f, value: f }))}
                                    />
                                </Form.Item>
                            ))}
                            </Card>
                        </>
                    )}

                    {results && (
                        <Card title="Normalization Results" className="mt-4">
                            <Table 
                                dataSource={results} 
                                columns={getColumns()}
                                rowKey="index_num"
                                pagination={{ pageSize: 5 }}
                                scroll={{ x: 'max-content' }}
                            />
                        </Card>
                    )}

                    <div className="flex justify-end mt-4">
                        <Button onClick={() => handleCloseOrCancel(results ? 'Close' : 'Cancel')} className="mr-2">
                            {results ? 'Close' : 'Cancel'}
                        </Button>
                        {!results && (
                            <Button type="primary" htmlType="submit" loading={loading}>
                                Apply Mapping
                            </Button>
                        )}
                    </div>
                </Form>
            </div>
        </Spin>
    );
};

export default CleanNormaliseOption;

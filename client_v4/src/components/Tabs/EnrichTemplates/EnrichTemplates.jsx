import React from 'react';
import { useState, useEffect } from 'react';
import { Table, Button, Typography, Form, Select, Input, Switch, DatePicker, Space, Modal, Checkbox, message, Tag } from 'antd';
import { EditOutlined, DeleteOutlined, InfoCircleFilled, EyeOutlined, CheckCircleOutlined, SyncOutlined, CloseCircleOutlined, UserOutlined, BankOutlined } from '@ant-design/icons';
import './EnrichTemplate.css'
import TreeNode from './TreeNode';
import EnrichModal from './EnrichModal';
import SelectoGraph from './SelectoGraph';
import { useRecoilState, useRecoilValue, useSetRecoilState } from 'recoil';
import { activeEnrichTemplateAtom, entityAtom, isEnrichTemplateCreateModalVisible, isEnrichTemplateDemoModalVisible, openFieldAtom, refreshEnrichTemplateData, selectedoGraphAtom, templateNameAtom } from '../../../store';
import AgentCustomBtn from '../../AgentCustomBtn/AgentCustomBtn';
import EnrichTemplateName from './EnrichTemplateName';
import { jwtDecode } from 'jwt-decode';
import { getTenantId } from '../../../helpers/utilFunctions';
import { getEnrichTemplateData, GetOgraphFields, SaveOgraphFields, editEnrichTemplateData } from '../../../services/Settings';
import { deleteTemplate } from '../../../services/enrichTemplateService';
import { authUserAtom, loginToken } from '../../../store/atoms/AuthUserAtoms';
import EnrichNavbar from './EnrichNavbar';
const { Option } = Select;
const { Title } = Typography;

const EnrichTemplates = () => {
    const [isVisible, setIsVisible] = useRecoilState(isEnrichTemplateCreateModalVisible);
    const [isDemoVisible, setIsDemoVisible] = useRecoilState(isEnrichTemplateDemoModalVisible);
    const [isTreeVisible, setIsTreeVisible] = useState(false);
    const [selectedOgraphNodes, setSelectedOgraphNodes] = useState(null)
    const [checkedOgraphNodes, setCheckedOgraphNodes] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const authUser = useRecoilValue(authUserAtom)
    const jwtToken = useRecoilValue(loginToken)
    
    const [dataSource, setDataSource] = useState([]);
    const [mappingFields, setMappingFields] = useState([]);
    const [currentTemplate, setCurrentTemplate] = useState(null);
    const [isViewModalVisible, setIsViewModalVisible] = useState(false);
    const [entity, setEntity] = useRecoilState(entityAtom);
    const [selectedoGraph, setSelectedoGraph] = useRecoilState(selectedoGraphAtom);
    const [openField, setOpenField] = useRecoilState(openFieldAtom);
    const [editStep, setEditStep] = useState(1); // 1: Select Entity, 2: Select Fields, 3: Map Fields

    // Function to handle removing a field
    const handleRemoveField = (fieldName) => {
        setSelectedoGraph(selectedoGraph.filter(item => item.name !== fieldName));
    };

    // Function to save the updated template
    const handleSaveTemplate = async () => {
        if (!currentTemplate) {
            message.error('No template selected');
            return;
        }

        const payload = {
            id: currentTemplate.id,
            name: currentTemplate.name,
            owner: currentTemplate.owner,
            tenant_id: getTenantId(jwtToken),
            mapped_fields: selectedoGraph
        };

        try {
            const response = await editEnrichTemplateData(payload);
            console.log("Edit template response:", response);
            
            if (response?.data?.status === "success") {
                message.success("Template updated successfully");
                setIsDemoVisible(false);
                setCurrentTemplate(null);
                fetchEnrichTemplateData(); // Refresh the table data
            } else {
                message.error(response?.data?.message || "Failed to update template");
            }
        } catch (error) {
            console.error("Error updating template:", error);
            message.error("An error occurred while updating the template");
        }
    };

    const handleDelete = async (e, record) => {
        e.preventDefault()
        console.log({recordID: record?.id})
        const payload = {recordID: record?.id}
        try {
            const response = await deleteTemplate(payload)
            console.log(response?.data)
            fetchEnrichTemplateData()
            message.success("Template Deleted Successfully!!")
        } catch (e) {
            console.log(e)
        }
    }
    
    // View modal columns - only showing Field Name, Salesforce Field, and Example
    const viewModalColumns = [
        {
            title: 'Field Name',
            dataIndex: 'name',
            key: 'name',
            render: (text) => <div>{text}</div>,
        },
        {
            title: 'Salesforce Field',
            dataIndex: 'sf_mapping',
            key: 'sf_mapping',
            render: (text) => <div>{text}</div>,
        },
        {
            title: 'Example',
            dataIndex: 'example',
            key: 'example',
            render: (text) => <div>{text ? `e.g. ${text}` : ''}</div>,
        },
    ];

    const columns = [
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: 'Created By',
            dataIndex: 'owner',
            key: 'owner',
        },
        {
            title: 'Created At',
            dataIndex: 'created_at',
            key: 'dateCreated',
            render: (date) => {
                const dateObj = new Date(date)
                return dateObj.toLocaleDateString();
            }
        },
        {
            title: 'Destination',
            dataIndex: 'integration',
            key: 'integration',
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status) => {
                // Default to 'Active' if status is not provided
                const statusValue = status || 'Ready';
                
                let color = 'green';
                let icon = <CheckCircleOutlined />;
                
                return (
                    <Tag color={color} icon={icon}>
                        {statusValue}
                    </Tag>
                );
            }
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (text, record) => (
                <Space size="middle">
                    <Button 
                        icon={<EyeOutlined />} 
                        onClick={async () => {
                            const tenant_id = getTenantId(jwtToken);
                            try {
                                const response = await getEnrichTemplateData({ tenant_id });
                                console.log("Template data response:", response);
                                
                                if (response?.data?.status === "success") {
                                    const templateData = response.data.data.find(t => t.id === record.id);
                                    if (templateData?.mapped_fields) {
                                        setCurrentTemplate(templateData);
                                        setIsViewModalVisible(true);
                                    } else {
                                        message.error("No mapping fields found for this template");
                                    }
                                } else {
                                    message.error("Failed to fetch template details");
                                }
                            } catch (error) {
                                console.error("Error fetching template details:", error);
                                message.error("An error occurred while fetching template details");
                            }
                        }}
                    />
                    <Button icon={<EditOutlined />} 
                    onClick={async () => {
                        const tenant_id = getTenantId(jwtToken);
                        try {
                            const response = await getEnrichTemplateData({ tenant_id });
                            console.log("Template data response:", response);
                            
                            if (response?.data?.status === "success") {
                                const templateData = response.data.data.find(t => t.id === record.id);
                                if (templateData?.mapped_fields) {
                                    setCurrentTemplate(templateData);
                                    // Determine entity type based on the fields
                                    // This is a simplification - you might need a more robust way to determine entity type
                                    const firstField = templateData.mapped_fields[0]?.name || '';
                                    if (firstField.startsWith('account_') || firstField.includes('company')) {
                                        setEntity('Account');
                                    } else {
                                        setEntity('Contact');
                                    }
                                    setSelectedoGraph(templateData.mapped_fields);
                                    setEditStep(1); // Go directly to field selection step
                                    setIsDemoVisible(true);
                                } else {
                                    message.error("No mapping fields found for this template");
                                }
                            } else {
                                message.error("Failed to fetch template details");
                            }
                        } catch (error) {
                            console.error("Error fetching template details:", error);
                            message.error("An error occurred while fetching template details");
                        }
                    }}
                    disabled={false}
                    />
                    <Button
                        icon={<DeleteOutlined />}
                        onClick={(e) => handleDelete(e, record)}
                    />
                </Space>
            ),
        },
    ];

    const [activeEnrichTemplate, setActiveEnrichTemplate] = useRecoilState(activeEnrichTemplateAtom)
    const [refreshEnrichTempData, setRefreshEnrichTempData] = useRecoilState(refreshEnrichTemplateData)

    const handleCancel = () => {
        setIsVisible(false);
        setIsDemoVisible(false);
        setCurrentTemplate(null);
        setSelectedoGraph([]);
        // Don't reset entity to null immediately to avoid errors in SelectoGraph
        // We'll reset it after a short delay
        setTimeout(() => {
            setEntity(null);
        }, 100);
    };

    const handleCancelTree = () => {
        setIsTreeVisible(false);
    };

    const handleSave = () => {
        if (!templateName) {
            setTemplateName(true)
        } else {
            setDataSource(prevDataSource => (
                [
                    {
                        key: prevDataSource?.length + 1,
                        integration: templateName?.integration ? templateName?.integration : activeEnrichTemplate > 1 ? "Salesforce" : '',
                        name: templateName?.name,
                        owner: authUser?.username.split("|")[0] || "David",
                        dateCreated: String(new Date().getMonth() + 1).padStart(2, '0') + '/' + String(new Date().getDate()).padStart(2, '0') + '/' + new Date().getFullYear()
                    },
                    ...prevDataSource
                ]
            ))
            message.success('Template Saved Successfully!');
            setIsVisible(false);
            setIsDemoVisible(false)
            setCurrentTemplate(null);
        }
    };

    const onOGraphFieldSelectionChange = (data) => {
        console.log("Selected ograph nodes:", data);
        setSelectedOgraphNodes(data)
    }

    const saveOgraphFields = async () => {
        if(selectedOgraphNodes == null){
            message.warning("No nodes selected");
            return;
        }
        const payload = {
            tenant_id: getTenantId(jwtToken),
            selected_ograph: selectedOgraphNodes
        }

        try {
            const response = await SaveOgraphFields(payload)
            console.log("Save ograph fields response:", response)
            if(response?.data?.status === 'success'){
                message.success(response?.data?.message)
                setCheckedOgraphNodes(selectedOgraphNodes);
            } else {
                message.error(response?.data?.message || "Failed to save ograph fields")
            }
        } catch (error) {
            console.error("Error saving ograph fields:", error);
            message.error("An error occurred while saving ograph fields");
        }
        handleCancelTree()
    }

    useEffect(() => {
        const getOgraphCheckedNodes = async () => {
            const tenant_id = getTenantId(jwtToken)
            try {
                const response = await GetOgraphFields({tenant_id})
                console.log("Get ograph fields response:", response)
                if(response.data.status === "success"){
                    setCheckedOgraphNodes(response?.data?.data || [])
                } else {
                    message.error("Failed to fetch ograph fields")
                }
            } catch (error) {
                console.error("Error fetching ograph fields:", error);
                message.error("An error occurred while fetching ograph fields");
            }
        } 
        if (isTreeVisible) {
            getOgraphCheckedNodes()
        }
    }, [isTreeVisible])

    const fetchEnrichTemplateData = async () => {
        const tenant_id = getTenantId(jwtToken)
        try{
            setIsLoading(true)
            const response = await getEnrichTemplateData({tenant_id})
            console.log(response.data.data)
            if(response.data.status = "success"){
                setDataSource(response?.data?.data)
                // message.success(response.data.message)
            } else {
                message.error(response.data.message)
            }
        } catch (e) {
            console.error(e)
        } finally {
            setIsLoading(false)
        }
    }
    useEffect(() => {
        fetchEnrichTemplateData()
    }, [refreshEnrichTempData])

    const handleNext = () => {
        setEditStep(prev => Math.min(prev + 1, 2));
    };

    const handlePrevious = () => {
        setEditStep(prev => Math.max(prev - 1, 1));
    };

    // Render the appropriate step content
    const renderEditStepContent = () => {
        switch (editStep) {
            case 1: // Select Fields
                return <SelectoGraph templateId={currentTemplate?.id} />;
            case 2: // Map Fields
                return (
                    <div className="p-4">
                        <Title level={4}>Review Selected Fields</Title>
                        <Table 
                            dataSource={selectedoGraph.map(field => ({
                                ...field,
                                key: field.name
                            }))} 
                            columns={viewModalColumns} 
                            pagination={false}
                        />
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <>
            {isVisible && (
                <Modal
                    title=""
                    open={isVisible}
                    onOk={handleSave}
                    onCancel={handleCancel}
                    width={""}
                    centered
                    header={[]}
                    footer={<></>}
                >
                    {<EnrichModal handleCancel={handleCancel} />}
                </Modal>
            )}
            
            {/* Edit Template Modal */}
            <Modal
                title={currentTemplate ? `Edit Template: ${currentTemplate.name}` : 'Enrich Template'}
                open={isDemoVisible}
                onCancel={handleCancel}
                width={"90%"}
                style={{ top: 20 }}
                footer={[
                    <div key="footer" className="flex justify-between w-full">
                        <Button key="cancel" onClick={handleCancel}>
                            Cancel
                        </Button>
                        <div>
                            {editStep > 1 && (
                                <Button key="previous" style={{ marginRight: 8 }} onClick={handlePrevious}>
                                    Previous
                                </Button>
                            )}
                            {editStep < 2 ? (
                                <Button key="next" type="primary" onClick={handleNext}>
                                    Next
                                </Button>
                            ) : (
                                <Button key="save" type="primary" onClick={handleSaveTemplate}>
                                    Save
                                </Button>
                            )}
                        </div>
                    </div>
                ]}
            >
                <div className="mb-6">
                    <div className="flex justify-center mb-8">
                        <div className="flex items-center">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${editStep >= 1 ? 'bg-blue-500 text-white' : 'bg-gray-300'}`}>1</div>
                            <div className="text-sm mx-2">Select Entity</div>
                            <div className="w-16 h-1 bg-gray-300"></div>
                        </div>
                        <div className="flex items-center">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${editStep >= 2 ? 'bg-blue-500 text-white' : 'bg-gray-300'}`}>2</div>
                            <div className="text-sm mx-2">Select oGraph Enrichment Fields</div>
                            <div className="w-16 h-1 bg-gray-300"></div>
                        </div>
                        <div className="flex items-center">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${editStep >= 3 ? 'bg-blue-500 text-white' : 'bg-gray-300'}`}>3</div>
                            <div className="text-sm mx-2">Map Fields to Destination</div>
                        </div>
                    </div>
                    {renderEditStepContent()}
                </div>
            </Modal>

            {/* View Modal - only shows Field Name, Salesforce Field, and Example */}
            <Modal
                title={currentTemplate ? `View Template: ${currentTemplate.name}` : 'View Template'}
                open={isViewModalVisible}
                onCancel={() => setIsViewModalVisible(false)}
                footer={[
                    <Button key="close" type="primary" onClick={() => setIsViewModalVisible(false)}>
                        Close
                    </Button>
                ]}
                width={"fit-content"}
                bodyStyle={{ maxHeight: '70vh', overflow: 'auto' }}
            >
                <div className="modal-content-scrollable" style={{ maxHeight: '65vh', overflow: 'auto' }}>
                    <Table 
                        dataSource={currentTemplate?.mapped_fields.map(field => ({
                            ...field,
                            key: field.name
                        }))} 
                        columns={viewModalColumns} 
                        pagination={false}
                        scroll={{ y: '60vh' }}
                    />
                </div>
            </Modal>

            <Modal
                title="Explore oGraph"
                visible={isTreeVisible}
                onCancel={handleCancelTree}
                onOk={saveOgraphFields}
                width={"65%"}
                height={"80%"}
            >
                <TreeNode onSelectionChange={onOGraphFieldSelectionChange} checkedNodes={checkedOgraphNodes}/>
            </Modal>
            <div style={{ margin: '24px' }}>
                <div className='flex justify-between'>
                    <Title level={5}>
                        Enrich templates help you define the fields, frequency, and options for any enrichment you execute in the platform.
                    </Title>
                    <Space className='flex flex-col' style={{ marginBottom: '20px' }}>
                        <Button type="primary" onClick={setIsVisible} icon={<InfoCircleFilled />}>+ Enrich Template</Button>
                        {/* <Button type="primary" onClick={setIsTreeVisible} icon={<InfoCircleFilled />}>+ Explore oGraph</Button> */}
                    </Space>
                </div>
                <Table
                    className='custom-table h-[60vh] overflow-scroll'
                    dataSource={dataSource}
                    columns={columns}
                    pagination={false}
                    loading={isLoading}
                />
            </div>
        </>
    );
};

export default EnrichTemplates;

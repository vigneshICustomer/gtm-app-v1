import React, { useEffect, useState, useCallback } from 'react';
import { Card, Table, Button, Tabs, DatePicker, Avatar, Badge, Tag, Input, Select, message, Tooltip, Alert, Typography } from 'antd';
import { UserOutlined, ArrowLeftOutlined, WarningOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import EditDefine from './EditDefine';
import ViewAudienceReport from './ViewAudienceReport';
import { updateAudienceMetaData } from '../../services/audience';
import debounce from 'lodash.debounce';
import 'dayjs/locale/en';
import { useRecoilValue } from 'recoil';
import { authUserAtom } from '../../store/atoms/AuthUserAtoms';
import NewAudienceTable from '../SegmentComponents/NewAudienceTable';
import NewAudienceTableView from '../SegmentComponents/NewAudienceTableView';

const ViewAudience = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { id } = useParams();
    const [activeTab, setActiveTab] = useState(location.state?.selectedTab || 'filter');
    const [audienceData, setAudienceData] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [filterData, setFilterData] = useState({
        name: ''
    });
    const [isNameEditing, setIsNameEditing] = useState(false);
    console.log("Location: ", location)
    const authUser = useRecoilValue(authUserAtom)

    const {Text} = Typography

    useEffect(() => {
        if (location.state?.audienceData) {
            const audienceWithMetadata = {
                ...location.state.audienceData,
                filterData: {
                    inclusion: location.state.audienceData.filterData?.inclusion || {
                        industry_categories: [],
                        subindustries: [],
                        countries: [],
                        job_type: [],
                        employee_range: [],
                        revenue_range: [],
                        technologies: [],
                        signals: []
                    }
                }
            };

            setAudienceData(audienceWithMetadata);
            console.log({audienceData})
            setFilterData({
                name: location.state.audienceData.name
            });
            setIsEditing(location.state.isEditing || false);
        }
    }, [location.state]);

    // Debounced function to set isNameEditing to false
    const debouncedResetNameEditing = useCallback(
        debounce(() => {
            setIsNameEditing(false);
        }, 500),
        []
    );

    const handleFilterChange = (field, value) => {
        setFilterData(prev => ({
            ...prev,
            [field]: value
        }));
        if (field === 'name') {
            setIsNameEditing(true);
            debouncedResetNameEditing();
        }
    };

    // Cleanup debounce on unmount
    useEffect(() => {
        return () => {
            debouncedResetNameEditing.cancel();
        };
    }, [debouncedResetNameEditing]);

    const handleSave = async (defineData) => {
        if (!audienceData?.key) {
            message.error('Invalid audience data');
            return;
        }

        try {
            setIsSaving(true);
            const payload = {
                audience_id: audienceData.key,
                filter_data: {
                    inclusion: defineData
                },
                audience_name: filterData.name
            };

            const response = await updateAudienceMetaData(payload);
            
            if (response?.data?.status === 'success') {
                const updatedAudience = {
                    ...audienceData,
                    name: filterData.name,
                    filterData: {
                        inclusion: defineData
                    }
                };
                setAudienceData(updatedAudience);
                setIsEditing(false);
                setIsNameEditing(false);
                message.success(response.data.message || 'Audience updated successfully');
            } else {
                throw new Error(response?.data?.message || 'Failed to update audience');
            }
        } catch (error) {
            console.error('Error saving audience:', error);
            message.error('Failed to update audience: ' + (error.message || 'Unknown error'));
            
            if (location.state?.audienceData) {
                setAudienceData({
                    ...location.state.audienceData,
                    filterData: {
                        inclusion: location.state.audienceData.filterData?.inclusion || {
                            industry_categories: [],
                            subindustries: [],
                            countries: [],
                            job_type: [],
                            employee_range: [],
                            revenue_range: [],
                            technologies: [],
                            signals: []
                        }
                    }
                });
                setFilterData({
                    name: location.state.audienceData.name
                });
            }
        } finally {
            setIsSaving(false);
        }
    };

    const handleCancel = () => {
        setIsEditing(false);
        setIsNameEditing(false);
        if (location.state?.audienceData) {
            setFilterData({
                name: location.state.audienceData.name
            });
            setAudienceData({
                ...location.state.audienceData,
                filterData: {
                    inclusion: location.state.audienceData.filterData?.inclusion || {
                        industry_categories: [],
                        subindustries: [],
                        countries: [],
                        job_type: [],
                        employee_range: [],
                        revenue_range: [],
                        technologies: [],
                        signals: []
                    }
                }
            });
        }
    };

    const FilterTab = () => (
        <div className="filter-tab-content">
            {
                authUser?.role !== 'Admin'
                ?
                <Alert
                    message="Access Restricted"
                    description={
                        <Text>
                        You cannot edit the Audience Settings because you are not an Admin. Please contact your administrator for
                        assistance.
                        </Text>
                    }
                    type="warning"
                    showIcon
                    icon={<WarningOutlined />}
                />
                :
                <EditDefine 
                audienceData={audienceData} 
                isEditing={isEditing}
                isNameEditing={isNameEditing}
                onSave={handleSave}
            />
            // {isEditing && (
            //     <div style={{ marginTop: '20px', textAlign: 'right' }}>
            //         <Button onClick={handleCancel} disabled={isSaving}>
            //             Cancel
            //         </Button>
            //     </div>
            // )}
                }
        </div>
    );

    const ViewTab = () => (
        <div className="view-tab-content">
            <ViewAudienceReport />
        </div>
    );


    const tabItems = [
        {
            key: 'filter',
            label: 'Edit',
            children: <FilterTab />

        },
        {
            key: 'view',
            label: 'View',
            children: <ViewTab />
        },
        {
            key: 'data',
            label: 'Data',
            children: <NewAudienceTableView table_id={id}/>
        },

    ];

    const onBack = () => {
        navigate("/audiences");
    };

    if (!audienceData) {
        return <div>Loading...</div>;
    }

    return (
        <Card
            className="view-model-card"
            title={
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <Button 
                        icon={<ArrowLeftOutlined />} 
                        type="link" 
                        onClick={onBack}
                        style={{ marginRight: '10px' }}
                    />
                    <span>{activeTab === 'view' ? 'View' : activeTab === 'data' ? 'Data' : 'Edit'} - {audienceData.name}</span>
                </div>
            }
            extra={
                !isEditing && activeTab === 'filter' && (
                    <Button type="primary" onClick={() => setIsEditing(true)}>
                        Edit
                    </Button>
                )
            }
        >
            <div className="my-2 flex justify-start gap-3 items-center">
                <div className='px-2' style={{ borderRight: "2px solid #EEE" }}>
                    <span>Labels: </span>
                    <Button style={{ borderRadius: "20px" }}>
                        {audienceData.labels}
                    </Button>
                </div>
                <div className="flex items-center">
                    <div style={{ borderRight: "2px solid #EEE" }}>
                        <span>Created at: </span>
                        <DatePicker
                            defaultValue={dayjs(audienceData.createdAt)}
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
                        <span>{audienceData.createdBy}</span>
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

export default ViewAudience;

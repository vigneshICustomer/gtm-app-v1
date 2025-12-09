// ModelsTable.js
import React, { useState, useEffect } from 'react';
import { Table, Button, Input, message } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import AccountFitScore from '../AccountFitScore';
import { jwtDecode } from 'jwt-decode';
import { authUserAtom, loginToken } from '../../../../store/atoms/AuthUserAtoms';
import { useRecoilState, useRecoilValue } from 'recoil';
import CreateModel from './CreateModel';
import { isCreateModelAtom, refreshModelsDataAtom } from '../../../../store/atoms/ModelAtoms';
import { getModels } from '../../../../services/model';
import dayjs from 'dayjs';
import ViewModel from './ViewModel';

const ModelsTable = () => {
    const [selectedModel, setSelectedModel] = useState(null);
    const [modelsData, setModelsData] = useState([

    ]);
    const [loading, setLoading] = useState(false);
    const [pagination, setPagination] = useState({
        current: 1,
        pageSize: 10,
        total: 0
    });
    const jwtToken = useRecoilValue(loginToken)
    const [searchText, setSearchText] = useState('');
    const authUser = useRecoilValue(authUserAtom);
    const [isCreateModel, setIsCreateModel] = useRecoilState(isCreateModelAtom);
    const [refreshModelsData, setRefreshModelsData] = useRecoilState(refreshModelsDataAtom)
    const fetchModels = async (params = {}) => {
        setLoading(true);
        try {
            const response = await getModels({
                page: params.current || pagination.current,
                pageSize: params.pageSize || pagination.pageSize,
                search: searchText,
                tenant_id: authUser?.organisation_id
            });

            if (response.data?.success) {
                setModelsData(response.data.data);
                setPagination({
                    ...pagination,
                    ...response.data.pagination
                });
            } else {
                message.error('Failed to fetch models');
            }
        } catch (error) {
            console.error('Error fetching models:', error);
            message.error('Error fetching models');
        } finally {
            setLoading(false);
        }
    };

    const handleTableChange = (newPagination) => {
        fetchModels(newPagination);
    };

    const handleSearch = () => {
        setPagination({ ...pagination, current: 1 }); // Reset to first page
        fetchModels({ current: 1 });
    };

    const handleModelClick = (record) => {
        console.log("What's here ?", record)
        const selected = modelsData?.find((model) => model?.id === record?.id)
        console.log(selected)
        setSelectedModel(selected);
    };

    const columns = [
        {
            title: 'Model',
            dataIndex: 'model',
            key: 'model',
            render: (text, record) => (
                <Button type="link" onClick={() => handleModelClick(record)}>
                    {text}
                </Button>
            ),
        },
        {
            title: 'Description',
            dataIndex: 'description',
            key: 'description',
        },
        {
            title: 'Created by',
            dataIndex: 'createdBy',
            key: 'createdBy',
            render: (text) => (
                <div>
                    <UserOutlined /> {text}
                </div>
            ),
        },
        {
            title: 'Last updated',
            dataIndex: 'updated_at',
            key: 'updated_at',
            width: '15%',
            render: (date) => dayjs(date).format('YYYY-MM-DD HH:mm'),
        },
    ];

    useEffect(() => {
        const organization = jwtDecode(jwtToken)?.organization_domain;
        if (organization) {
            fetchModels();
        }
    }, [refreshModelsData]);

    return (
        <div>
            {selectedModel ? (
                <ViewModel model={selectedModel} onBack={() => setSelectedModel(null)} />
            ) : (
                isCreateModel ? (
                    <CreateModel />
                ) : (
                    <>
                        <div className='flex justify-between mb-2'>
                            <div classxName='flex justify-center gap-4'>
                                <Input 
                                    placeholder="Search models" 
                                    className='w-[65%]'
                                    value={searchText}
                                    onChange={(e) => setSearchText(e.target.value)}
                                    onPressEnter={handleSearch}
                                />
                                <Button onClick={handleSearch}>Search</Button>
                            </div>
                            <div className='flex justify-center gap-4'>
                                <Button>Delete</Button>
                                <Button onClick={() => setIsCreateModel(true)}>Add Model</Button>
                            </div>
                        </div>
                        <Table
                            dataSource={modelsData}
                            columns={columns}
                            pagination={{
                                ...pagination,
                                showSizeChanger: true,
                                showTotal: (total) => `Total ${total} items`,
                            }}
                            onChange={handleTableChange}
                            loading={loading}
                            rowKey="id"
                        />
                    </>
                )
            )}
        </div>
    );
};

export default ModelsTable;

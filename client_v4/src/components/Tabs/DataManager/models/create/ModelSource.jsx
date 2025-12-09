import React, { useEffect, useMemo, useState } from 'react';
import { Input, Table, Tag, Tooltip } from "antd";
import { useRecoilState, useRecoilValue } from 'recoil';
import { activeCreateModelStepAtom, selectedSourceAtom } from '../../../../../store/atoms/ModelAtoms';
import SalesforceCard from '../../../ChromeExtension/SalesforceCard';
import { FaSalesforce } from 'react-icons/fa';
import { authUserAtom, loginToken } from '../../../../../store/atoms/AuthUserAtoms';
import { getSchemaName } from '../../../../../helpers/utilFunctions';
import { getSources } from '../../../../../services/model';
import { jwtDecode } from 'jwt-decode';

const ModelSource = () => {
    const [selectedSource, setSelectedSource] = useRecoilState(selectedSourceAtom)
    const [activeCreateModelStep, setActiveCreateModelStep] = useRecoilState(activeCreateModelStepAtom)
    const authUser = useRecoilValue(authUserAtom)
    const jwtToken = useRecoilValue(loginToken)
    const user = useMemo(() => jwtToken ? jwtDecode(jwtToken) : null, [jwtToken]);
    const schemaname = getSchemaName(jwtToken)
    const { Search } = Input;
    const [sourceData, setSourceData] = useState([])
    const [filteredData, setFilteredData] = useState([])
    const [searchText, setSearchText] = useState('')
    const [pagination, setPagination] = useState({
        current: 1,
        pageSize: 10,
        total: 0
    })
    const [isLoading, setIsLoading] = useState(false)
    const origanisation = jwtDecode(jwtToken)

    const onSearch = (value) => {
        setSearchText(value);
        const filtered = sourceData.filter(item => 
            item.name.toLowerCase().includes(value.toLowerCase()) ||
            item.schema.toLowerCase().includes(value.toLowerCase())
        );
        setFilteredData(filtered);
        setPagination(prev => ({
            ...prev,
            current: 1,
            total: filtered.length
        }));
    };

    const handleTableChange = (pagination) => {
        setPagination(pagination);
    };

    const columns = [
        {
          title: "NAME",
          dataIndex: "name",
          sorter: (a, b) => a.name.localeCompare(b.name)
        },
        {
          title: "SCHEMA",
          dataIndex: "schema",
          render: (type) => (
            <div className="flex justify-start items-center gap-1">
              <p>{type}</p>
            </div>
          ),
        },
        {
          title: "LABELS",
          dataIndex: "labels",
          render: (label) => (
            <div className="flex justify-start items-center gap-1">
              <p>{label || "--"}</p>
            </div>
          ),
        },
        {
          title: "LAST UPDATED",
          dataIndex: "lastUpdated",
          sorter: (a, b) => new Date(a.lastUpdated.createdAt) - new Date(b.lastUpdated.createdAt),
          render: ({ createdAt, createdBy }) => {
            const getInitials = (email) => {
              const [namePart] = email.split("@");
              const [firstName, lastName] = namePart.split(".");
              return lastName ? `${firstName[0]}${lastName[0]}`.toUpperCase() : firstName[0].toUpperCase();
            };
    
            const initials = getInitials(createdBy);
    
            return (
              <div className="flex justify-start items-center gap-2">
                <p>{createdAt instanceof Date ? createdAt.toLocaleDateString() : new Date(createdAt).toLocaleDateString()}</p>
                <Tooltip title={createdBy}>
                  <div className="bg-gray-200 rounded-full py-0.5 px-2">
                    {initials}
                  </div>
                </Tooltip>
              </div>
            );
          },
        },
    ];

    const handleClick = (record) => {
        setSelectedSource(record);
        setActiveCreateModelStep(1)
    };

    useEffect(() => {
        const fetchSources = async () => {
            setIsLoading(true)
            const response = await getSources({schema_name: origanisation.organization_domain})
            if(response.status === 200){
              let sources
               
                  sources = response?.data?.data[0].map((x, idx) => ({
                    key: idx+1,
                    name: x?.table_name,
                    schema:  schemaname+"." + x?.table_schema,
                    labels: "--",
                    lastUpdated: {
                        createdAt: Date.now(),
                        createdBy: 'jiten@zillasecurity.com',
                    },
                  }))
         
                setSourceData(sources)
                setFilteredData(sources)
                setPagination(prev => ({
                    ...prev,
                    total: sources.length
                }))
                setIsLoading(false)
            }
        }
        fetchSources()
    }, [])

    return (
        <>
            <div className="h4_Medium text-primary px-32 py-4">Select a Source</div>
            <Search
                placeholder="Search by name or schema..."
                onSearch={onSearch}
                onChange={(e) => onSearch(e.target.value)}
                className="mb-4 ml-32"
                allowClear
                value={searchText}
            />
            <div className="px-32 flex flex-col justify-center gap-4">
                <style>
                    {`
                        .ant-table-row.disabled {
                            opacity: 0.5;
                            pointer-events: none;
                        }
                    `}
                </style>
                <Table
                    onRow={(record) => ({
                        onClick: () => handleClick(record),
                    })}
                    pagination={pagination}
                    onChange={handleTableChange}
                    columns={columns}
                    dataSource={filteredData}
                    className="cursor-pointer"
                    loading={isLoading}
                />
            </div>
        </>
    );
}

export default ModelSource;

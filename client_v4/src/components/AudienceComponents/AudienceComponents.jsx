import React, { useState, useEffect } from 'react';
import { Table, Button, Tag, Input, Card, Typography, message, Tooltip, Space, DatePicker, Modal, Progress } from 'antd';
import { 
  PlusOutlined, 
  EditOutlined, 
  BarChartOutlined, 
  SyncOutlined, 
  CheckCircleOutlined, 
  ClearOutlined,
  SearchOutlined,
  CalendarOutlined,
  FilterOutlined, 
  DatabaseOutlined,
  EyeOutlined,
  DownOutlined,
  UpOutlined,
  CloudSyncOutlined
} from '@ant-design/icons';
import NavigationComponent from './NavigationComponent';
import { useNavigate, useLocation } from 'react-router-dom';
import { useRecoilValue } from 'recoil';
import { authUserAtom } from '../../store/atoms/AuthUserAtoms';
import "./AudienceComponents.css";
import "./AccountTable.css";
import { getAllSegmentForOrganisation, getAllAudience, getAudienceAndSegmentStats, getSegmentTableData } from '../../services/audience';
import { getTenantId } from '../../helpers/utilFunctions';
import moment from 'moment';
import CloudWatchLogsViewer from '../SegmentComponents/LogViewer';

const { RangePicker } = DatePicker;
const { Search } = Input;

const DATE_FORMAT = 'YYYY-MM-DD HH:mm:ss';

const AudienceComponent = () => {
  const {Title} = Typography;
  const authUser = useRecoilValue(authUserAtom);
  const navigate = useNavigate();
  const location = useLocation();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState(authUser?.email.includes('b2c') ? 'by-channel' : 'audiences');
  const [searchText, setSearchText] = useState('');
  const [filteredData, setFilteredData] = useState([]);
  const [filters, setFilters] = useState({});
  const [showLogs, setShowLogs] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [segmentTableData, setSegmentTableData] = useState([]);
  const [selectedSegment, setSelectedSegment] = useState(null);
  const [tableLoading, setTableLoading] = useState(false);
  const [expandedTechRows, setExpandedTechRows] = useState({});
  const [sorter, setSorter] = useState({
    order: 'descend',
    columnKey: 'createdAt'
  });
  const [stats, setStats] = useState({
    audiences: 0,
    segments: 0,
    inReview: 0,
    draft: 0
  });
  const [messageApi, contextHolder] = message.useMessage();

  useEffect(() => {
    if (location.state?.selectedView === 'audiences') {
      setSelectedMenu('audiences');
    }
  }, [location]);

  const toggleTechExpand = (recordKey) => {
    setExpandedTechRows(prev => ({
      ...prev,
      [recordKey]: !prev[recordKey]
    }));
  };

  const renderTechStackTags = (values, record) => {
    if (!values) return null;
    let techArray = [];
    try {
      const techObj = JSON.parse(values);
      if (techObj.technographic && Array.isArray(techObj.technographic)) {
        techArray = techObj.technographic;
      }
    } catch (e) {
      return null;
    }

    const isExpanded = expandedTechRows[record.key];
    const displayTags = isExpanded ? techArray : techArray.slice(0, 3);

    return (
      <div className="tech-column">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm font-medium text-gray-600">
            {techArray.length} Technologies
          </span>
          {techArray.length > 3 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleTechExpand(record.key);
              }}
              className="text-blue-600 hover:text-blue-800 text-sm flex items-center"
            >
              {isExpanded ? (
                <>Show Less <UpOutlined className="ml-1" /></>
              ) : (
                <>Show More <DownOutlined className="ml-1" /></>
              )}
            </button>
          )}
        </div>
        <div className={`tech-tags-container ${isExpanded ? 'expanded' : ''}`}>
          {displayTags.map((tag, index) => (
            <Tooltip title={tag.trim()} key={index}>
              <span className="tech-tag">
                {tag.trim()}
              </span>
            </Tooltip>
          ))}
        </div>
      </div>
    );
  };

  const handleCloseLogs = () => {
    setShowLogs(false)
  }

  const openLogs = () => {
    setShowLogs(true)
  }

  const handleViewSegment = async (record) => {
    setSelectedSegment(record);
    setModalVisible(true);
    setTableLoading(true);
    
    try {
      const response = await getSegmentTableData({
        segment_id: record.key
      });
      setSegmentTableData(response.data);
    } catch (error) {
      console.error('Error fetching segment table data:', error);
      messageApi.error('Failed to fetch segment data');
    } finally {
      setTableLoading(false);
    }
  };

  const handleModalClose = () => {
    setModalVisible(false);
    setSelectedSegment(null);
    setSegmentTableData([]);
  };

  const fetchStats = async () => {
    try {
      const response = await getAudienceAndSegmentStats({
        organisation_id: authUser?.organisation_id
      });
      if (response?.data?.success) {
        setStats(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
      messageApi.error('Failed to fetch stats');
    }
  };

  const fetchAllSegments = async () => {
    setLoading(true);
    try {
      const response = await getAllSegmentForOrganisation({tenant_id: authUser?.organisation_id});
      const segments = response.data.map(segment => ({
        key: segment.id,
        name: segment.name,
        folder: segment.folder_name || 'Uncategorized',
        audience: segment.audience || 'All Users',
        size: segment.size || 0,
        lastUpdated: moment.utc(segment.updatedAt).local().format('YYYY-MM-DD HH:mm:ss'),
        status: 'Active',
        destinations: segment.destination ? [segment.destination] : [],
        owner: segment.owner || 'N/A'
      }));
      setData(segments);
      setFilteredData(segments);
      fetchStats();
    } catch (error) {
      console.error('Error fetching segments:', error);
      messageApi.error('Failed to fetch segments');
    } finally {
      setLoading(false);
    }
  };

  const fetchAllAudiences = async () => {
    setLoading(true);
    try {
      const response = await getAllAudience({
        organisation_id: authUser?.organisation_id,
      });
      const audiences = response.data.map(audience => ({
        key: audience.id,
        name: audience.audience_name,
        type: "Audience",
        folder: audience.folder_name || 'Uncategorized',
        size: audience.size || 0,
        createdAt: moment.utc(audience.created_at).local().format('YYYY-MM-DD HH:mm:ss'),
        createdBy: audience.created_by,
        status: audience.status,
        labels: audience.labels || 'Salesforce',
        destinations: audience.destinations || [],
        filterData: audience.filter_data || {},
        signalInfo: audience.signals_info || [],
        lookALikeContribution: audience.lookalike_contribution
      }));
      setData(audiences);
      setFilteredData(audiences);
      fetchStats();
    } catch (error) {
      console.error('Error fetching audiences:', error);
      messageApi.error('Failed to fetch audiences');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    if (selectedMenu === 'audiences') {
      fetchAllAudiences();
    } else {
      fetchAllSegments();
    }
  };

  useEffect(() => {
    if (selectedMenu === 'audiences') {
      setSorter({
        order: 'descend',
        columnKey: 'createdAt'
      });
      fetchAllAudiences();
    } else {
      setSorter({
        order: 'descend',
        columnKey: 'lastUpdated'
      });
      fetchAllSegments();
    }
  }, [selectedMenu]);

  const handleMenuSelect = (key) => {
    setSelectedMenu(key);
    if (key === 'By Channel') {
      // Reset all filters when "By Channels" is clicked
      setSearchText('');
      setSelectedFolderId(null);
      setFilteredData(data);
      setFilters({});
      setSorter({});
      fetchAllSegments();
    } else {
      setSelectedFolderId(folderId);
    }
  };


  const handleSearch = (value) => {
    setSearchText(value);
    const filtered = data.filter(item => 
      Object.values(item).some(val => 
        val && val.toString().toLowerCase().includes(value.toLowerCase())
      )
    );
    setFilteredData(filtered);
  };

  const handleTableChange = (pagination, filters, sorter, extra) => {
    setFilters(filters);
    setSorter(sorter);
  };

  const handleReset = () => {
    // Reset search text
    setSearchText('');
    setFilteredData(data);
    
    // Reset filters and sorter states
    setFilters({});
    setSorter({});

    // Force table re-render with cleared filters
    if (selectedMenu === 'audiences') {
      fetchAllAudiences();
    } else {
      fetchAllSegments();
    }
  };

  const getColumnSearchProps = (dataIndex) => ({
    filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
      <div style={{ padding: 8 }}>
        <Input
          placeholder={`Search ${dataIndex}`}
          value={selectedKeys[0]}
          onChange={e => setSelectedKeys(e.target.value ? [e.target.value] : [])}
          onPressEnter={() => confirm()}
          style={{ width: 188, marginBottom: 8, display: 'block' }}
        />
        <Space>
          <Button
            type="primary"
            onClick={() => confirm()}
            size="small"
            style={{ width: 90 }}
          >
            Filter
          </Button>
          <Button onClick={() => clearFilters()} size="small" style={{ width: 90 }}>
            Reset
          </Button>
        </Space>
      </div>
    ),
    filterIcon: filtered => <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
    onFilter: (value, record) =>
      record[dataIndex]
        ? record[dataIndex].toString().toLowerCase().includes(value.toLowerCase())
        : '',
    filteredValue: filters[dataIndex] || null,
  });

  const getColumnDateProps = (dataIndex) => ({
    filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
      <div style={{ padding: 8 }}>
        <RangePicker
          showTime
          format={DATE_FORMAT}
          value={selectedKeys[0] ? [
            moment(selectedKeys[0][0]),
            moment(selectedKeys[0][1])
          ] : null}
          onChange={(dates) => {
            if (!dates) {
              setSelectedKeys([]);
              return;
            }
            const [start, end] = dates;
            setSelectedKeys([[start.format(DATE_FORMAT), end.format(DATE_FORMAT)]]);
          }}
          style={{ marginBottom: 8, display: 'block' }}
          ranges={{
            'Today': [moment().startOf('day'), moment().endOf('day')],
            'Yesterday': [
              moment().subtract(1, 'days').startOf('day'),
              moment().subtract(1, 'days').endOf('day')
            ],
            'Last 7 Days': [moment().subtract(7, 'days'), moment()],
            'Last 30 Days': [moment().subtract(30, 'days'), moment()],
            'This Month': [moment().startOf('month'), moment().endOf('month')],
            'Last Month': [
              moment().subtract(1, 'months').startOf('month'),
              moment().subtract(1, 'months').endOf('month')
            ],
            'This Quarter': [moment().startOf('quarter'), moment().endOf('quarter')],
            'Last Quarter': [
              moment().subtract(1, 'quarter').startOf('quarter'),
              moment().subtract(1, 'quarter').endOf('quarter')
            ]
          }}
        />
        <Space>
          <Button
            type="primary"
            onClick={() => confirm()}
            size="small"
            style={{ width: 90 }}
          >
            Filter
          </Button>
          <Button 
            onClick={() => {
              clearFilters();
              confirm();
            }} 
            size="small" 
            style={{ width: 90 }}
          >
            Reset
          </Button>
        </Space>
      </div>
    ),
    filterIcon: filtered => <CalendarOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
    onFilter: (value, record) => {
      if (!value || !Array.isArray(value) || value.length !== 2) return true;
      
      const recordDate = moment(record[dataIndex]).unix();
      const startDate = moment(value[0]).unix();
      const endDate = moment(value[1]).unix();
      
      return recordDate >= startDate && recordDate <= endDate;
    },
    filteredValue: filters[dataIndex] || null,
    render: (text) => (
      <div className="flex justify-start items-center gap-2">
        <p>{moment(text).format(DATE_FORMAT)}</p>
      </div>
    ),
  });

  const getColumnNumberProps = (dataIndex) => ({
    filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
      <div style={{ padding: 8 }}>
        <Space direction="vertical">
          <Input
            placeholder="Min"
            type="number"
            value={selectedKeys[0]}
            onChange={e => setSelectedKeys(e.target.value ? [e.target.value, selectedKeys[1]] : ['', selectedKeys[1]])}
            style={{ width: 188, marginBottom: 8, display: 'block' }}
          />
          <Input
            placeholder="Max"
            type="number"
            value={selectedKeys[1]}
            onChange={e => setSelectedKeys(e.target.value ? [selectedKeys[0], e.target.value] : [selectedKeys[0], ''])}
            style={{ width: 188, marginBottom: 8, display: 'block' }}
          />
          <Space>
            <Button
              type="primary"
              onClick={() => confirm()}
              size="small"
              style={{ width: 90 }}
            >
              Filter
            </Button>
            <Button onClick={() => clearFilters()} size="small" style={{ width: 90 }}>
              Reset
            </Button>
          </Space>
        </Space>
      </div>
    ),
    filterIcon: filtered => <FilterOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
    onFilter: (value, record) => {
      if (!value || value.length !== 2) return true;
      const [min, max] = value;
      const num = parseFloat(record[dataIndex]);
      if (min && max) return num >= min && num <= max;
      if (min) return num >= min;
      if (max) return num <= max;
      return true;
    },
    filteredValue: filters[dataIndex] || null,
  });

  const audienceColumns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      width: '20%',
      ...getColumnSearchProps('name'),
      sorter: (a, b) => a.name.localeCompare(b.name),
      sortOrder: sorter.columnKey === 'name' && sorter.order,
    },
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
      width: '15%',
      filters: [{ text: 'Audience', value: 'Audience' }],
      onFilter: (value, record) => record.type === value,
      sorter: (a, b) => a.type.localeCompare(b.type),
      sortOrder: sorter.columnKey === 'type' && sorter.order,
      filteredValue: filters.type || null,
    },
    {
      title: (
        <div className="flex gap-2 items-center">
          <span>Status</span>
          <Tooltip title="Refresh">
            <SyncOutlined spin={loading} onClick={handleRefresh} className="cursor-pointer" />
          </Tooltip>
        </div>
      ),
      dataIndex: 'status',
      key: 'status',
      width: '15%',
      filters: [
        { text: 'Ready', value: true },
        { text: 'Processing', value: false },
        { text: 'Failed', value: null }
      ],
      onFilter: (value, record) => record.status === value,
      filteredValue: filters.status || null,
      render: (status) => (
        <Tag
          color={status === true ? "success" : status === false ? "processing" : "error"}
          icon={status === true ? <CheckCircleOutlined /> : <SyncOutlined spin={status === false} />}
        >
          {status === true ? "Ready" : status === false ? "Processing" : "Failed"}
        </Tag>
      ),
    },
    {
      title: 'Labels',
      dataIndex: 'labels',
      key: 'labels',
      width: '15%',
      ...getColumnSearchProps('labels'),
      sorter: (a, b) => a.labels.localeCompare(b.labels),
      sortOrder: sorter.columnKey === 'labels' && sorter.order,
    },
    {
      title: 'Created at',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: '15%',
      defaultSortOrder: 'descend',
      ...getColumnDateProps('createdAt'),
      sorter: (a, b) => moment(a.createdAt).unix() - moment(b.createdAt).unix(),
      sortOrder: sorter.columnKey === 'createdAt' ? sorter.order : undefined,
      render: (createdAt) => (
        <div className="flex justify-start items-center gap-2">
          <p>{moment(createdAt).format(DATE_FORMAT)}</p>
        </div>
      ),
    },
    {
      title: 'Created by',
      dataIndex: 'createdBy',
      key: 'createdBy',
      width: '20%',
      ...getColumnSearchProps('createdBy'),
      sorter: (a, b) => a.createdBy.localeCompare(b.createdBy),
      sortOrder: sorter.columnKey === 'createdBy' && sorter.order,
      render: (createdBy) => (
        <div className="flex justify-start items-center gap-2">
          <p>{createdBy}</p>
        </div>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: '10%',
      render: (_, record) => (
        <div className='flex justify-center gap-2 action-buttons'>
          <Button 
            type="link" 
            icon={<EyeOutlined />} 
            onClick={(e) => {
              e.stopPropagation(); // Stop event propagation
              handleViewAudience(record, 'view');
            }} 
            title="Preview"
          />
          <Button 
            type="link" 
            icon={<EditOutlined />} 
            onClick={(e) => {
              e.stopPropagation(); // Stop event propagation
              handleViewAudience(record, 'filter');
            }} 
            title="Edit"
          />
          <Button 
            type="link" 
            icon={<CloudSyncOutlined className={`${record.status === true ? 'text-orange-400' : 'text-red-700'}`} />} 
            onClick={(e) => e.stopPropagation()} // Stop event propagation
            title="Ready to Sync"
          />
        </div>

      ),
    },
  ];

  
  const handleViewAudience = (record, activeTab = 'filter') => {
    navigate(`/audiences/${record.key}`, { 
      state: { 
        audienceData: record,
        isEditing: activeTab === 'filter',
        selectedTab: activeTab
      } 
    });
  };

  const segmentColumns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      width: '20%',
      ...getColumnSearchProps('name'),
      sorter: (a, b) => a.name.localeCompare(b.name),
      sortOrder: sorter.columnKey === 'name' && sorter.order,
    },
    {
      title: 'Folder',
      dataIndex: 'folder',
      key: 'folder',
      width: '15%',
      ...getColumnSearchProps('folder'),
      sorter: (a, b) => a.folder.localeCompare(b.folder),
      sortOrder: sorter.columnKey === 'folder' && sorter.order,
    },
    {
      title: 'Audience',
      dataIndex: 'audience',
      key: 'audience',
      width: '15%',
      ...getColumnSearchProps('audience'),
      sorter: (a, b) => a.audience.localeCompare(b.audience),
      sortOrder: sorter.columnKey === 'audience' && sorter.order,
    },
    {
      title: 'Size',
      dataIndex: 'size',
      key: 'size',
      width: '10%',
      ...getColumnNumberProps('size'),
      sorter: (a, b) => a.size - b.size,
      sortOrder: sorter.columnKey === 'size' && sorter.order,
    },
    {
      title: 'Last Updated',
      dataIndex: 'lastUpdated',
      key: 'lastUpdated',
      width: '10%',
      defaultSortOrder: 'descend',
      ...getColumnDateProps('lastUpdated'),
      sorter: (a, b) => moment(a.lastUpdated).unix() - moment(b.lastUpdated).unix(),
      sortOrder: sorter.columnKey === 'lastUpdated' ? sorter.order : undefined,
      render: (lastUpdated) => (
        <div className="flex justify-start items-center gap-2">
          <p>{moment(lastUpdated).fromNow()}</p>
        </div>
      ),
    },
    {
      title: (
        <div className="flex gap-2 items-center">
          <span>Status</span>
          <Tooltip title="Refresh">
            <SyncOutlined spin={loading} onClick={handleRefresh} className="cursor-pointer" />
          </Tooltip>
        </div>
      ),
      dataIndex: 'status',
      key: 'status',
      width: '10%',
      filters: [
        { text: 'Active', value: 'Active' },
        { text: 'Draft', value: 'Draft' }
      ],
      onFilter: (value, record) => record.status === value,
      filteredValue: filters.status || null,
      sorter: (a, b) => a.status.localeCompare(b.status),
      sortOrder: sorter.columnKey === 'status' && sorter.order,
      render: status => (
        <Tag color={status === 'Active' ? 'green' : status === 'Draft' ? 'gold' : 'red'}>
          {status}
        </Tag>
      ),
    },
    {
      title: 'Destinations',
      dataIndex: 'destinations',
      key: 'destinations',
      width: '10%',
      ...getColumnSearchProps('destinations'),
      render: destinations => destinations.join(', '),
    },
    {
      title: 'Owner',
      dataIndex: 'owner',
      key: 'owner',
      width: '15%',
      ...getColumnSearchProps('owner'),
      sorter: (a, b) => a.owner.localeCompare(b.owner),
      sortOrder: sorter.columnKey === 'owner' && sorter.order,
    },
    {
      title: 'Actions',
      key: 'actions',
      width: '10%',
      render: (_, record) => (
        <div className='flex justify-center gap-2'>
          <Button type="link" icon={<EyeOutlined />} onClick={() => handleViewSegment(record)} />
          <Button type="link" icon={<EditOutlined />} />
        </div>
      ),
    },
  ];

  const handleAddClick = () => {
    if (selectedMenu === 'audiences') {
      navigate("/audiences/icp-scoring");
    } else {
      navigate("/audiences/new-segment");
    }
  };
  console.log({showLogs})

  return (
    <div className="main-container">
      {authUser?.email !== "tenant@b2c.com" && (
        <div className="navigation-container">
          <NavigationComponent 
            onMenuSelect={handleMenuSelect} 
            currentMenu={selectedMenu}
            tenant_id={authUser?.organisation_id}
          />
        </div>
      )}
      
      <div className="content-container">
        {contextHolder}
        <Card className="audienceCard">
          <div className="stats-container">
            <div className="stat-item">
              <div className="stat-value">{stats.audiences}</div>
              <div className="stat-label">Audiences</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{stats.segments}</div>
              <div className="stat-label">Segments</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{stats.inReview}</div>
              <div className="stat-label">In-review</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{stats.draft}</div>
              <div className="stat-label">Draft</div>
            </div>
          </div>

          <div className="actions-container">
            {selectedMenu === 'by-channel' && 
            <Button variant='outlined' icon={<DatabaseOutlined/>} onClick={openLogs}>
              Logs
            </Button>}
            {/* Button visibility logic */}
            {(
              // David at reltio.com can see both buttons regardless of the menu
              (authUser?.email === 'david@reltio.com' && authUser?.organisation_name === 'reltio.com') ||
              // Other reltio users can see button based on selected menu
              (authUser?.email !== 'david@reltio.com' && authUser?.organisation_name === 'reltio.com') ||
              // Users from other organizations can see both buttons
              (authUser?.organisation_name !== 'reltio.com')
            ) && (
              <Button 
                type="primary" 
                icon={<PlusOutlined />}
                onClick={handleAddClick}
              >
                {/* Button text based on organization, user and selected menu */}
                {(selectedMenu === 'audiences' && 
                (authUser?.organisation_name !== 'reltio.com' || 
                  authUser?.email === 'david@reltio.com')) ? 
                  'Add Audience' : 'New Segment'}
              </Button>
            )}

          </div>

          {showLogs ? 
          <>
            <CloudWatchLogsViewer handleCloseLogs={handleCloseLogs}/>
          </>
          :
          <>
            <div className="section-title">
              {selectedMenu === 'audiences' ? 'Audiences' : 'Segments'}
            </div>
            <div className="search-filter-container">
              <Space>
                <Search
                  placeholder={`Search ${selectedMenu === 'audiences' ? 'Audiences' : 'Segments'}`}
                  allowClear
                  value={searchText}
                  onChange={e => handleSearch(e.target.value)}
                  style={{ width: 300 }}
                />
                <Button icon={<ClearOutlined />} onClick={handleReset}>
                  Reset Filters
                </Button>
              </Space>
            </div>

            <div className="table-container">
              <Table
                columns={selectedMenu === 'audiences' ? audienceColumns : segmentColumns}
                onRow={(record, rowIndex) => {
                  if (selectedMenu === 'audiences' ) {
                    return {
                      onClick: (event) => {
                        console.log("What is the event?", event.target, record);
                        // Add your row click handler logic here
                        handleViewAudience(record, 'data')
                      },
                      style: { cursor: 'pointer' } // This adds the pointer cursor on hover
                    };
                  }
                  return {};
                }}
                dataSource={filteredData}
                rowKey="key"
                loading={loading}
                className="segment-table"
                scroll={{ x: 1200, y: 'calc(100vh - 500px)' }}
                pagination={{
                  total: filteredData.length,
                  pageSize: 10,
                  position: ['bottomCenter'],
                  showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} items`,
                  showSizeChanger: false,
                  showQuickJumper: true,
                  style: { 
                    background: 'white',
                    margin: '16px 0',
                    padding: '8px 0',
                    borderTop: '1px solid #f0f0f0'
                  }
                }}
                onChange={handleTableChange}
                defaultSortOrder="descend"
                sortDirections={['descend', 'ascend']}
              />
            </div>
          </>
          }
        </Card>
      </div>

      <Modal
        title={`Segment Data - ${selectedSegment?.name}`}
        open={modalVisible}
        onCancel={handleModalClose}
        width={1200}
        footer={[
          <Space key="footer-space">
            <div>
              <span className="mr-2">Total Records:</span>
              <span className="font-bold">{segmentTableData?.length || 0}</span>
            </div>
            <Button onClick={handleModalClose}>
              Close
            </Button>
          </Space>
        ]}
      >
        {segmentTableData.length > 0 ? (
          <div className="w-full">
            <Table
              dataSource={segmentTableData.map((item, index) => ({ ...item, key: index }))}
              columns={Object.keys(segmentTableData[0] || {})
                .filter(key => !['created_at', 'updated_at', 'is_deleted'].includes(key))
                .map(key => {
                  const baseColumn = {
                    title: key.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
                    dataIndex: key,
                    key: key,
                    ellipsis: true,
                    sorter: (a, b) => {
                      if (typeof a[key] === 'string') {
                        return a[key].localeCompare(b[key]);
                      }
                      return a[key] - b[key];
                    },
                  };

                  // Special rendering for numeric values
                  if (typeof segmentTableData[0][key] === 'number') {
                    return {
                      ...baseColumn,
                      width: 120,
                      render: (value) => {
                        if (value > 0 && value <= 100) {
                          return (
                            <Progress
                              type="circle"
                              percent={value}
                              format={(percent) => Number(percent).toFixed(1)}
                              width={60}
                              strokeWidth={8}
                              strokeColor={"#2966BC"}
                              style={{ padding: '8px 0' }}
                            />
                          );
                        }
                        return value;
                      }
                    };
                  }

                  // Special rendering for boolean values
                  if (typeof segmentTableData[0][key] === 'boolean') {
                    return {
                      ...baseColumn,
                      width: 100,
                      render: (value) => (
                        <Tag color={value ? 'green' : 'red'}>
                          {value ? 'Yes' : 'No'}
                        </Tag>
                      )
                    };
                  }

                  // Special rendering for URLs
                  if (key.includes('url') || key.includes('link')) {
                    return {
                      ...baseColumn,
                      width: 200,
                      render: (value) => {
                        if (!value) return '-';
                        // Format URL to ensure it has proper protocol
                        const formattedUrl = value.startsWith('http') ? 
                          value : 
                          `https://${value.replace(/^www\./, '')}`;
                        return (
                          <a href={formattedUrl} target="_blank" rel="noopener noreferrer">
                            {value}
                          </a>
                        );
                      }
                    };
                  }

                  // Special rendering for tech stack
                  if (key === 'technographic') {
                    return {
                      ...baseColumn,
                      width: 300,
                      render: renderTechStackTags
                    };
                  }

                  // Default column width based on content type
                  return {
                    ...baseColumn,
                    width: key === 'name' ? 200 : 150
                  };
                })}
              loading={tableLoading}
              scroll={{ x: 'max-content', y: 400 }}
              pagination={{
                pageSize: 10,
                showSizeChanger: true,
                showQuickJumper: true,
                position: ['bottomCenter'],
                style: { 
                  background: 'white',
                  margin: '16px 0',
                  padding: '8px 0',
                  borderTop: '1px solid #f0f0f0'
                }
              }}
              bordered
              size="middle"
            />
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '20px' }}>
            {tableLoading ? 'Loading...' : 'No data available'}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AudienceComponent;

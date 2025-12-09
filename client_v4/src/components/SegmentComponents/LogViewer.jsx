import React, { useState, useEffect } from 'react';
import { DatePicker, Table, message, Spin, Select, Button, Space } from 'antd';
import axios from 'axios';
import moment from 'moment';
import { getSegmentsSyncLogs } from '../../services/audience';
import { FaArrowLeft, FaChevronDown, FaChevronUp } from 'react-icons/fa';

const { RangePicker } = DatePicker;
const { Option } = Select;

export default function CloudWatchLogsViewer({handleCloseLogs}) {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [dateRange, setDateRange] = useState([
    moment().startOf('day'),
    moment(),
  ]);
  const [logStreams, setLogStreams] = useState(['daily-sync']);
  const [selectedLogStream, setSelectedLogStream] = useState('daily-sync');
  const [expandedRows, setExpandedRows] = useState(new Set());

  const fetchLogs = async (startTime, endTime, logStreamName) => {
    setLoading(true);
    try {
      const response = await getSegmentsSyncLogs({
        logGroupName: 'segments_sync',
        logStreamNames: [logStreamName],
        startTime,
        endTime,
      });
      
      // Sort logs by timestamp in descending order (latest first)
      const sortedLogs = response.data.data.sort((a, b) => 
        moment(b.timestamp).valueOf() - moment(a.timestamp).valueOf()
      );
      
      setLogs(sortedLogs);
      
      const newLogStreams = [...new Set(sortedLogs.map(log => log.logStreamName))];
      setLogStreams(prevStreams => [...new Set([...prevStreams, ...newLogStreams])]);
    } catch (error) {
      console.error('Error fetching logs:', error);
      message.error('Failed to fetch logs. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs(dateRange[0].toISOString(), dateRange[1].toISOString(), selectedLogStream);
  }, [dateRange, selectedLogStream]);

  const handleDateRangeChange = (values) => {
    if (values) {
      setDateRange([moment(values[0]), moment(values[1])]);
    }
  };

  const handleQuickRange = (range) => {
    let start;
    let end = moment();

    switch(range) {
      case 'today':
        start = moment().startOf('day');
        break;
      case 'yesterday':
        start = moment().subtract(1, 'day').startOf('day');
        end = moment().subtract(1, 'day').endOf('day');
        break;
      case 'last24':
        start = moment().subtract(24, 'hours');
        break;
      case 'last7':
        start = moment().subtract(7, 'days');
        break;
      case 'last30':
        start = moment().subtract(30, 'days');
        break;
      default:
        start = moment().startOf('day');
    }

    setDateRange([start, end]);
  };

  const handleLogStreamChange = (value) => {
    setSelectedLogStream(value);
  };

  const parseMessage = (messageString) => {
    try {
      return JSON.parse(messageString);
    } catch {
      return { title: 'Unparseable message', content: { message: messageString } };
    }
  };

  const toggleRowExpansion = (timestamp) => {
    const newExpandedRows = new Set(expandedRows);
    if (expandedRows.has(timestamp)) {
      newExpandedRows.delete(timestamp);
    } else {
      newExpandedRows.add(timestamp);
    }
    setExpandedRows(newExpandedRows);
  };

  const columns = [
    {
      title: 'Time',
      dataIndex: 'timestamp',
      key: 'timestamp',
      width: '180px',
      render: (text) => moment(text).format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      title: 'Title',
      dataIndex: 'message',
      key: 'title',
      width: '250px',
      render: (text) => parseMessage(text).title,
    },
    {
      title: 'Content',
      dataIndex: 'message',
      key: 'content',
      render: (text, record) => {
        const { content } = parseMessage(text);
        const isExpanded = expandedRows.has(record.timestamp);
        
        // Remove timestamp from content if it exists
        const { timestamp, ...contentWithoutTimestamp } = content;
        
        return (
          <div className="relative">
            <div 
              className={`flex items-center justify-between p-2 cursor-pointer hover:bg-gray-50 ${isExpanded ? 'bg-gray-50' : ''}`}
              onClick={() => toggleRowExpansion(record.timestamp)}
            >
              <div className="truncate pr-8">
                {Object.entries(contentWithoutTimestamp).slice(0, 1).map(([key, value]) => (
                  <span key={key}>
                    <strong>{key}:</strong> {typeof value === 'object' ? JSON.stringify(value) : value}
                  </span>
                ))}
              </div>
              {isExpanded ? <FaChevronUp className="text-gray-500" /> : <FaChevronDown className="text-gray-500" />}
            </div>
            
            {isExpanded && (
              <div className="mt-2 p-4 bg-gray-50 rounded-md">
                {Object.entries(contentWithoutTimestamp).map(([key, value]) => (
                  <div key={key} className="mb-2">
                    <strong className="text-gray-700">{key}:</strong>{' '}
                    <span className="text-gray-900">
                      {typeof value === 'object' ? JSON.stringify(value, null, 2) : value}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      },
    },
    {
      title: 'Stream',
      dataIndex: 'logStreamName',
      key: 'logStreamName',
      width: '150px',
    },
  ];

  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <div className='flex gap-4 items-center mb-6'>
        <FaArrowLeft 
          className="hover:cursor-pointer text-primary hover:text-gray-800 transition-colors" 
          onClick={handleCloseLogs}
        />
        <h2 className='text-xl font-semibold text-primary'>
          Logs
        </h2>
      </div>
      
      <div className="mb-6">
        <div className="flex flex-col space-y-4">
          <div className="flex items-center space-x-4">
            <Space>
              <Button 
                type={dateRange[0].isSame(moment().startOf('day'), 'day') ? 'primary' : 'default'} 
                onClick={() => handleQuickRange('today')}
              >
                Today
              </Button>
              <Button 
                type={dateRange[0].isSame(moment().subtract(1, 'day').startOf('day'), 'day') ? 'primary' : 'default'}
                onClick={() => handleQuickRange('yesterday')}
              >
                Yesterday
              </Button>
              <Button 
                type={dateRange[0].isSame(moment().subtract(24, 'hours'), 'hour') ? 'primary' : 'default'}
                onClick={() => handleQuickRange('last24')}
              >
                Last 24 Hours
              </Button>
              <Button 
                type={dateRange[0].isSame(moment().subtract(7, 'days'), 'hour') ? 'primary' : 'default'}
                onClick={() => handleQuickRange('last7')}
              >
                Last 7 Days
              </Button>
              <Button 
                type={dateRange[0].isSame(moment().subtract(30, 'days'), 'hour') ? 'primary' : 'default'}
                onClick={() => handleQuickRange('last30')}
              >
                Last 30 Days
              </Button>
            </Space>
          </div>
          
          <div className="flex items-center space-x-4">
            <RangePicker
              showTime
              format="YYYY-MM-DD HH:mm:ss"
              onChange={(values) => handleDateRangeChange(values)}
              value={dateRange}
              className="w-96"
              disabledDate={(current) => current && current > moment().endOf('day')}
            />
            <Select
              value={selectedLogStream}
              onChange={handleLogStreamChange}
              className="w-64"
              aria-label="Select Log Stream"
            >
              {logStreams.map(stream => (
                <Option key={stream} value={stream}>{stream}</Option>
              ))}
            </Select>
          </div>
        </div>
      </div>
      
      <Spin spinning={loading}>
        <Table 
          dataSource={logs} 
          columns={columns} 
          rowKey="timestamp"
          pagination={{ 
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `Total ${total} items`
          }}
          aria-label="CloudWatch Logs"
          className="log-table"
        />
      </Spin>
      
      <style jsx>{`
        .log-table :global(.ant-table-row) {
          height: 60px;
        }
        
        .log-table :global(.ant-table-cell) {
          vertical-align: middle;
        }
      `}</style>
    </div>
  );
}
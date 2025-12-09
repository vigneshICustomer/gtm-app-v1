import React from 'react';
import { Table, Card } from 'antd';
import AnalyticsNavbar from './AnalyticsNavbar';

const AttributionModelChart = () => {
  const renderCell = (value) => (
    <div className="relative h-6 w-full">
      <div 
        className="absolute h-full bg-primary -ml-2" 
        style={{ 
          width: `${value}%`,
          maxWidth: '100%',
          opacity: 0.9
        }}
      />
      <span className="absolute text-xs text-gray-600" style={{ left: `calc(${value}% + 8px)` }}>
        {value.toFixed(2)}%
      </span>
    </div>
  );

  const columns = [
    {
      title: '',
      dataIndex: 'key',
      key: 'name',
      width: 120,
      fixed: 'left',
      render: (text) => (
        <div className="text-sm text-gray-700 pl-2">
          {text.charAt(0).toUpperCase() + text.slice(1).replace(/([A-Z])/g, ' $1')}
        </div>
      )
    },
    {
      title: <div className="text-primary text-center">First</div>,
      dataIndex: 'first',
      key: 'first',
      width: 150,
      render: renderCell
    },
    {
      title: <div className="text-primary text-center">Last</div>,
      dataIndex: 'last',
      key: 'last',
      width: 150,
      render: renderCell
    },
    {
      title: <div className="text-primary text-center">Linear</div>,
      dataIndex: 'linear',
      key: 'linear',
      width: 150,
      render: renderCell
    },
    {
      title: <div className="text-primary text-center">Time Decay</div>,
      dataIndex: 'timeDecay',
      key: 'timeDecay',
      width: 150,
      render: renderCell
    },
    {
      title: <div className="text-primary text-center">U Shaped</div>,
      dataIndex: 'uShaped',
      key: 'uShaped',
      width: 150,
      render: renderCell
    },
    {
      title: <div className="text-primary text-center">Custom</div>,
      dataIndex: 'custom',
      key: 'custom',
      width: 150,
      render: renderCell
    }
  ];

  const data = [
    {
      key: 'emails',
      first: 18.1,
      last: 27.3,
      linear: 22.7,
      timeDecay: 21.2,
      uShaped: 20.2,
      custom: 19.1
    },
    {
      key: 'referrals',
      first: 5.61,
      last: 7.2,
      linear: 6.4,
      timeDecay: 5.8,
      uShaped: 6.5,
      custom: 7.2
    },
    {
      key: 'paidSearch',
      first: 42.54,
      last: 36.2,
      linear: 40.7,
      timeDecay: 41.1,
      uShaped: 38.2,
      custom: 35.2
    },
    {
      key: 'displayAds',
      first: 9.07,
      last: 2.1,
      linear: 5.6,
      timeDecay: 4.2,
      uShaped: 4.7,
      custom: 5.1
    },
    {
      key: 'paidSocial',
      first: 3.50,
      last: 3.4,
      linear: 3.5,
      timeDecay: 3.9,
      uShaped: 8.5,
      custom: 13.1
    },
    {
      key: 'organicSearch',
      first: 21.08,
      last: 23.6,
      linear: 21.0,
      timeDecay: 23.1,
      uShaped: 21.2,
      custom: 19.2
    },
    {
      key: 'organicSocial',
      first: 0.09,
      last: 0.2,
      linear: 0.1,
      timeDecay: 0.7,
      uShaped: 0.9,
      custom: 1.1
    }
  ];

  return (
    <Card className="p-6 shadow-lg">
      <h2 className="text-xl font-semibold mb-4">Revenue Attribution by Channel by Model</h2>
      <AnalyticsNavbar type="cohort" />
      <Table 
        columns={columns} 
        dataSource={data}
        pagination={false}
        rowKey="key"
        bordered={true}
        size="small"
        scroll={{ x: true }}
        rowClassName="h-8"
      />
    </Card>
  );
};

export default AttributionModelChart;

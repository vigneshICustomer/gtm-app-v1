import React from 'react';
import { Card, Table } from 'antd';
import AnalyticsNavbar from './AnalyticsNavbar';

const CampaignPerformanceMetrics = () => {
  // Sample data matching the image
  const summaryMetrics = {
    impressionsNeeded: 900,
    totalImpressions: 2375,
    overUnderGoal: 1475,
  };

  const performanceMetrics = {
    clickThruRate: '54.65%',
    conversionRate: '40.29%',
    totalClicks: 1298,
    conversions: 523,
    totalSpent: '$3,378.00',
    costPerImpression: '$1.42',
    costPerClick: '$2.60',
    costPerConversion: '$6.46',
  };

  const campaignData = [
    // Live Campaigns
    {
      key: 'live-1',
      status: 'LIVE',
      name: 'Social Media Ad 1',
      impressions: 50,
      spent: 300.00,
      budget: 350.00,
      duration: '2/2 - 2/5',
      platform: 'Facebook',
      clicks: 33,
      conversions: 15,
      conversionRate: '45%',
      costPerConversion: 20.00,
    },
    {
      key: 'live-2',
      status: 'LIVE',
      name: 'Social Media Ad 2',
      impressions: 45,
      spent: 250.00,
      budget: 300.00,
      duration: '2/2 - 2/6',
      platform: 'LinkedIn',
      clicks: 22,
      conversions: 11,
      conversionRate: '50%',
      costPerConversion: 22.73,
    },
    {
      key: 'live-3',
      status: 'LIVE',
      name: 'Web Banner',
      impressions: 33,
      spent: 500.00,
      budget: 500.00,
      duration: '2/2 - 2/7',
      platform: 'Travel Blog',
      clicks: 13,
      conversions: 8,
      conversionRate: '62%',
      costPerConversion: 62.50,
    },
    {
      key: 'live-4',
      status: 'LIVE',
      name: 'Promoted IG Reel',
      impressions: 26,
      spent: 50.00,
      budget: 55.00,
      duration: '2/2 - 2/8',
      platform: 'Instagram',
      clicks: 15,
      conversions: 4,
      conversionRate: '27%',
      costPerConversion: 12.50,
    },
    {
      key: 'live-5',
      status: 'LIVE',
      name: 'Social Media Ad 3',
      impressions: 78,
      spent: 26.00,
      budget: 40.00,
      duration: '2/2 - 2/9',
      platform: 'TikTok',
      clicks: 54,
      conversions: 18,
      conversionRate: '33%',
      costPerConversion: 1.44,
    },

    // Upcoming Campaigns
    {
      key: 'upcoming-1',
      status: 'UPCOMING',
      name: 'YouTube Targeted Ad',
      impressions: 0,
      spent: 300.00,
      budget: 350.00,
      duration: '3/1 - 3/2',
      platform: 'YouTube',
      clicks: 0,
      conversions: 0,
      conversionRate: '0%',
      costPerConversion: 0,
    },
    {
      key: 'upcoming-2',
      status: 'UPCOMING',
      name: 'Blog Post',
      impressions: 0,
      spent: 250.00,
      budget: 300.00,
      duration: '3/1 - 3/3',
      platform: 'Local Influencer',
      clicks: 0,
      conversions: 0,
      conversionRate: '0%',
      costPerConversion: 0,
    },
    {
      key: 'upcoming-3',
      status: 'UPCOMING',
      name: '',
      impressions: 0,
      spent: 500.00,
      budget: 500.00,
      duration: '3/1 - 3/4',
      platform: '',
      clicks: 0,
      conversions: 0,
      conversionRate: '0%',
      costPerConversion: 0,
    },
    {
      key: 'upcoming-4',
      status: 'UPCOMING',
      name: '',
      impressions: 0,
      spent: 50.00,
      budget: 55.00,
      duration: '3/1 - 3/5',
      platform: '',
      clicks: 0,
      conversions: 0,
      conversionRate: '0%',
      costPerConversion: 0,
    },
    {
      key: 'upcoming-5',
      status: 'UPCOMING',
      name: '',
      impressions: 0,
      spent: 26.00,
      budget: 40.00,
      duration: '3/1 - 3/6',
      platform: '',
      clicks: 0,
      conversions: 0,
      conversionRate: '0%',
      costPerConversion: 0,
    },
    // Complete Campaigns
    {
      key: 'complete-1',
      status: 'COMPLETE',
      name: 'E-blast 1',
      impressions: 500,
      spent: 300.00,
      budget: 350.00,
      duration: '1/1 - 1/2',
      platform: 'Newsletter',
      clicks: 400,
      conversions: 200,
      conversionRate: '50%',
      costPerConversion: 1.50,
    },
    {
      key: 'complete-2',
      status: 'COMPLETE',
      name: 'E-blast 2',
      impressions: 400,
      spent: 250.00,
      budget: 300.00,
      duration: '1/1 - 1/3',
      platform: 'Newsletter',
      clicks: 256,
      conversions: 100,
      conversionRate: '39%',
      costPerConversion: 2.50,
    },
    {
      key: 'complete-3',
      status: 'COMPLETE',
      name: 'Ad for Developers',
      impressions: 378,
      spent: 500.00,
      budget: 500.00,
      duration: '1/1 - 1/4',
      platform: 'Google',
      clicks: 145,
      conversions: 55,
      conversionRate: '38%',
      costPerConversion: 9.09,
    },
    {
      key: 'complete-4',
      status: 'COMPLETE',
      name: 'Survey Post',
      impressions: 587,
      spent: 50.00,
      budget: 55.00,
      duration: '1/1 - 1/5',
      platform: 'Instagram',
      clicks: 282,
      conversions: 100,
      conversionRate: '35%',
      costPerConversion: 0.50,
    },
    {
      key: 'complete-5',
      status: 'COMPLETE',
      name: 'Google Ad',
      impressions: 278,
      spent: 26.00,
      budget: 40.00,
      duration: '1/1 - 1/6',
      platform: 'Google',
      clicks: 78,
      conversions: 12,
      conversionRate: '15%',
      costPerConversion: 2.17,
    },
  ];

  const MetricCard = ({ title, value }) => (
    <Card className="bg-light-primary shadow hover:shadow-lg transition-all duration-300 text-primary">
      <div className="">
        <div className="h5_Regular font-medium mb-2 min-h-10 flex items-center">{title}</div>
        <div className="text-3xl font-bold">{value}</div>
      </div>
    </Card>
  );

  const columns = [
    {
      title: 'CAMPAIGN STATUS',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'IMPRESSIONS',
      dataIndex: 'impressions',
      key: 'impressions',
      align: 'right',
    },
    {
      title: 'SPENT',
      dataIndex: 'spent',
      key: 'spent',
      align: 'right',
      render: value => `$${value.toFixed(2)}`,
    },
    {
      title: 'BUDGET',
      dataIndex: 'budget',
      key: 'budget',
      align: 'right',
      render: value => `$${value.toFixed(2)}`,
    },
    {
      title: 'START TO END DATE DURATION',
      dataIndex: 'duration',
      key: 'duration',
      align: 'center',
    },
    {
      title: 'PLATFORM',
      dataIndex: 'platform',
      key: 'platform',
    },
    {
      title: 'NO. OF CLICKS',
      dataIndex: 'clicks',
      key: 'clicks',
      align: 'right',
    },
    {
      title: 'NO. OF CONVERSIONS',
      dataIndex: 'conversions',
      key: 'conversions',
      align: 'right',
    },
    {
      title: 'CONVERSION RATE',
      dataIndex: 'conversionRate',
      key: 'conversionRate',
      align: 'right',
    },
    {
      title: 'COST PER CONVERSION',
      dataIndex: 'costPerConversion',
      key: 'costPerConversion',
      align: 'right',
      render: value => `$${value.toFixed(2)}`,
    },
  ];

  return (
    <div className="space-y-6">
      <Card 
        className="shadow-lg" 
        // title="Campaign Tracker"
      >
        <AnalyticsNavbar type="campaign" />
        {/* Top Metrics */}
        <div className="grid grid-cols-3 gap-6 mb-6">
          <MetricCard 
            title="Total Impressions Needed in Campaign to Reach Goal"
            value={summaryMetrics.impressionsNeeded}
          />
          <MetricCard 
            title="Total Impressions"
            value={summaryMetrics.totalImpressions}
          />
          <MetricCard 
            title="Over (Under) Goal"
            value={summaryMetrics.overUnderGoal}
          />
        </div>

        {/* Performance Metrics */}
        <Table 
          className="mb-6"
          pagination={false}
          size="small"
          bordered
          columns={[
            {
              title: 'CLICK THRU RATE',
              dataIndex: 'clickThruRate',
              align: 'center',
              width: '12.5%',
            },
            {
              title: 'CONVERSION RATE',
              dataIndex: 'conversionRate',
              align: 'center',
              width: '12.5%',
            },
            {
              title: 'TOTAL NO. OF CLICKS',
              dataIndex: 'totalClicks',
              align: 'center',
              width: '12.5%',
            },
            {
              title: 'CONVERSIONS',
              dataIndex: 'conversions',
              align: 'center',
              width: '12.5%',
            },
            {
              title: 'TOTAL SPENT',
              dataIndex: 'totalSpent',
              align: 'center',
              width: '12.5%',
            },
            {
              title: 'COST PER IMPRESSION',
              dataIndex: 'costPerImpression',
              align: 'center',
              width: '12.5%',
            },
            {
              title: 'COST PER CLICK',
              dataIndex: 'costPerClick',
              align: 'center',
              width: '12.5%',
            },
            {
              title: 'COST PER CONVERSION',
              dataIndex: 'costPerConversion',
              align: 'center',
              width: '12.5%',
            },
          ]}
          dataSource={[{
            key: 'metrics',
            clickThruRate: performanceMetrics.clickThruRate,
            conversionRate: performanceMetrics.conversionRate,
            totalClicks: performanceMetrics.totalClicks,
            conversions: performanceMetrics.conversions,
            totalSpent: performanceMetrics.totalSpent,
            costPerImpression: performanceMetrics.costPerImpression,
            costPerClick: performanceMetrics.costPerClick,
            costPerConversion: performanceMetrics.costPerConversion,
          }]}
          components={{
            body: {
              row: ({ children, ...props }) => (
                <tr {...props} className="bg-gray-100">
                  {children}
                </tr>
              )
            }
          }}
        />

        {/* Campaign Table */}
        <Table 
          columns={columns}
          dataSource={[
            // Live Section Header
            {
              key: 'live-header',
              name: 'LIVE',
              isHeader: true
            },
            // Live Campaigns
            ...campaignData.filter(item => item.status === 'LIVE'),
            // Upcoming Section Header
            { 
              key: 'upcoming-header',
              name: 'UPCOMING',
              isHeader: true
            },
            // Upcoming Campaigns (only first 5)
            ...campaignData.filter(item => item.status === 'UPCOMING').slice(0, 5),
            // Complete Section Header
            {
              key: 'complete-header',
              name: 'COMPLETE',
              isHeader: true
            },
            // Complete Campaigns
            ...campaignData.filter(item => item.status === 'COMPLETE')
          ]}
          pagination={false}
          size="small"
          bordered
          scroll={{ x: true }}
          rowClassName={(record) => record.isHeader ? 'bg-[#FFF8E7]' : ''}
          components={{
            body: {
              row: ({ children, ...props }) => {
                if (props['data-row-key']?.includes('-header')) {
                  return (
                    <tr {...props} className="bg-[#FFF8E7]">
                      <td colSpan={10} className="font-semibold py-2 px-4">
                        {props['data-row-key'].includes('live-header') ? 'LIVE' :
                         props['data-row-key'].includes('upcoming-header') ? 'UPCOMING' : 'COMPLETE'}
                      </td>
                    </tr>
                  );
                }
                return <tr {...props}>{children}</tr>;
              }
            }
          }}
        />
      </Card>
    </div>
  );
};

export default CampaignPerformanceMetrics;

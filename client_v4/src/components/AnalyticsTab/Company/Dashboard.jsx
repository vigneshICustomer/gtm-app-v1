import EffectiveChannelsChart from "./EffectiveChannelsChart";
import AttributionModelChart from "./AttributionModelChart";
import FunnelView from "./FunnelView";
import ChartsSection from "./ChartsSection";
import EngagementSection from "./EngagementSection";
import MetricsSections from "./MetricsSections";
import SectionWithDonuts from "./SectionWithDonuts";
import SpendRevenueChart from "./SpendRevenueChart";
import AdPerformanceMetrics from "./AdPerformanceMetrics";
import EmailPerformanceMetrics from "./EmailPerformanceMetrics";
import CampaignPerformanceMetrics from "./CampaignPerformanceMetrics";
import { useRecoilValue } from "recoil";
import { dashboardTabAtom } from "../../../store/atoms/AnalyticsAtoms";
import { Card, Table } from "antd";

const mobileTrafficData = [
  { name: "Smartphone", value: 28, color: "#3DBE8A" },
  { name: "Tablet", value: 15, color: "#459FDB" },
  { name: "Desktop", value: 57, color: "#2966BC" },
];

const mobileRevenueData = [
  { name: "Smartphone", value: 11, color: "#3DBE8A" },
  { name: "Tablet", value: 13, color: "#459FDB" },
  { name: "Desktop", value: 76, color: "#2966BC" },
];

const mixTrafficData = [
  { name: "Organic", value: 31, color: "#3DBE8A" },
  { name: "PPC", value: 18, color: "#459FDB" },
  { name: "Direct", value: 20, color: "#2966BC" },
  { name: "Social", value: 2, color: "#722ED1" },
  { name: "Email", value: 13, color: "#c985d3" },
  { name: "Other", value: 16, color: "#16A34A" },
];

const mixRevenueData = [
  { name: "Organic", value: 26, color: "#3DBE8A" },
  { name: "PPC", value: 22, color: "#459FDB" },
  { name: "Direct", value: 21, color: "#2966BC" },
  { name: "Social", value: 1, color: "#722ED1" },
  { name: "Email", value: 15, color: "#c985d3" },
  { name: "Other", value: 15, color: "#16A34A" },
];

const columns = [
  {
    title: 'Channel',
    dataIndex: 'channel',
    key: 'channel',
  },
  {
    title: 'Spend',
    dataIndex: 'spend',
    key: 'spend',
  },
  {
    title: 'Impressions',
    dataIndex: 'impressions',
    key: 'impressions',
  },
  {
    title: 'Interactions',
    dataIndex: 'interactions',
    key: 'interactions',
  },
  {
    title: 'Cost/Interaction',
    dataIndex: 'costInteraction',
    key: 'costInteraction',
  },
  {
    title: 'Conversions',
    dataIndex: 'conversions',
    key: 'conversions',
  },
  {
    title: 'Cost/Conversion',
    dataIndex: 'costConversion',
    key: 'costConversion',
  },
];

const tableData = [
  { key: '1', channel: 'Display Ads', spend: '$653', impressions: '302', interactions: '156', costInteraction: '$4.2', conversions: '78', costConversion: '$8.4' },
  { key: '2', channel: 'Emails', spend: '$810', impressions: '264', interactions: '117', costInteraction: '$6.9', conversions: '58', costConversion: '$14.0' },
  { key: '3', channel: 'Organic Search', spend: '-', impressions: '285', interactions: '125', costInteraction: '-', conversions: '56', costConversion: '-' },
  { key: '4', channel: 'Organic Social', spend: '-', impressions: '279', interactions: '135', costInteraction: '-', conversions: '59', costConversion: '-' },
  { key: '5', channel: 'Paid Search', spend: '$719', impressions: '297', interactions: '156', costInteraction: '$4.6', conversions: '75', costConversion: '$9.6' },
  { key: '6', channel: 'Paid Social', spend: '$608', impressions: '280', interactions: '148', costInteraction: '$4.1', conversions: '72', costConversion: '$8.4' },
  { key: '7', channel: 'Referrals', spend: '$804', impressions: '292', interactions: '155', costInteraction: '$5.2', conversions: '79', costConversion: '$10.2' }
];

const Dashboard = () => {
  const activeTab = useRecoilValue(dashboardTabAtom);

  return (
    <div className="p-6 space-y-8 mx-auto">
      {/* <h1 className="text-4xl font-bold">Overview</h1> */}
      {activeTab === 0 ? (
        <>
          <ChartsSection />
          <MetricsSections />
          <div className="grid md:grid-cols-3 gap-6">
            <SectionWithDonuts
              title={"Mobile Devices"}
              trafficData={mobileTrafficData}
              revenueData={mobileRevenueData}
            />
            <EngagementSection />
            <SectionWithDonuts
              title={"Traffic/Revenue Mix"}
              trafficData={mixTrafficData}
              revenueData={mixRevenueData}
            />
          </div>
          <FunnelView />
        </>
      ) : activeTab === 1 ? (
        <>
          <EffectiveChannelsChart />
          <AttributionModelChart />
          <SpendRevenueChart />
          <Card className="p-6 shadow-lg">
            <Table
              columns={columns} 
              dataSource={tableData} 
              pagination={false}
              scroll={{ x: true }}
            />
          </Card>
        </>
      ) : activeTab === 2 ? (
        <>
          <AdPerformanceMetrics />
          <EmailPerformanceMetrics />
        </>
      ) : (
        <CampaignPerformanceMetrics />
      )}
    </div>
  );
};

export default Dashboard;

import React from 'react';
import { Card, Table } from "antd";
import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import AnalyticsNavbar from './AnalyticsNavbar';

const EffectiveChannelsChart = () => {
  const chartData = [
    {
      name: 'Emails',
      spend: 22.54,
      interactions: 11.79,
      conversions: 12.7
    },
    {
      name: 'Referrals',
      spend: 22.37,
      interactions: 15.63,
      conversions: 14.8
    },
    {
      name: 'Paid Search',
      spend: 20.01,
      interactions: 13.73,
      conversions: 13.1
    },
    {
      name: 'Display Ads',
      spend: 18.17,
      interactions: 14.92,
      conversions: 9.4
    },
    {
      name: 'Paid Social',
      spend: 16.92,
      interactions: 17.72,
      conversions: 17.9
    },
    {
      name: 'Organic Search',
      spend: 0,
      interactions: 12.60,
      conversions: 20.9
    },
    {
      name: 'Organic Social',
      spend: 0,
      interactions: 13.61,
      conversions: 11.2
    }
  ];

  return (
    <div className="space-y-6">
      <Card className="p-6 shadow-lg">
        <h2 className="text-xl font-semibold mb-4">Spend Effectiveness across Channels</h2>
        <AnalyticsNavbar type="cohort_model" />
        <ResponsiveContainer width="100%" height={400}>
          <RechartsBarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="name"
              interval={0}
              angle={-45}
              textAnchor="end"
              height={60}
              tick={{ fontSize: 12 }}
            />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="spend" name="% of Total Spend" fill="#2966BC" />
            <Bar dataKey="interactions" name="% of Total Interactions" fill="#3A7FCC" />
            <Bar dataKey="conversions" name="% of Total Conversions" fill="#4B98E1" />
          </RechartsBarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
};

export default EffectiveChannelsChart;

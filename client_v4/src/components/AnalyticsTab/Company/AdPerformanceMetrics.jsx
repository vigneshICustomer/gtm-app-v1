import React from "react";
import { Card, Row, Col } from "antd";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import AnalyticsNavbar from "./AnalyticsNavbar";

const AdPerformanceMetrics = () => {
  const data = [
    {
      month: "Jan-24",
      adCost: 698.02,
      impressions: 871,
      clicks: 796,
      conversions: 103.48,
      clickThruRate: 91.4,
      conversionRate: 13.0,
      costPerClick: 0.88,
      costPerConversion: 6.75,
    },
    {
      month: "Feb-24",
      adCost: 916.97,
      impressions: 850,
      clicks: 662,
      conversions: 119.16,
      clickThruRate: 77.9,
      conversionRate: 18.0,
      costPerClick: 1.39,
      costPerConversion: 7.7,
    },
    {
      month: "Mar-24",
      adCost: 869.58,
      impressions: 1887,
      clicks: 864,
      conversions: 103.68,
      clickThruRate: 45.8,
      conversionRate: 12.0,
      costPerClick: 1.01,
      costPerConversion: 8.39,
    },
    {
      month: "Apr-24",
      adCost: 887.8,
      impressions: 1624,
      clicks: 992,
      conversions: 188.48,
      clickThruRate: 61.1,
      conversionRate: 19.0,
      costPerClick: 0.89,
      costPerConversion: 4.71,
    },
    {
      month: "May-24",
      adCost: 780.77,
      impressions: 1933,
      clicks: 1139,
      conversions: 125.29,
      clickThruRate: 58.9,
      conversionRate: 11.0,
      costPerClick: 0.69,
      costPerConversion: 6.23,
    },
    {
      month: "Jun-24",
      adCost: 746.39,
      impressions: 635,
      clicks: 542,
      conversions: 65.04,
      clickThruRate: 85.4,
      conversionRate: 12.0,
      costPerClick: 1.38,
      costPerConversion: 11.48,
    },
    {
      month: "Jul-24",
      adCost: 810.69,
      impressions: 1573,
      clicks: 1474,
      conversions: 250.58,
      clickThruRate: 93.7,
      conversionRate: 17.0,
      costPerClick: 0.55,
      costPerConversion: 3.24,
    },
    {
      month: "Aug-24",
      adCost: 945.12,
      impressions: 1494,
      clicks: 870,
      conversions: 165.3,
      clickThruRate: 58.2,
      conversionRate: 19.0,
      costPerClick: 1.09,
      costPerConversion: 5.72,
    },
    {
      month: "Sep-24",
      adCost: 876.24,
      impressions: 1645,
      clicks: 1039,
      conversions: 145.46,
      clickThruRate: 63.2,
      conversionRate: 14.0,
      costPerClick: 0.84,
      costPerConversion: 6.02,
    },
    {
      month: "Oct-24",
      adCost: 640.9,
      impressions: 1615,
      clicks: 872,
      conversions: 174.4,
      clickThruRate: 54.0,
      conversionRate: 20.0,
      costPerClick: 0.73,
      costPerConversion: 3.67,
    },
    {
      month: "Nov-24",
      adCost: 941.52,
      impressions: 1453,
      clicks: 841,
      conversions: 109.33,
      clickThruRate: 57.9,
      conversionRate: 13.0,
      costPerClick: 1.12,
      costPerConversion: 8.61,
    },
    {
      month: "Dec-24",
      adCost: 643.08,
      impressions: 1550,
      clicks: 934,
      conversions: 177.46,
      clickThruRate: 60.3,
      conversionRate: 19.0,
      costPerClick: 0.69,
      costPerConversion: 3.62,
    },
  ];

  return (
    <Card className="shadow-lg p-6">
      <h2 className="text-2xl font-semibold mb-6">Paid Ads Performance</h2>
      <AnalyticsNavbar type="channel_campaign" />
      <div className="space-y-6">
        {/* Metrics Section */}
        <div className="grid grid-cols-5 gap-6">
          {/* AD COST */}

          {/* Main Metrics */}
          <div className="col-span-5 grid grid-cols-8 gap-6">
            <div className="bg-light-primary h-full shadow-md hover:shadow-lg transition-shadow col-span-2 rounded-md">
              <div className="px-6 py-4">
                <div className="body_Regular font-semibold text-primary mb-2">
                  COST
                </div>
                <div className="text-3xl font-bold text-primary">$643.08</div>
              </div>
            </div>

            <div className="shadow-md hover:shadow-lg transition-shadow col-span-2 rounded-md border">
              <div className="px-6 py-4">
                <div className="body_Regular font-semibold text-gray-600 mb-1">
                  IMPRESSIONS
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-4">
                  1,550
                </div>
                <div className="text-xs space-y-1 text-right">
                  <div>
                    <span className="text-gray-600">Previous Period: </span>
                    <span className="text-green-600 font-medium">6.68%</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Previous Year: </span>
                    <span className="text-red-600 font-medium">-2.5%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="shadow-md hover:shadow-lg transition-shadow col-span-2 rounded-md border">
              <div className="px-6 py-4">
                <div className="text-sm font-semibold text-gray-600 mb-2">
                  CLICKS
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-4">
                  934
                </div>
                <div className="text-xs space-y-1 text-right">
                  <div>
                    <span className="text-gray-600">Previous Period: </span>
                    <span className="text-green-600 font-medium">11.06%</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Previous Year: </span>
                    <span className="text-green-600 font-medium">+1.2%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="shadow-md hover:shadow-lg transition-shadow rounded-md border col-span-2">
              <div className="px-6 py-4">
                <div className="text-sm font-semibold text-gray-600 mb-2">
                  CONVERSIONS
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-4">
                  177.5
                </div>
                <div className="text-xs space-y-1 text-right">
                  <div>
                    <span className="text-gray-600">Previous Period: </span>
                    <span className="text-green-600 font-medium">62.3%</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Previous Year: </span>
                    <span className="text-red-600 font-medium">-13.2%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-6 col-span-5">
            <div className="grid grid-rows-3 gap-4 col-span-1">
              <div className="shadow-md hover:shadow-lg transition-shadow rounded-md border">
                <div className="px-6 py-4">
                  <div className="text-sm font-semibold text-gray-600 mb-2">
                    CLICK THRU RATE
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-4">
                    60.3%
                  </div>
                  <div className="text-xs space-y-1 text-right">
                    <div>
                      <span className="text-gray-600">Previous Period: </span>
                      <span className="text-green-600 font-medium">4.11%</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Previous Year: </span>
                      <span className="text-green-600 font-medium">+3.6%</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="shadow-md hover:shadow-lg transition-shadow rounded-md border">
                <div className="px-6 py-4">
                  <div className="text-sm font-semibold text-gray-600 mb-2">
                    COST PER CLICK
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-3">
                    $0.69
                  </div>
                  <div className="text-xs space-y-1 text-right">
                    <div>
                      <span className="text-gray-600">Previous Period: </span>
                      <span className="text-green-600 font-medium">-38.5%</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Previous Year: </span>
                      <span className="text-green-600 font-medium">-13.2%</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="shadow-md hover:shadow-lg transition-shadow rounded-md border">
                <div className="px-6 py-4">
                  <div className="text-sm font-semibold text-gray-600 mb-2">
                    COST PER CONVERSION
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-3">
                    $3.62
                  </div>
                  <div className="text-xs space-y-1 text-right">
                    <div>
                      <span className="text-gray-600">Previous Period: </span>
                      <span className="text-green-600 font-medium">-57.9%</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Previous Year: </span>
                      <span className="text-red-600 font-medium">+7.6%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-span-3">
              <Card className="shadow-md hover:shadow-lg transition-shadow">
                <div className="">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">
                    Monthly Trends
                  </h2>
                  <div style={{ height: "400px" }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={data}>
                        <CartesianGrid
                          strokeDasharray="3 3"
                          vertical={false}
                          stroke="#eee"
                        />
                        <XAxis
                          dataKey="month"
                          tick={{ fontSize: 12 }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <YAxis
                          yAxisId="left"
                          orientation="left"
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 12 }}
                        />
                        <Tooltip />
                        <Legend />
                        <Bar
                          dataKey="adCost"
                          name="Ad Cost"
                          fill="#2966BC"
                          yAxisId="left"
                        />
                        <Bar
                          dataKey="impressions"
                          name="Impressions"
                          fill="#459FDB"
                          yAxisId="left"
                        />
                        <Bar
                          dataKey="clicks"
                          name="Clicks"
                          fill="#c985d3"
                          yAxisId="left"
                        />
                        <Bar
                          dataKey="conversions"
                          name="Conversions"
                          fill="#722ED1"
                          yAxisId="left"
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>

        {/* Line Charts */}
        <Row gutter={16}>
          <Col span={12}>
            <Card className="shadow-md hover:shadow-lg transition-shadow">
              <div className="">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Click Thru Rate & Conversion Rate Trends
                </h2>
                <div style={{ height: "300px" }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="#eee"
                      />
                      <XAxis
                        dataKey="month"
                        tick={{ fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                        angle={-45}
                        textAnchor="end"
                        height={80}
                        interval={0}
                      />
                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12 }}
                        domain={[0, 100]}
                      />
                      <Tooltip />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="clickThruRate"
                        name="Click Thru Rate"
                        stroke="#2966BC"
                        strokeWidth={2}
                        dot={{ fill: "#2966BC", r: 4 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="conversionRate"
                        name="Conversion Rate"
                        stroke="#459FDB"
                        strokeWidth={2}
                        dot={{ fill: "#459FDB", r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </Card>
          </Col>
          <Col span={12}>
            <Card className="shadow-md hover:shadow-lg transition-shadow">
              <div className="">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Cost per Click & Conversion Trends
                </h2>
                <div style={{ height: "300px" }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="#eee"
                      />
                      <XAxis
                        dataKey="month"
                        tick={{ fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                        angle={-45}
                        textAnchor="end"
                        height={80}
                        interval={0}
                      />
                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12 }}
                      />
                      <Tooltip />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="costPerClick"
                        name="Cost per Click"
                        stroke="#2966BC"
                        strokeWidth={2}
                        dot={{ fill: "#2966BC", r: 4 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="costPerConversion"
                        name="Cost per Conversion"
                        stroke="#459FDB"
                        strokeWidth={2}
                        dot={{ fill: "#459FDB", r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </Card>
          </Col>
        </Row>
      </div>
    </Card>
  );
};

export default AdPerformanceMetrics;

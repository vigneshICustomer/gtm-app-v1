import { Card } from "antd";
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import AnalyticsNavbar from "./AnalyticsNavbar";

const SpendRevenueChart = () => {
  const timeData = [
    {
      month: "Jan-24",
      emails: 6.3,
      referrals: 7.2,
      paidSearch: 5.8,
      displayAds: 2.1,
      paidSocial: 4.9
    },
    {
      month: "Feb-24",
      emails: 6.0,
      referrals: 6.6,
      paidSearch: 6.2,
      displayAds: 2.1,
      paidSocial: 4.9
    },
    {
      month: "Mar-24",
      emails: 6.1,
      referrals: 7.8,
      paidSearch: 5.4,
      displayAds: 2.3,
      paidSocial: 5.1
    },
    {
      month: "Apr-24",
      emails: 5.8,
      referrals: 8.9,
      paidSearch: 7.1,
      displayAds: 2.1,
      paidSocial: 4.9
    },
    {
      month: "May-24",
      emails: 5.0,
      referrals: 8.4,
      paidSearch: 5.9,
      displayAds: 2.0,
      paidSocial: 4.8
    },
    {
      month: "Jun-24",
      emails: 6.4,
      referrals: 7.5,
      paidSearch: 6.7,
      displayAds: 2.2,
      paidSocial: 5
    },
    {
      month: "Jul-24",
      emails: 5.3,
      referrals: 7.9,
      paidSearch: 6.1,
      displayAds: 2.2,
      paidSocial: 5
    },
    {
      month: "Aug-24",
      emails: 4.9,
      referrals: 8.5,
      paidSearch: 6.4,
      displayAds: 2.0,
      paidSocial: 4.8
    },
    {
      month: "Sep-24",
      emails: 4.7,
      referrals: 7.9,
      paidSearch: 5.5,
      displayAds: 1.7,
      paidSocial: 4.5
    },
    {
      month: "Oct-24",
      emails: 5.3,
      referrals: 6.8,
      paidSearch: 6.0,
      displayAds: 2.0,
      paidSocial: 4.8
    },
    {
      month: "Nov-24",
      emails: 5.4,
      referrals: 7.2,
      paidSearch: 7.5,
      displayAds: 1.7,
      paidSocial: 4.5
    },
    {
      month: "Dec-24",
      emails: 5.9,
      referrals: 8.1,
      paidSearch: 6.8,
      displayAds: 2.1,
      paidSocial: 4.9
    },
  ];

  const spendData = [
    {
      name: "Emails",
      spend: 810,
      revenue: 4779.0,
      roas: 5.9,
    },
    {
      name: "Referrals",
      spend: 804,
      revenue: 6512.4,
      roas: 8.1,
    },
    {
      name: "Paid Search",
      spend: 719,
      revenue: 4889.2,
      roas: 6.8,
    },
    {
      name: "Display Ads",
      spend: 653,
      revenue: 1371.3,
      roas: 2.1,
    },
    {
      name: "Paid Social",
      spend: 608,
      revenue: 2067.2,
      roas: 3.4,
    },
  ];

  return (
    <Card className="shadow-lg">
      <AnalyticsNavbar type="cohort_model" />
      <div className="grid grid-cols-2 gap-2">
        {/* Return on Spend chart */}
        <Card className="!p-0">
          <div className="">
            <h2 className="text-xl font-semibold mb-4">Return on Ad Spend</h2>
            <div style={{ height: "360px" }}>
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={spendData}
                  margin={{ top: 20, bottom: 20 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#eee"
                  />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    yAxisId="left"
                    orientation="left"
                    tickFormatter={(value) => `$${value.toLocaleString()}`}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    domain={[0, 10]}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12 }}
                  />
                  <Tooltip
                    formatter={(value, name) => {
                      if (name === "ROAS") return [value.toFixed(1), name];
                      return [`$${value.toLocaleString()}`, name];
                    }}
                  />
                  <Legend verticalAlign="top" height={36} />
                  <Bar
                    yAxisId="left"
                    dataKey="spend"
                    name="$ Spend"
                    fill="#459FDB"
                    barSize={30}
                  />
                  <Bar
                    yAxisId="left"
                    dataKey="revenue"
                    name="$ Revenue"
                    fill="#2966BC"
                    barSize={30}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="roas"
                    name="ROAS"
                    stroke="#722ED1"
                    strokeWidth={2}
                    dot={{ fill: "#722ED1", r: 4 }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Card>

        {/* ROAS over time line chart */}
        <Card className="pr-2">
          <div className="">
            <h2 className="text-xl font-semibold mb-4">ROAS over time</h2>
            <div style={{ height: "380px" }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={timeData}
                  margin={{ top: 20, bottom: 20 }}
                >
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
                    angle={-45}
                    textAnchor="end"
                  />
                  <YAxis
                    domain={[0, 10]}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12 }}
                  />
                  <Tooltip />
                  {/* <Legend layout="horizontal" align="center" verticalAlign="top" margin={{bottom: 20}} /> */}
                  <Line
                    type="monotone"
                    dataKey="emails"
                    name="Emails"
                    stroke="#2966BC"
                    strokeWidth={2}
                    dot={{ fill: "#2966BC", r: 4 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="referrals"
                    name="Referrals"
                    stroke="#459FDB"
                    strokeWidth={2}
                    dot={{ fill: "#459FDB", r: 4 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="paidSearch"
                    name="Paid Search"
                    stroke="#3DBE8A"
                    strokeWidth={2}
                    dot={{ fill: "#3DBE8A", r: 4 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="displayAds"
                    name="Display Ads"
                    stroke="#722ED1"
                    strokeWidth={2}
                    dot={{ fill: "#722ED1", r: 4 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="paidSocial"
                    name="Paid Social"
                    stroke="#c985d3"
                    strokeWidth={2}
                    dot={{ fill: "#c985d3", r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Card>
      </div>
    </Card>
  );
};

export default SpendRevenueChart;

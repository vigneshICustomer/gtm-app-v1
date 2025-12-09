import React from "react";
import { Card, Row, Col } from "antd";
import {
  ComposedChart,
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

const MetricCard = ({
  title,
  value,
  prevPeriod,
  prevYear,
  isBlue,
  inverse,
  otherClasses
}) => (
  <div
    className={`${otherClasses}
    ${
      isBlue ? "bg-light-primary" : "bg-white border"
    } shadow hover:shadow-lg transition-all duration-300 rounded-md`}
  >
    <div className="p-5">
      <div className={`body_Regular font-medium ${isBlue ? 'text-primary' : 'text-gray-600'} mb-2`}>
        {title}
      </div>
      <div className={`${isBlue && 'text-primary'} text-3xl font-bold mb-3`}>{value}</div>
      {(prevPeriod || prevYear) && (
        <div className="text-right">
          {prevPeriod && (
            <div>
              <span className="text-xs text-gray-500">Previous Period: </span>
              <span
                className={`text-xs font-medium ${
                  Number(prevPeriod) >= 0 || inverse
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {/* {Number(prevPeriod) >= 0 ? "+" : ""} */}
                {prevPeriod}%
              </span>
            </div>
          )}
          {prevYear && (
            <div>
              <span className="text-xs text-gray-500">Previous Year: </span>
              <span
                className={`text-xs font-medium ${
                  Number(prevYear) >= 0 && !inverse
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {/* {Number(prevYear) >= 0 ? "+" : ""} */}
                {prevYear}%
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  </div>
);

const EmailPerformanceMetrics = () => {
  const data = [
    {
      month: "Jan-24",
      emailsSent: 2906,
      emailsDelivered: 2674,
      openRate: 32.0,
      hardBounce: 4.2,
      unsubscribes: 8.2,
    },
    {
      month: "Feb-24",
      emailsSent: 2496,
      emailsDelivered: 2221,
      openRate: 39.0,
      hardBounce: 8.1,
      unsubscribes: 10.0,
    },
    {
      month: "Mar-24",
      emailsSent: 2120,
      emailsDelivered: 1887,
      openRate: 39.0,
      hardBounce: 7.9,
      unsubscribes: 9.1,
    },
    {
      month: "Apr-24",
      emailsSent: 2851,
      emailsDelivered: 2338,
      openRate: 28.0,
      hardBounce: 6.2,
      unsubscribes: 7.7,
    },
    {
      month: "May-24",
      emailsSent: 2085,
      emailsDelivered: 1751,
      openRate: 29.0,
      hardBounce: 5.1,
      unsubscribes: 6.4,
    },
    {
      month: "Jun-24",
      emailsSent: 2536,
      emailsDelivered: 2241,
      openRate: 37.0,
      hardBounce: 3.6,
      unsubscribes: 5.9,
    },
    {
      month: "Jul-24",
      emailsSent: 2216,
      emailsDelivered: 1817,
      openRate: 34.0,
      hardBounce: 4.1,
      unsubscribes: 7.7,
    },
    {
      month: "Aug-24",
      emailsSent: 2604,
      emailsDelivered: 2161,
      openRate: 30.0,
      hardBounce: 7.2,
      unsubscribes: 9.6,
    },
    {
      month: "Sep-24",
      emailsSent: 2042,
      emailsDelivered: 1919,
      openRate: 38.0,
      hardBounce: 7.9,
      unsubscribes: 10.0,
    },
    {
      month: "Oct-24",
      emailsSent: 2498,
      emailsDelivered: 2098,
      openRate: 30.0,
      hardBounce: 8.1,
      unsubscribes: 9.2,
    },
    {
      month: "Nov-24",
      emailsSent: 2864,
      emailsDelivered: 2492,
      openRate: 38.0,
      hardBounce: 6.3,
      unsubscribes: 9.3,
    },
    {
      month: "Dec-24",
      emailsSent: 2789,
      emailsDelivered: 2594,
      openRate: 34.0,
      hardBounce: 8.2,
      unsubscribes: 10.1,
    },
  ];

  return (
    <div className="space-y-6">
      <Card className="shadow-lg">
        <h2 className="text-2xl font-semibold mb-6">Email Performance</h2>
        <AnalyticsNavbar type="campaign" />
        <div className="space-y-6">
          {/* Top Section - Cost and Emails */}
          <div className="grid grid-cols-8 gap-6 mb-6">
            <MetricCard title="COST" value="$205.71" isBlue={true} otherClasses={"col-span-2"} />
            <MetricCard
              title="OVERALL OPEN RATE"
              value="32.1%"
              prevPeriod="2.7"
              prevYear="1.7"
              otherClasses={"col-span-2"}
            />
            <MetricCard
              title="CLICK THRU RATE"
              value="10.3%"
              prevPeriod="1.9"
              prevYear="-2.3"
              otherClasses={"col-span-2"}
            />
            <MetricCard
              title="CONVERSION RATE"
              value="2.1%"
              prevPeriod="7.5"
              prevYear="-13.2"
              otherClasses={"col-span-2"}
            />
          </div>

          <div className="grid grid-cols-4 col-span-5 gap-6">
            <div className="grid grid-rows-3 gap-4 col-span-1">
              <MetricCard
                title="EMAILS SENT"
                value="2700"
                prevPeriod="2.1"
                prevYear="3.7"
              />
              <MetricCard
                title="COST PER CONVERSION"
                value="$4.23"
                prevPeriod="-7.9"
                prevYear="+7.6"
                inverse={true}
              />
              <MetricCard
                title="CLICK TO OPEN RATIO"
                value="26%"
                prevPeriod="2.1"
                prevYear="1.2"
              />    
            </div>
            <Card className="col-span-3">
              <h3 className="text-lg font-semibold mb-8">Email Activity</h3>
              <div style={{ height: "400px" }}>
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={data}>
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
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12 }}
                    />
                    <Tooltip />
                    <Legend />
                    <Bar
                      dataKey="emailsSent"
                      name="Emails Sent"
                      fill="#2966BC"
                      yAxisId="left"
                    />
                    <Bar
                      dataKey="emailsDelivered"
                      name="Emails Delivered"
                      fill="#459FDB"
                      yAxisId="left"
                    />
                    <Line
                      type="monotone"
                      dataKey="openRate"
                      name="Open Rate"
                      stroke="#722ED1"
                      yAxisId="right"
                      dot={{ fill: "#722ED1", r: 4 }}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>

          <div className="col-span-5 grid grid-cols-4 gap-6">  
            <div className="grid grid-rows-3 col-span-1 gap-4">
              <MetricCard
                title="HARD BOUNCE RATE"
                value="8.2%"
                prevPeriod="-4.7"
                prevYear="+1.2"
                inverse={true}
              />   
              <MetricCard
                title="SOFT BOUNCE RATE"
                value="12.76%"
                prevPeriod="-4.1"
                prevYear="+3.6"
                inverse={true}
              />
              <MetricCard
                title="UNSUBSCRIBE RATE"
                value="10.1%"
                prevPeriod="-5.7"
                prevYear="+3.2"
                inverse={true}
              />
            </div>
            <Card className="col-span-3">
              <h3 className="text-lg font-semibold mb-12">
                Bounces and Unsubscribes
              </h3>
              <div style={{ height: "360px" }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#eee"
                    />
                    <XAxis
                      dataKey="month"
                      tick={{ fontSize: 10 }}
                      axisLine={false}
                      tickLine={false}
                      angle={-45}
                      textAnchor="end"
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12 }}
                    />
                    <Tooltip />
                    {/* <Legend /> */}
                    <Line
                      type="monotone"
                      dataKey="hardBounce"
                      name="Hard Bounce"
                      stroke="#459FDB"
                      strokeWidth={2}
                      dot={{ fill: "#459FDB", r: 4 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="unsubscribes"
                      name="Unsubscribes"
                      stroke="#2966BC"
                      strokeWidth={2}
                      dot={{ fill: "#2966BC", r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default EmailPerformanceMetrics;

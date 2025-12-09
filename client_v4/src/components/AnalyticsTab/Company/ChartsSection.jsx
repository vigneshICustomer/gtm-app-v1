import { Card } from "antd";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// Mock data for the charts
const trafficData = [
  { quarter: "Q1-23", value: 50 },
  { quarter: "Q2-23", value: 58 },
  { quarter: "Q3-23", value: 35 },
  { quarter: "Q4-23", value: 42 },
  { quarter: "Q1-24", value: 85 },
  { quarter: "Q2-24", value: 75 },
  { quarter: "Q3-24", value: 68 },
  { quarter: "Q4-24", value: 50 },
];

const revenueData = [
  { quarter: "Q1-23", value: 30 },
  { quarter: "Q2-23", value: 45 },
  { quarter: "Q3-23", value: 25 },
  { quarter: "Q4-23", value: 65 },
  { quarter: "Q1-24", value: 85 },
  { quarter: "Q2-24", value: 32 },
  { quarter: "Q3-24", value: 90 },
  { quarter: "Q4-24", value: 55 },
];

const ChartsSection = () => {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <Card className="p-6 shadow-lg">
        <h2 className="text-xl font-semibold mb-4">TRAFFIC</h2>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={trafficData}>
            <XAxis
              dataKey="quarter"
              interval={0}
              angle={-45}
              textAnchor="end"
              height={50}
              tick={{ fontSize: 12 }}
            />
            <YAxis />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#93C5FD"
              fill="#93C5FD"
              fillOpacity={0.3}
            />
          </AreaChart>
        </ResponsiveContainer>
        <p className="text-sm text-muted-foreground mt-2">
          +9.7% increase in traffic over 2023
        </p>
      </Card>

      <Card className="p-6 shadow-lg">
        <h2 className="text-xl font-semibold mb-4">REVENUE</h2>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={revenueData}>
            <XAxis
              dataKey="quarter"
              interval={0}
              angle={-45}
              textAnchor="end"
              height={50}
              tick={{ fontSize: 12 }}
            />
            <YAxis />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#6EE7B7"
              fill="#6EE7B7"
              fillOpacity={0.3}
            />
          </AreaChart>
        </ResponsiveContainer>
        <p className="text-sm text-muted-foreground mt-2">
          +3.8% increase in revenue over 2023
        </p>
      </Card>
    </div>
  );
};

export default ChartsSection;

import React, { useState } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { Select } from "antd";
import { useRecoilState, useRecoilValue } from "recoil";
import { activeCompanyAtom } from "../../../store";
import { dashboardTabAtom } from "../../../store/atoms/AnalyticsAtoms";

const TimeGraph = () => {
  const dashboardTab = useRecoilValue(dashboardTabAtom)
  const data = dashboardTab === 1 ? {
    0: [3, 8, 14, 14, 8, 30, 180, 180],
    1: [8, 15, 35, 25, 15, 45, 240, 200],
    2: [14, 23, 48, 33, 22, 60, 300, 220],
    3: [2, 12, 27, 46, 34, 85, 360, 250],
    4: [7, 19, 62, 58, 45, 100, 420, 275],
    5: [12, 7, 19, 72, 50, 125, 480, 300],
    6: [9, 30, 56, 81, 60, 150, 500, 325],
    7: [4, 5, 22, 90, 28, 180, 545, 350],
    8: [1, 27, 41, 67, 19, 140, 400, 365]
  } : {
    0: [3, 8, 14, 14],
    1: [8, 15, 35, 25],
    2: [14, 23, 48, 33],
    3: [2, 12, 27, 46],
    4: [7, 19, 62, 58],
    5: [12, 7, 19, 72],
    6: [9, 30, 56, 81],
    7: [4, 5, 22, 90],
    8: [1, 27, 41, 67]
  };  
  
  const stages = dashboardTab == 1 ? [
    "Identified",
    "Interested",
    "Engaged",
    "Priority",
    "Committed",
    "First Impact",
    "Recurring Impact",
    "Retention",
    "Expansion",
  ] : ["Leads", "MQL", "SQL", "Opportunity", "Closed Won"];

  const timeSpent = [0, 7, 14, 30, 60, 30, 60, 90, 120];

  const [activeCompany, setActiveCompany] = useRecoilState(activeCompanyAtom);
  const [graphType, setGraphType] = useState("bar");
  const [dataType, setDataType] = useState("delta"); 

  const companyData = data[activeCompany] 

  const graphData =
    companyData
          .map((value, index) => {
            // if (index === 0) return null;
            const previousValue = companyData[index - 1];
            const deltaTime = value;
            return {
              label: `${stages[index]} → ${stages[index + 1]}`,
              deltaTime: deltaTime,
            };
          })
          .filter(Boolean);

  return (
    <div className="w-full p-4" style={{border: "2px solid black"}}>
        <div className="flex justify-between gap-2">
            <h2 className="text-xl">Delta Time</h2>

            <Select
                defaultValue="line"
                onChange={(value) => setGraphType(value)}
                style={{ width: 200 }}
                className="mb-4"
            >
                <Select.Option value="line">Line Chart</Select.Option>
                <Select.Option value="bar">Bar Chart</Select.Option>
                <Select.Option value="area">Area Chart</Select.Option>
                <Select.Option value="pie">Pie Chart</Select.Option>
                <Select.Option value="radar">Radar Chart</Select.Option>
            </Select>
        </div>

      <ResponsiveContainer width="100%" height={400}>
        {graphType === "line" && (
          <LineChart data={graphData} margin={{ top: 20, right: 30, bottom: 50 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="label"  />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey={ "deltaTime"}
              stroke="#82ca9d"
            />
          </LineChart>
        )}
        {graphType === "bar" && (
          <BarChart data={graphData} margin={{ top: 20, right: 30, bottom: 50 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="label"  />
            <YAxis />
            <Tooltip />
            <Bar
              dataKey={ "deltaTime"}
              fill="#82ca9d"
            />
          </BarChart>
        )}
        {graphType === "area" && (
          <AreaChart data={graphData} margin={{ top: 20, right: 30, bottom: 50 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="label"  />
            <YAxis />
            <Tooltip />
            <Area
              type="monotone"
              dataKey={ "deltaTime"}
              stroke="#82ca9d"
              fill="#82ca9d"
            />
          </AreaChart>
        )}
        {graphType === "pie" && (
          <PieChart>
            <Tooltip />
            <Pie
              data={graphData}
              dataKey={ "deltaTime"}
              nameKey="label"
              cx="50%"
              cy="50%"
              outerRadius={100}
              fill="#82ca9d"
              label={(entry) =>
                `${entry.label} (${dataType === "conversion" ? entry.conversionRate : entry.deltaTime} days)`
              }
            />
          </PieChart>
        )}
        {graphType === "radar" && (
          <RadarChart data={graphData} outerRadius="80%">
            <PolarGrid />
            <PolarAngleAxis dataKey="label" />
            <PolarRadiusAxis angle={30} />
            <Radar
              dataKey={ "deltaTime"}
              stroke="#82ca9d"
              fill="#82ca9d"
              fillOpacity={0.6}
            />
          </RadarChart>
        )}
      </ResponsiveContainer>
    </div>
  );
};

export default TimeGraph;

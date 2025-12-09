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

const ConversionGraph = () => {
  const dashboardTab = useRecoilValue(dashboardTabAtom)
  const data = dashboardTab === 1 ? {
    0: [1000, 900, 556, 217, 161, 74, 38, 26, 6],
    1: [130, 119, 75, 31, 20, 8, 6, 5, 1],
    2: [237, 214, 135, 56, 34, 16, 8, 5, 1],
    3: [65, 58, 32, 8, 9, 4, 3, 2, 1],
    4: [61, 57, 40, 15, 11, 4, 1, 1, 0],
    5: [67, 61, 37, 18, 11, 4, 2, 2, 0],
    6: [59, 48, 30, 13, 10, 7, 1, 0, 0],
    7: [266, 236, 147, 55, 31, 23, 12, 7, 2],
    8: [117, 107, 60, 18, 11, 8, 5, 4, 1],
    default: [206, 125, 112, 37, 25, 17, 11, 5, 2],
  } : {
    0: [ 900, 705, 556, 217, 161],
    1: [ 119, 91, 75, 31, 20],
    2: [214, 166, 135, 56, 34],
    3: [58, 38, 32, 8, 9],
    4: [57, 41, 40, 15, 11],
    5: [61, 41, 37, 18, 11],
    6: [48, 37, 30, 13, 10],
    7: [236, 176, 147, 55, 31],
    8: [107, 84, 60, 18, 11],
    default: [206, 125, 112, 37, 25],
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

  const [activeCompany, setActiveCompany] = useRecoilState(activeCompanyAtom);
  const [graphType, setGraphType] = useState("bar");

  const companyData = data[activeCompany] || data.default;

  const graphData = companyData.map((value, index) => {
    if (index === 0) return null; 
    const previousValue = companyData[index - 1];
    const conversionRate = ((value / previousValue) * 100).toFixed(2);
    return {
      label: `${stages[index - 1]} → ${stages[index]}`, 
      conversionRate: Number(conversionRate),
    };
  }).filter(Boolean); 

  return (
    <div className="w-full p-4" style={{border: "2px solid black"}}>
        <div className="flex justify-between gap-2">
        <h2 className="text-xl">Conversion Rates</h2>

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
            <LineChart data={graphData} margin={{ top: 20, right: 30, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="label"/>
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Line type="monotone" dataKey="conversionRate" stroke="#82ca9d" />
            </LineChart>
            )}
            {graphType === "bar" && (
            <BarChart data={graphData} margin={{ top: 20, right: 30, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="label"/>
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="conversionRate" fill="#82ca9d" />
            </BarChart>
            )}
            {graphType === "area" && (
            <AreaChart data={graphData} margin={{ top: 20, right: 30, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="label"/>
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Area type="monotone" dataKey="conversionRate" stroke="#82ca9d" fill="#82ca9d" />
            </AreaChart>
            )}
            {graphType === "pie" && (
            <PieChart>
                <Tooltip />
                <Pie
                data={graphData}
                dataKey="conversionRate"
                nameKey="label"
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#82ca9d"
                label={(entry) => `${entry.label} (${entry.conversionRate}%)`}
                />
            </PieChart>
            )}
            {graphType === "radar" && (
            <RadarChart data={graphData} outerRadius="80%">
                <PolarGrid />
                <PolarAngleAxis dataKey="label" />
                <PolarRadiusAxis angle={30} domain={[0, 100]} />
                <Radar dataKey="conversionRate" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
            </RadarChart>
            )}
        </ResponsiveContainer>
    </div>
  );
};

export default ConversionGraph;

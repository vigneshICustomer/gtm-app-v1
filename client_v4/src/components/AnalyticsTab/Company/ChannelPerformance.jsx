import React, { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Card, Row, Col, Select } from "antd";
import staticData from './staticData.json';
import staticCombinedData from './staticCombinedData.json'

const ChannelPerformanceGraph = () => {
  const [conversionType, setConversionType] = useState("MQL")
  const channels = ["Direct", "Events", "G2", "Google Ads", "LinkedIn", "Meta", "Organic", "Organic Search"]
  const months = ["July", "August", "September", "October", "November", "December", "January", "February", "March", "April"]
  const data = months?.map(month => {
    const obj = { month }
    channels?.forEach(channel => {
      obj[channel] = staticData?.[channel]?.[month]?.[conversionType]
    })
    return obj
  })

  const [dataForConversionGraph, setDataForConversionGraph] = useState([])

  const handleChange = (value) => {
    setConversionType(value)
  }

  useEffect(() => {
    setDataForConversionGraph(data)
  }, [conversionType])

  const channelData = [
    {
      name: "Direct",
      convRate: staticCombinedData?.Direct?.[conversionType]?.convRate,
      CPA: staticCombinedData?.Direct?.[conversionType]?.cpa,
      stroke: "#8884d8",
    },
    {
      name: "Events",
      convRate: staticCombinedData?.Events?.[conversionType]?.convRate,
      CPA: staticCombinedData?.Events?.[conversionType]?.cpa,
      stroke: "#82ca9d",
    },
    {
      name: "G2",
      convRate: staticCombinedData?.G2?.[conversionType]?.convRate,
      CPA: staticCombinedData?.G2?.[conversionType]?.cpa,
      stroke: "#ffc658",
    },
    {
      name: "Google Ads",
      convRate: staticCombinedData?.["Google Ads"]?.[conversionType]?.convRate,
      CPA: staticCombinedData?.["Google Ads"]?.[conversionType]?.cpa,
      stroke: "#ff7300",
    },
    {
      name: "LinkedIn",
      convRate: staticCombinedData?.LinkedIn?.[conversionType]?.convRate,
      CPA: staticCombinedData?.LinkedIn?.[conversionType]?.cpa,
      stroke: "#387908",
    },
    {
      name: "Meta",
      convRate: staticCombinedData?.Meta?.[conversionType]?.convRate,
      CPA: staticCombinedData?.Meta?.[conversionType]?.cpa,
      stroke: "#c2185b",
    },
    {
      name: "Organic",
      convRate: staticCombinedData?.Organic?.[conversionType]?.convRate,
      CPA: staticCombinedData?.Organic?.[conversionType]?.cpa,
      stroke: "#6a1b9a",
    },
    {
      name: "Organic Search",
      convRate: staticCombinedData?.["Organic Search"]?.[conversionType]?.convRate,
      CPA: staticCombinedData?.["Organic Search"]?.[conversionType]?.cpa,
      stroke: "#00796b",
    },
  ];  

  return (
  <div className="w-full p-4 mt-4" style={{ border: "2px solid black" }}>
    <div className="flex justify-between gap-2">
      <h2 className="text-xl mb-4">Channel Performance History</h2>
      <div className="flex justify-center items-center gap-2">
        <p>Conversion Type:</p>
        <Select
          options={["MQL", "SQL", "Opportunity", "Closed Won"].map((opt) => ({
            label: opt,
            value: opt,
          }))}
          value={conversionType}
          onChange={handleChange}
          dropdownStyle={{ width: "fit-content" }}
        />
      </div>
    </div>
    <Row className="mb-4" gutter={[16, 16]}>
      {channelData.map((channel, index) => (
        <Col xs={24} sm={12} md={6} key={index}>
          <Card
            title={
              <p style={{ color: channel.stroke, fontWeight: "500" }}>
                {channel.name}
              </p>
            }
            bordered={true}
          >
            <p>CPA: {channel.CPA}</p>
            <p>Conversion Rate: {channel.convRate}</p>
          </Card>
        </Col>
      ))}
    </Row>
    <ResponsiveContainer width="100%" height={400}>
      <LineChart width={900} height={400} data={dataForConversionGraph}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        {channelData.map(({ name, stroke }) => (
          <Line type="monotone" dataKey={name} stroke={stroke} />
        ))}
      </LineChart>
    </ResponsiveContainer>
  </div>
)};

export default ChannelPerformanceGraph;

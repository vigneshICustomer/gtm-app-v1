import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const RevenueTrend = () => {
  const data = [
    { month: 'Oct', actual: 900000, predicted: 920000 },
    { month: 'Nov', actual: 950000, predicted: 980000 },
    { month: 'Dec', actual: 1000000, predicted: 1020000 },
  ];

  return (
    <div className="w-full p-4 mt-4" style={{ border: "2px solid black" }}>
        <div className="flex justify-between gap-2">
        <h2 className="text-xl">Revenue Trend</h2>
        </div>
    <ResponsiveContainer width="100%" height={400}>
    <LineChart width={600} height={300} data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="month" />
      <YAxis />
      <Tooltip />
      <Legend />
      <Line type="monotone" dataKey="actual" stroke="#8884d8" />
      <Line type="monotone" dataKey="predicted" stroke="#82ca9d" />
    </LineChart>
    </ResponsiveContainer>
    </div>
  );
};

export default RevenueTrend;

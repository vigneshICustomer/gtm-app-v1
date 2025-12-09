import React, { useState } from 'react';
import Select from 'react-select';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const AttributionChart = () => {
  const data = [
    { channel: 'Direct', lastClick: 1482681, firstTouch: 993689, linear: 4260630, timeDecay: 2856254, wShaped: 3104054 },
    { channel: 'Events', lastClick: 1932268, firstTouch: 3917290, linear: 6343295, timeDecay: 4823275, wShaped: 6338974 },
    { channel: 'G2', lastClick: 802926, firstTouch: 125255, linear: 2441941, timeDecay: 2198836, wShaped: 1722738 },
    { channel: 'Google Ads', lastClick: 445278, firstTouch: 698192, linear: 2395923, timeDecay: 917683, wShaped: 1204519 },
    { channel: 'LinkedIn', lastClick: 1632740, firstTouch: 543069, linear: 2277207, timeDecay: 1451745, wShaped: 1541718 },
    { channel: 'Meta', lastClick: 222005, firstTouch: 787535, linear: 2314297, timeDecay: 1133945, wShaped: 1186242 },
    { channel: 'Organic', lastClick: 3463669, firstTouch: 3022676, linear: 10358769, timeDecay: 7275965, wShaped: 7207081 },
    { channel: 'Organic Search', lastClick: 4210929, firstTouch: 4539793, linear: 12997379, timeDecay: 8437238, wShaped: 10076453 },
  ];

  const modelOptions = [
    { value: 'lastClick', label: 'Last Click' },
    { value: 'firstTouch', label: 'First Touch' },
    { value: 'linear', label: 'Linear' },
    { value: 'timeDecay', label: 'Time Decay' },
    { value: 'wShaped', label: 'W Shaped' },
  ];

  const [selectedModels, setSelectedModels] = useState([]);

  const handleModelChange = (selectedOptions) => {
    setSelectedModels(selectedOptions || []);
  };

  const visibleBars = selectedModels.length > 0 ? selectedModels.map((option) => option.value) : modelOptions.map((option) => option.value);

  return (
    <div className="w-full p-4 mt-4" style={{ border: '2px solid black' }}>
      <div className="flex justify-between gap-2 mb-4">
        <h2 className="text-xl">Compare Attribution Models by Channel</h2>
        <Select
          isMulti
          options={modelOptions}
          value={selectedModels}
          onChange={handleModelChange}
          placeholder="Select Models"
          className="w-1/2"
        />
      </div>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart width={600} height={300} data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="channel" />
          <YAxis />
          <Tooltip />
          <Legend />
          {visibleBars.includes('lastClick') && <Bar dataKey="lastClick" fill="#8884d8" />}
          {visibleBars.includes('firstTouch') && <Bar dataKey="firstTouch" fill="#82ca9d" />}
          {visibleBars.includes('linear') && <Bar dataKey="linear" fill="#e74c3c" />}
          {visibleBars.includes('timeDecay') && <Bar dataKey="timeDecay" fill="#f4d03f" />}
          {visibleBars.includes('wShaped') && <Bar dataKey="wShaped" fill="#717d7e" />}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AttributionChart;

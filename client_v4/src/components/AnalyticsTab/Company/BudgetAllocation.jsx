import React, { useState } from 'react';
import { Slider } from 'antd';

const initialChannels = [
  { name: 'Direct', budget: 30000 },
  { name: 'Events', budget: 50000 },
  { name: 'G2', budget: 25000 },
  { name: 'Google Ads', budget: 80000 },
  { name: 'LinkedIn', budget: 60000 },
  { name: 'Meta', budget: 55000 },
  { name: 'Organic', budget: 40000 },
  { name: 'Organic Search', budget: 45000 },
];

const BudgetAllocation = () => {
  const [channels, setChannels] = useState(initialChannels);

  const handleSliderChange = (value, name) => {
    setChannels(prevChannels =>
      prevChannels.map(channel =>
        channel.name === name
          ? { ...channel, budget: value * 1000 }
          : channel
      )
    );
  };

  return (
    <div className="w-full p-4 mt-4" style={{ border: '2px solid black' }}>
      <div className="flex justify-between gap-2">
        <h2 className="text-xl">ML-Recommended Budget Allocation</h2>
      </div>
      {channels.map((channel, index) => (
        <div key={index} className="mb-4">
          <p>{`${channel.name}: $${channel.budget}`}</p>
          <Slider
            defaultValue={channel.budget / 1000}
            max={100}
            onChange={(value) => handleSliderChange(value, channel.name)}
          />
        </div>
      ))}
    </div>
  );
};

export default BudgetAllocation;

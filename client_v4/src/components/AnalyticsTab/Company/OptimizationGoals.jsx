import React, { useState } from 'react';
import { Form, Input, Select, Row, Col, Slider } from 'antd';

const { Option } = Select;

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

const OptimizationGoals = () => {
  const [channels, setChannels] = useState(initialChannels);

  const handleSliderChange = (value, name) => {
    setChannels((prevChannels) =>
      prevChannels.map((channel) =>
        channel.name === name
          ? { ...channel, budget: value * 1000 }
          : channel
      )
    );
  };

  const handleFormChange = () => {
    setChannels((prevChannels) =>
      prevChannels.map((channel) => ({
        ...channel,
        budget: Math.floor(Math.random() * 100 + 1) * 1000,
      }))
    );
  };

  return (
    <>
      <div className="w-full p-4 mt-4" style={{ border: '2px solid black' }}>
        <div className="flex justify-between gap-2">
          <h2 className="text-xl">Optimization Goals and Constraints</h2>
        </div>
        <Form layout="vertical" onValuesChange={handleFormChange}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="Primary Goal" name="primaryGoal">
                <Select defaultValue="Revenue">
                  <Option value="Revenue">Revenue</Option>
                  <Option value="Leads">Leads</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Business Type" name="businessType">
                <Select defaultValue="B2B Services">
                  <Option value="B2B Services">B2B Services</Option>
                  <Option value="E-commerce">E-commerce</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="Target Value" name="targetValue">
                <Input type="number" placeholder="Enter target value" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Sales Cycle" name="salesCycle">
                <Select defaultValue="Long (31+ days)">
                  <Option value="Long (31+ days)">Long (31+ days)</Option>
                  <Option value="Short (15+ days)">Short (15+ days)</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="Timeframe" name="timeframe">
                <Select defaultValue="Next Quarter">
                  <Option value="Next Quarter">Next Quarter</Option>
                  <Option value="Next Month">Next Month</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Total Budget" name="totalBudget">
                <Input type="number" placeholder="Enter total budget" />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </div>

      <div className="w-full p-4 mt-4" style={{ border: '2px solid black' }}>
        <div className="flex justify-between gap-2">
          <h2 className="text-xl">ML-Recommended Budget Allocation</h2>
        </div>
        {channels.map((channel, index) => (
          <div key={index} className="mb-4">
            <p>{`${channel.name}: $${channel.budget}`}</p>
            <Slider
              value={channel.budget / 1000}
              max={100}
              onChange={(value) => handleSliderChange(value, channel.name)}
            />
          </div>
        ))}
      </div>
    </>
  );
};

export default OptimizationGoals;

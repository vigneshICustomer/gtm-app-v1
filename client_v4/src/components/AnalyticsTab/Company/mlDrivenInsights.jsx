import React from 'react';
import { Row, Col } from 'antd';

const insightsData = [
  {
    text: "Channel Efficiency: Paid Search offers the highest ROI (2.8%). Consider allocating more budget to this channel.",
    bgColor: "#D9F7BE", 
    textColor: "#389E0D" 
  },
  {
    text: "Saturation Warning: Social Media is nearing diminishing returns with a lower CPA. Reassess allocation.",
    bgColor: "#FFF1B8", 
    textColor: "#D48806" 
  },
  {
    text: "Optimization Opportunity: Email campaigns show high conversion rates. Scale up to achieve better results.",
    bgColor: "#FFE7BA", 
    textColor: "#D46B08" 
  }
];

const MlDrivenInsights = () => (
    <div className="w-full p-4 mt-4" style={{ border: "2px solid black" }}>
        <div className="flex justify-between gap-2">
        <h2 className="text-xl ">ML-Driven Insights</h2>
        </div>
    <Row gutter={[8, 8]}>
      {insightsData.map((insight, index) => (
        <Col span={8} key={index}>
          <div
            style={{
              backgroundColor: insight.bgColor,
              color: insight.textColor,
              borderRadius: "5px",
              padding: "18px",
              fontSize: "18px",
              lineHeight: "1.5",
              border: `1px solid ${insight.textColor}`, 
            }}
          >
            {insight.text}
          </div>
        </Col>
      ))}
    </Row>
  </div>
);

export default MlDrivenInsights;

import React from "react";
import { Table } from "antd";
import { useRecoilValue } from "recoil";
import { activeCompanyAtom } from "../../../store";

const MarketingFunnel = () => {
  const activeCompany = useRecoilValue(activeCompanyAtom);

  const data = {
    0: [900, 705, 556, 217, 161],
    1: [119, 91, 75, 31, 20],
    2: [214, 166, 135, 56, 34],
    3: [58, 38, 32, 8, 9],
    4: [57, 41, 40, 15, 11],
    5: [61, 41, 37, 18, 11],
    6: [48, 37, 30, 13, 10],
    7: [236, 176, 147, 55, 31],
    8: [107, 84, 60, 18, 11],
    default: [206, 125, 112, 37, 25],
  };

  const deltaTime = {
    0: [3, 8, 14, 14],
    1: [8, 15, 35, 25],
    2: [14, 23, 48, 33],
    3: [2, 12, 27, 46],
    4: [7, 19, 62, 58],
    5: [12, 7, 19, 72],
    6: [9, 30, 56, 81],
    7: [4, 5, 22, 90],
    8: [1, 27, 41, 67],
  };

  const stages = ["Leads", "MQL", "SQL", "Opportunity", "Closed Won"];
  const companyData = data[activeCompany] || data.default;
  const companyDeltaTime = deltaTime[activeCompany] || [];

  const tableData = stages.map((stage, index) => {
    const volume = companyData[index];
    const prevVolume = companyData[index - 1] || volume;
    const conversionRate =
      index > 0 ? ((volume / prevVolume) * 100).toFixed(2) : 0;

    const volumeChange = ((volume - prevVolume) / prevVolume * 100).toFixed(1);
    const velocity = companyDeltaTime[index] || 0;
    const prevVelocity = companyDeltaTime[index - 1] || velocity;
    const velocityChange =
      prevVelocity > 0
        ? ((velocity - prevVelocity) / prevVelocity * 100).toFixed(1)
        : 0;

    return {
      key: index + 1,
      stage,
      volume: { value: volume, change: parseFloat(volumeChange) },
      conversion: {
        value: parseFloat(conversionRate),
        change: parseFloat(volumeChange),
      },
      velocity: { value: velocity, change: parseFloat(velocityChange) },
    };
  });

  const tableColumns = [
    {
      title: "Stage",
      dataIndex: "stage",
      key: "stage",
      render: (text) => <span style={{ fontSize: "18px" }}>{text}</span>,
    },
    {
      title: "Volume",
      dataIndex: "volume",
      key: "volume",
      render: ({ value, change }) => (
        <div>
          <span style={{ fontWeight: 600, fontSize: "18px" }}>{value}</span>
          <br />
          <span style={{ color: change > 0 ? "green" : "red" }}>
            {change > 0 ? `↑` : `↓`} {Math.abs(change)}%
          </span>
        </div>
      ),
    },
    {
      title: "Conversion %",
      dataIndex: "conversion",
      key: "conversion",
      render: ({ value, change }) => (
        <div>
          <span style={{ fontWeight: 600, fontSize: "18px" }}>{value}%</span>
          <br />
          <span style={{ color: change > 0 ? "green" : "red" }}>
            {change > 0 ? `↑` : `↓`} {Math.abs(change)}%
          </span>
        </div>
      ),
    },
    {
      title: "Velocity (days)",
      dataIndex: "velocity",
      key: "velocity",
      render: ({ value, change }) => (
        <div>
          <span style={{ fontWeight: 600, fontSize: "18px" }}>{value}</span>
          <br />
          <span style={{ color: change > 0 ? "green" : "red" }}>
            {change > 0 ? `↑` : `↓`} {Math.abs(change)}%
          </span>
        </div>
      ),
    },
  ];

  return (
    <div className="w-full p-4 mt-4" style={{ border: "2px solid black" }}>
      <h2 className="text-xl my-8">Marketing Attribution Funnel</h2>
      <Table columns={tableColumns} dataSource={tableData} pagination={false} />
    </div>
  );
};

export default MarketingFunnel;

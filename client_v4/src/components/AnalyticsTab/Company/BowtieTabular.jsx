import React from "react";
import { Table } from "antd";
import { useRecoilValue } from "recoil";
import { activeCompanyAtom } from "../../../store";

const BowtieTabular = () => {
  const activeCompany = useRecoilValue(activeCompanyAtom);
  const data = {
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
  };
  const deltaTime = {
    0: [3, 8, 14, 14, 8, 30, 180, 180],
    1: [8, 15, 35, 25, 15, 45, 240, 200],
    2: [14, 23, 48, 33, 22, 60, 300, 220],
    3: [2, 12, 27, 46, 34, 85, 360, 250],
    4: [7, 19, 62, 58, 45, 100, 420, 275],
    5: [12, 7, 19, 72, 50, 125, 480, 300],
    6: [9, 30, 56, 81, 60, 150, 500, 325],
    7: [4, 5, 22, 90, 28, 180, 545, 350],
    8: [1, 27, 41, 67, 19, 140, 400, 365],
  };
  const companyData = data[activeCompany] || data.default;

  const calculateChange = (current, previous) => {
    if (previous === 0) return 0;
    return ((current - previous) / previous * 100).toFixed(1); 
  };

  const tableData = companyData.map((volume, index) => {
    const previousVolume = index > 0 ? companyData[index - 1] : null;
    const conversionRate =
      index > 0 ? ((volume / previousVolume) * 100).toFixed(2) : null;
    const velocity = deltaTime[activeCompany]?.[index - 1] || 0;
    const previousVelocity = deltaTime[activeCompany]?.[index - 2] || 0;

    return {
      key: index + 1,
      stage: [
        "Identified",
        "Interested",
        "Engaged",
        "Priority",
        "Committed",
        "First Impact",
        "Recurring Impact",
        "Retention",
        "Expansion",
      ][index],
      volume: {
        value: volume,
        change: previousVolume ? calculateChange(volume, previousVolume) : 0,
      },
      conversion: {
        value: conversionRate || 0,
        change:
          index > 1
            ? calculateChange(
                (volume / companyData[index - 1]) * 100,
                (companyData[index - 1] / companyData[index - 2]) * 100
              )
            : 0,
      },
      velocity: {
        value: velocity,
        change:
          index > 1 ? calculateChange(velocity, previousVelocity) : 0,
      },
    };
  });

  const tableColumns = [
    {
      title: "Stage",
      dataIndex: "stage",
      key: "stage",
      render: (text) => (
        <div>
          <span style={{ fontSize: "18px" }}>{text}</span>
        </div>
      ),
    },
    {
      title: "Volume",
      dataIndex: "volume",
      key: "volume",
      render: (text) => (
        <div>
          <span style={{ fontWeight: 600, fontSize: "18px" }}>{text.value}</span>
          <br />
          <span style={{ color: text.change > 0 ? "green" : "red" }}>
            {text.change > 0 ? `↑` : `↓`} {Math.abs(text.change)}%
          </span>
        </div>
      ),
    },
    {
      title: "Conversion %",
      dataIndex: "conversion",
      key: "conversion",
      render: (text) => (
        <div>
          <span style={{ fontWeight: 600, fontSize: "18px" }}>{text.value}</span>
          <br />
          <span style={{ color: text.change > 0 ? "green" : "red" }}>
            {text.change > 0 ? `↑` : `↓`} {Math.abs(text.change)}%
          </span>
        </div>
      ),
    },
    {
      title: "Velocity (days)",
      dataIndex: "velocity",
      key: "velocity",
      render: (text) => (
        <div>
          <span style={{ fontWeight: 600, fontSize: "18px" }}>{text.value}</span>
          <br />
          <span style={{ color: text.change > 0 ? "green" : "red" }}>
            {text.change > 0 ? `↑` : `↓`} {Math.abs(text.change)}%
          </span>
        </div>
      ),
    },
  ];

  return (
    <div className="w-full p-4 mt-4" style={{ border: "2px solid black" }}>
      <h2 className="text-xl my-8">Revenue Performance</h2>
      <Table columns={tableColumns} dataSource={tableData} pagination={false} />
    </div>
  );
};

export default BowtieTabular;

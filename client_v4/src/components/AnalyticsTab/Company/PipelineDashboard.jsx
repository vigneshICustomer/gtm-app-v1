import React from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { useRecoilValue } from "recoil";
import { activeCompanyAtom } from "../../../store";
import { dashboardTabAtom } from "../../../store/atoms/AnalyticsAtoms";

const PipelineDashboard = () => {
  const activeCompany = useRecoilValue(activeCompanyAtom)
  const dashboardTab = useRecoilValue(dashboardTabAtom)
  const pipelineData = activeCompany === 0 ? [
    { title: "Engaged (Ops) Goal", percentage: 74.13, value: "556", color: "#D1F04F" },
    { title: "Sales Revenue Goal", percentage: 97, value: "$40.6M", color: "#D1F04F" },
    { title: "Retention Goal", percentage: 55.4, value: "$27.7M", color: "#FFA726" },
    { title: "Expansion Goal", percentage: 82.0, value: "$4.1M", color: "#FF7043" },
  ] : activeCompany === 1 ? [
    { title: "Engaged (Ops) Goal", percentage: 10, value: "75", color: "#D1F04F" },
    { title: "Sales Revenue Goal", percentage: 56, value: "$5.6M", color: "#D1F04F" },
    { title: "Retention Goal", percentage: 48, value: "$24M", color: "#FFA726" },
    { title: "Expansion Goal", percentage: 18, value: "$0.9M", color: "#FF7043" },
  ] : activeCompany === 2 ? [
    { title: "Engaged (Ops) Goal", percentage: 18, value: "135", color: "#D1F04F" },
    { title: "Sales Revenue Goal", percentage: 90, value: "$9M", color: "#D1F04F" },
    { title: "Retention Goal", percentage: 46, value: "$4.6M", color: "#FFA726" },
    { title: "Expansion Goal", percentage: 1.6, value: "$0.08M", color: "#FF7043" },
  ] : activeCompany === 3 ? [
    { title: "Engaged (Ops) Goal", percentage: 4, value: "32", color: "#D1F04F" },
    { title: "Sales Revenue Goal", percentage: 24, value: "$2.4M", color: "#D1F04F" },
    { title: "Retention Goal", percentage: 42, value: "$2.1M", color: "#FFA726" },
    { title: "Expansion Goal", percentage: 0.12, value: "$0.006M", color: "#FF7043" },
  ] : activeCompany === 4 ? [
    { title: "Engaged (Ops) Goal", percentage: 5, value: "40", color: "#D1F04F" },
    { title: "Sales Revenue Goal", percentage: 29, value: "$2.9M", color: "#D1F04F" },
    { title: "Retention Goal", percentage: 42, value: "$2.1M", color: "#FFA726" },
    { title: "Expansion Goal", percentage: 8, value: "$0.4M", color: "#FF7043" },
  ] : activeCompany === 5 ? [
    { title: "Engaged (Ops) Goal", percentage: 4.9, value: "37", color: "#D1F04F" },
    { title: "Sales Revenue Goal", percentage: 29, value: "$2.9M", color: "#D1F04F" },
    { title: "Retention Goal", percentage: 28, value: "$1.4M", color: "#FFA726" },
    { title: "Expansion Goal", percentage: 6, value: "$0.3M", color: "#FF7043" },
  ] : activeCompany === 6 ? [
    { title: "Engaged (Ops) Goal", percentage: 4, value: "30", color: "#D1F04F" },
    { title: "Sales Revenue Goal", percentage: 31, value: "$3.1M", color: "#D1F04F" },
    { title: "Retention Goal", percentage: 34, value: "$1.7M", color: "#FFA726" },
    { title: "Expansion Goal", percentage: 14, value: "$0.7M", color: "#FF7043" },
  ] : activeCompany === 7 ? [
    { title: "Engaged (Ops) Goal", percentage: 19.6, value: "147", color: "#D1F04F" },
    { title: "Sales Revenue Goal", percentage: 133, value: "$13.3M", color: "#D1F04F" },
    { title: "Retention Goal", percentage: 75, value: "$7.5M", color: "#FFA726" },
    { title: "Expansion Goal", percentage: 14, value: "$0.7M", color: "#FF7043" },
  ] : [
    { title: "Engaged (Ops) Goal", percentage: 8, value: "60", color: "#D1F04F" },
    { title: "Sales Revenue Goal", percentage: 28, value: "$2.8M", color: "#D1F04F" },
    { title: "Retention Goal", percentage: 32, value: "$1.6M", color: "#FFA726" },
    { title: "Expansion Goal", percentage: 0.02, value: "$0.001M", color: "#FF7043" },
  ];
   
  const pipelineDataSecondTab = activeCompany === 0 ? [
    { title: "Lead Goal", percentage: 90.0, value: "900", color: "#D1F04F" },
    { title: "MQL Goal", percentage: 70.5, value: "705", color: "#D1F04F" },
    { title: "SQL Goal", percentage: 55.6, value: "556", color: "#FFA726" },
    { title: "Opportunity Goal", percentage: 21.7, value: "217", color: "#FF7043" },
    { title: "Revenue Goal", percentage: 16.1, value: "161", color: "#FF7043" },
] : activeCompany === 1 ? [
    { title: "Lead Goal", percentage: 11.9, value: "119", color: "#D1F04F" },
    { title: "MQL Goal", percentage: 9.1, value: "91", color: "#D1F04F" },
    { title: "SQL Goal", percentage: 7.5, value: "75", color: "#FFA726" },
    { title: "Opportunity Goal", percentage: 3.1, value: "31", color: "#FF7043" },
    { title: "Revenue Goal", percentage: 2.0, value: "20", color: "#FF7043" },
] : activeCompany === 2 ? [
    { title: "Lead Goal", percentage: 21.4, value: "214", color: "#D1F04F" },
    { title: "MQL Goal", percentage: 16.6, value: "166", color: "#D1F04F" },
    { title: "SQL Goal", percentage: 13.5, value: "135", color: "#FFA726" },
    { title: "Opportunity Goal", percentage: 5.6, value: "56", color: "#FF7043" },
    { title: "Revenue Goal", percentage: 3.4, value: "34", color: "#FF7043" },
] : activeCompany === 3 ? [
    { title: "Lead Goal", percentage: 5.8, value: "58", color: "#D1F04F" },
    { title: "MQL Goal", percentage: 3.8, value: "38", color: "#D1F04F" },
    { title: "SQL Goal", percentage: 3.2, value: "32", color: "#FFA726" },
    { title: "Opportunity Goal", percentage: 0.8, value: "8", color: "#FF7043" },
    { title: "Revenue Goal", percentage: 0.9, value: "9", color: "#FF7043" },
] : activeCompany === 4 ? [
    { title: "Lead Goal", percentage: 5.7, value: "57", color: "#D1F04F" },
    { title: "MQL Goal", percentage: 4.1, value: "41", color: "#D1F04F" },
    { title: "SQL Goal", percentage: 4.0, value: "40", color: "#FFA726" },
    { title: "Opportunity Goal", percentage: 1.5, value: "15", color: "#FF7043" },
    { title: "Revenue Goal", percentage: 1.1, value: "11", color: "#FF7043" },
] : activeCompany === 5 ? [
    { title: "Lead Goal", percentage: 6.1, value: "61", color: "#D1F04F" },
    { title: "MQL Goal", percentage: 4.1, value: "41", color: "#D1F04F" },
    { title: "SQL Goal", percentage: 3.7, value: "37", color: "#FFA726" },
    { title: "Opportunity Goal", percentage: 1.8, value: "18", color: "#FF7043" },
    { title: "Revenue Goal", percentage: 1.1, value: "11", color: "#FF7043" },
] : activeCompany === 6 ? [
    { title: "Lead Goal", percentage: 4.8, value: "48", color: "#D1F04F" },
    { title: "MQL Goal", percentage: 3.7, value: "37", color: "#D1F04F" },
    { title: "SQL Goal", percentage: 3.0, value: "30", color: "#FFA726" },
    { title: "Opportunity Goal", percentage: 1.3, value: "13", color: "#FF7043" },
    { title: "Revenue Goal", percentage: 1.0, value: "10", color: "#FF7043" },
] : activeCompany === 7 ? [
    { title: "Lead Goal", percentage: 23.6, value: "236", color: "#D1F04F" },
    { title: "MQL Goal", percentage: 17.6, value: "176", color: "#D1F04F" },
    { title: "SQL Goal", percentage: 14.7, value: "147", color: "#FFA726" },
    { title: "Opportunity Goal", percentage: 5.8, value: "58", color: "#FF7043" },
    { title: "Revenue Goal", percentage: 5.5, value: "55", color: "#FF7043" },
] : [
    { title: "Lead Goal", percentage: 10.7, value: "107", color: "#D1F04F" },
    { title: "MQL Goal", percentage: 8.4, value: "84", color: "#D1F04F" },
    { title: "SQL Goal", percentage: 6.0, value: "60", color: "#FFA726" },
    { title: "Opportunity Goal", percentage: 1.8, value: "18", color: "#FF7043" },
    { title: "Revenue Goal", percentage: 1.1, value: "11", color: "#FF7043" },
];
  const selectedData = dashboardTab === 1 ? pipelineData : pipelineDataSecondTab;
  return (
    <div className="flex flex-wrap justify-between p-6 gap-4">
      {selectedData.map((item, index) => (
        <div
          key={index}
          className={`bg-white shadow-md rounded-lg p-4 flex flex-col items-center ${dashboardTab === 1 ? "w-[23%]" : "w-[18%]"}`}
        >
          {/* Title */}
          <div className="text-[#8EA9D0] text-center">
            <h4 className="text-sm font-semibold">{item.title}</h4>
            <p className="text-xs">This Quarter</p>
          </div>

          {/* 3/4 Circle Progress Bar */}
          <div className="w-28 h-28 mt-4 relative">
            <CircularProgressbar
              value={item.percentage}
              text={`${item.percentage}%`}
              styles={buildStyles({
                strokeLinecap: "round", // Smooth edges
                textSize: "16px",
                pathTransitionDuration: 0.5,
                pathColor: item.color,
                textColor: "#000",
                trailColor: "#E0E0E0", // Background circle
                trailWidth: 10, // Make the trail thinner
                pathWidth: 10, // Thickness of the path
              })}
            />
          </div>

          {/* Value */}
          <div>
            <h2 className="text-2xl font-bold mt-4">{item.value}</h2>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PipelineDashboard;

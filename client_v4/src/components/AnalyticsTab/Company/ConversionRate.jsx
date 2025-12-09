import React from "react";
import { dropAtom, activeTabAtom } from "../../../store/atoms/AnalyticsAtoms";
import { useRecoilValue } from "recoil";
import { activeCompanyAtom } from "../../../store";

const ConversionRate = ({ rate, type, index }) => {
  const drop = useRecoilValue(dropAtom);
  const activeTab = useRecoilValue(activeTabAtom);
  const activeCompany = useRecoilValue(activeCompanyAtom);

  const renderDays = () => {
    if (activeTab === 4 && (drop === "Month" || drop === "Quarter")) {
      if (index === 0) {
        return "7 days";
      } else if (index === 1) {
        return "14 days";
      } else if ([2, 4].includes(index)) {
        return "3 days";
      } else if ([3, 5].includes(index)) {
        return "6 days";
      } else if (index === 6) {
        return "9 days";
      } else if (index === 7) {
        return "12 days";
      } else {
        return "5 days";
      }
    } else if (activeTab === 1) {
      // Channels
      switch (index) {
        case 0:
          return activeCompany === 0
            ? "3 days"
            : activeCompany === 1
            ? "8 days"
            : activeCompany === 2
            ? "14 days"
            : activeCompany === 3
            ? "2 days"
            : activeCompany === 4
            ? "7 days"
            : activeCompany === 5
            ? "12 days"
            : activeCompany === 6
            ? "9 days"
            : activeCompany === 7
            ? "4 days"
            : activeCompany === 8
            ? "1 day"
            : 206;
        case 1:
          return activeCompany === 0
            ? "8 days"
            : activeCompany === 1
            ? "15 days"
            : activeCompany === 2
            ? "23 days"
            : activeCompany === 3
            ? "12 days"
            : activeCompany === 4
            ? "19 days"
            : activeCompany === 5
            ? "7 days"
            : activeCompany === 6
            ? "30 days"
            : activeCompany === 7
            ? "5 days"
            : activeCompany === 8
            ? "27 days"
            : 125;
        case 2:
          return activeCompany === 0
            ? "14 days"
            : activeCompany === 1
            ? "35 days"
            : activeCompany === 2
            ? "48 days"
            : activeCompany === 3
            ? "27 days"
            : activeCompany === 4
            ? "62 days"
            : activeCompany === 5
            ? "19 days"
            : activeCompany === 6
            ? "56 days"
            : activeCompany === 7
            ? "22 days"
            : activeCompany === 8
            ? "41 days"
            : 112;
        case 3:
          return activeCompany === 0
            ? "14 days"
            : activeCompany === 1
            ? "25 days"
            : activeCompany === 2
            ? "33 days"
            : activeCompany === 3
            ? "46 days"
            : activeCompany === 4
            ? "58 days"
            : activeCompany === 5
            ? "72 days"
            : activeCompany === 6
            ? "81 days"
            : activeCompany === 7
            ? "90 days"
            : activeCompany === 8
            ? "67 days"
            : 37;
        case 4:
          return activeCompany === 0
            ? "8 days"
            : activeCompany === 1
            ? "15 days"
            : activeCompany === 2
            ? "22 days"
            : activeCompany === 3
            ? "34 days"
            : activeCompany === 4
            ? "45 days"
            : activeCompany === 5
            ? "50 days"
            : activeCompany === 6
            ? "60 days"
            : activeCompany === 7
            ? "28 days"
            : activeCompany === 8
            ? "19 days"
            : 25;

        case 5:
          return activeCompany === 0
            ? "30 days"
            : activeCompany === 1
            ? "45 days"
            : activeCompany === 2
            ? "60 days"
            : activeCompany === 3
            ? "85 days"
            : activeCompany === 4
            ? "100 days"
            : activeCompany === 5
            ? "125 days"
            : activeCompany === 6
            ? "150 days"
            : activeCompany === 7
            ? "180 days"
            : activeCompany === 8
            ? "140 days"
            : 17;

        case 6:
          return activeCompany === 0
            ? "180 days"
            : activeCompany === 1
            ? "240 days"
            : activeCompany === 2
            ? "300 days"
            : activeCompany === 3
            ? "360 days"
            : activeCompany === 4
            ? "420 days"
            : activeCompany === 5
            ? "480 days"
            : activeCompany === 6
            ? "500 days"
            : activeCompany === 7
            ? "545 days"
            : activeCompany === 8
            ? "400 days"
            : 11;

        case 7:
          return activeCompany === 0
            ? "180 days"
            : activeCompany === 1
            ? "200 days"
            : activeCompany === 2
            ? "220 days"
            : activeCompany === 3
            ? "250 days"
            : activeCompany === 4
            ? "275 days"
            : activeCompany === 5
            ? "300 days"
            : activeCompany === 6
            ? "325 days"
            : activeCompany === 7
            ? "350 days"
            : activeCompany === 8
            ? "365 days"
            : 5;
        default:
          return null;
      }
      
    } else {
      if (index === 0) {
        return "7 days";
      } else if (index === 1) {
        return "14 days";
      } else if ([2, 4].includes(index)) {
        return "30 days";
      } else if ([3, 5].includes(index)) {
        return "60 days";
      } else if (index === 6) {
        return "90 days";
      } else if (index === 7) {
        return "120 days";
      } else {
        return "5 days";
      }
    }
  };
  return (
    <>
      <div
        style={{
          width: "60px",
          height: "20px",
          backgroundColor: "rgba(209, 213, 219, 1)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "10px",
          position: "absolute",
          bottom: type === "rate" ? "-4.6rem" : "-7rem",
          left: "125%",
          transform: "translateX(-50%)",
        }}
      >
        {renderDays()}
      </div>
      <div
        style={{
          width: "60px",
          height: "20px",
          backgroundColor: "rgba(209, 213, 219, 1)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "10px",
          position: "absolute",
          bottom: type === "rate" ? "-1.25rem" : "-7rem",
          left: "125%",
          transform: "translateX(-50%) translateY(120%)",
        }}
      >
        {`${rate}${type === "rate" ? "%" : ""}`}
      </div>
    </>
  );
};

export default ConversionRate;

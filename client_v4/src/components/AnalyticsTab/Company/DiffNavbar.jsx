import { Typography } from "antd";
import { useRecoilState } from "recoil";
import { dashboardTabAtom } from "../../../store/atoms/AnalyticsAtoms";
import { useEffect } from "react";
import AgentCustomBtn from "../../AgentCustomBtn/AgentCustomBtn";

const { Title } = Typography;

const DiffNavbar = () => {
  const [activeTab, setActiveTab] = useRecoilState(dashboardTabAtom);

  useEffect(() => {
    setActiveTab(0);
  }, []);

  const tabs = [
    "Feed",
    "Attribution & ROAS",
    "Channel Performance",
    "Campaign Tracker",
  ];

  return (
    <>
      {/* Dynamic Heading */}
      {/* <Title level={5} className="text-gray-700 mb-2">
        {tabs?.[activeTab]}
      </Title> */}

      {/* Tabs */}
      <div className="flex w-full relative items-center justify-between">
        <div className="flex gap-8 items-center">
          {tabs?.map((tab, index) => (
            <div
              className={`flex flex-col items-center cursor-pointer ${
                activeTab === index ? "text-blue-500" : "text-black"
              }`}
              onClick={() => setActiveTab(index)}
            >
              <span className={`h5_Medium ${activeTab === index ? '!text-primary' : '!text-character'}`}>{tab}</span>
              {/* Highlight */}
              {activeTab === index && (
                <div className={`w-full h-[2px] mt-1 ${"bg-blue-500"}`}></div>
              )}
            </div>
          ))}
        </div>

        {/* <AgentCustomBtn onClick={null} otherClasses={"!w-fit ml-auto mr-36 !px-4 !py-1"}>
          Export
        </AgentCustomBtn> */}

        {/* Add Button */}
        {/* <div
          className="ml-auto cursor-default text-gray-500 hover:text-black"
          // onClick={() => alert('Add new functionality')}
        >
          +
        </div> */}
      </div>
    </>
  );
};

export default DiffNavbar;

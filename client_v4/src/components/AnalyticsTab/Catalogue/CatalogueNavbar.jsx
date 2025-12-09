import React from "react";
import {
  PartitionOutlined,
  MenuOutlined,
  TeamOutlined,
  ClockCircleFilled,
  EditFilled,
  SearchOutlined,
  CaretDownOutlined,
} from "@ant-design/icons";
import {
  activeTabAtom,
  dropAtom,
  channelDropAtom
} from "../../../store/atoms/AnalyticsAtoms.js";
import { useRecoilState, useSetRecoilState } from "recoil";
import { Dropdown } from "antd";
import { activeCompanyAtom, flashAtom } from "../../../store/index.js";

const CatalogueNavbar = () => {
  const channelItems = [
    {
      key: "0",
      label: (
        <div className="w-full" onClick={() => handleChannelDropdown("Channels", 0)}>
          All Channels
        </div>
      ),
    },
    {
      key: "1",
      label: (
        <div className="w-full" onClick={() => handleChannelDropdown("Direct", 1)}>
          Direct
        </div>
      ),
    },
    {
      key: "2",
      label: (
        <div className="w-full" onClick={() => handleChannelDropdown("Events", 2)} >
          Events
        </div>
      ),
    },
    {
      key: "3",
      label: (
        <div className="w-full" onClick={() => handleChannelDropdown("G2", 3)}>
          G2
        </div>
      ),
    },
    {
      key: "4",
      label: (
        <div className="w-full" onClick={() => handleChannelDropdown("Google Ads", 4)}>
          Google Ads
        </div>
      ),
    },
    {
      key: "5",
      label: (
        <div className="w-full" onClick={() => handleChannelDropdown("LinkedIn", 5)}>
          LinkedIn
        </div>
      ),
    },
    {
      key: "6",
      label: (
        <div className="w-full" onClick={() => handleChannelDropdown("Meta", 6)}>
          Meta
        </div>
      ),
    },
    {
      key: "7",
      label: (
        <div className="w-full" onClick={() => handleChannelDropdown("Organic", 7)}>
          Organic
        </div>
      ),
    },
    {
      key: "8",
      label: (
        <div className="w-full" onClick={() => handleChannelDropdown("Organic Search", 8)}>
          Organic Search
        </div>
      ),
    },
  ];
  const items = [
    {
      key: "1",
      label: (
        <div className="w-full" onClick={() => handleDropdown("Month")}>
          Month
        </div>
      ),
    },
    {
      key: "2",
      label: (
        <div className="w-full" onClick={() => handleDropdown("Quarter")}>
          Quarter
        </div>
      ),
    },
    // {
    //   key: "3",
    //   label: (
    //     <div className="w-full" onClick={() => handleDropdown("Year")}>
    //       Year
    //     </div>
    //   ),
    // },
  ];
  const handleChannelDropdown = (item, index) => {
    setActiveTab(1);
    setChannelDrop(item);
    setActiveCompany(index);
    setFlash(true);
  };
  const handleDropdown = (item) => {
    setActiveTab(4);
    setDrop(item);
  };
  const catalogueTabs = [
    {
      name: "All",
      component: "",
    },
    {
      name: "Channels",
      component: <PartitionOutlined />,
    },
    {
      name: "Segment",
      component: <MenuOutlined />,
    },
    {
      name: "Team",
      component: <TeamOutlined />,
    },
    {
      name: "Time Period",
      component: <ClockCircleFilled />,
    },
    // {
    //   name: "Metric",
    //   component: <SearchOutlined />,
    // },
    {
      name: "Edit Funnel",
      component: <EditFilled />,
    },
  ];
  const [activeTab, setActiveTab] = useRecoilState(activeTabAtom);
  const [drop, setDrop] = useRecoilState(dropAtom);
  const [channelDrop, setChannelDrop] = useRecoilState(channelDropAtom);
  const [activeCompany, setActiveCompany] = useRecoilState(activeCompanyAtom);
  const setFlash = useSetRecoilState(flashAtom);

  return (
    <div className="flex justify-between items-center px-10 pt-10">
{catalogueTabs.map((tab, index) =>
  index === 1 ? (
    <Dropdown
      menu={{
        items: channelItems,
      }}
    >
      <div
        key={index}
        className={`${
          activeTab === index
            ? "text-white bg-[#8EA9D0]"
            : "bg-[#E9EDF1] font-semibold"
        } flex justify-center items-center gap-1 border cursor-pointer ${
          index == catalogueTabs.length - 1
            ? "rounded-r-md"
            : "border-r-black"
        } ${index == 0 ? "rounded-l-md" : ""} px-2 py-1 text-sm flex-1`}
        onClick={() => setActiveTab(index)}
      >
        <div>{tab.component}</div>
        <div>{activeTab === index ? channelDrop : tab.name}</div>
        <CaretDownOutlined />
      </div>
    </Dropdown>
  ) : index === 4 ? (
    <Dropdown
      menu={{
        items, // Reference items array for "Time Period"
      }}
    >
      <div
        key={index}
        className={`${
          activeTab === index
            ? "text-white bg-[#8EA9D0]"
            : "bg-[#E9EDF1] font-semibold"
        } flex justify-center items-center gap-1 border cursor-pointer ${
          index == catalogueTabs.length - 1
            ? "rounded-r-md"
            : "border-r-black"
        } ${index == 0 ? "rounded-l-md" : ""} px-2 py-1 text-sm flex-1`}
        onClick={() => setActiveTab(index)}
      >
        <div>{tab.component}</div>
        <div>{activeTab === index ? drop : tab.name}</div>
        <CaretDownOutlined />
      </div>
    </Dropdown>
  ) : (
    <div
      key={index}
      className={`${
        activeTab === index
          ? "text-white bg-[#8EA9D0]"
          : "bg-[#E9EDF1] font-semibold"
      } flex justify-center items-center gap-1 border cursor-pointer ${
        index == catalogueTabs.length - 1
          ? "rounded-r-md"
          : "border-r-black"
      } ${index == 0 ? "rounded-l-md" : ""} px-2 py-1 text-sm flex-1`}
      onClick={() => setActiveTab(index)}
    >
      <div>{tab.component}</div>
      <div>{tab.name}</div>
    </div>
  )
)}

    </div>
  );
};

export default CatalogueNavbar;

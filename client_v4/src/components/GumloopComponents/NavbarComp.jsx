import React, { useState } from "react";
import PromptComp from "./PromptComp";
import SettingsComp from "./SettingsComp";

const NavbarComp = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    {
      name: "Prompts",
      comp: <PromptComp />,
    },
    {
      name: "Settings",
      comp: <SettingsComp />,
    },
  ];

  return (
    <div className="flex flex-col gap-2 w-full">
      <div className="flex w-full gap-0.5 mt-1 text-[10px]">
        {tabs.map((tab, index) => (
          <p
            key={index}
            onClick={() => setActiveTab(index)}
            className={`flex-1 px-4 cursor-pointer text-center ${
              activeTab !== index ? "bg-[#E9EDF1]" : "bg-[#2966BC] text-white"
            }`}
          >
            {tab.name}
          </p>
        ))}
      </div>
      {tabs[activeTab].comp}
    </div>
  );
};

export default NavbarComp;

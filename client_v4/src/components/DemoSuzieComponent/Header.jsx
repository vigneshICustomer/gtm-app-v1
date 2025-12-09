import React, { useEffect } from "react";

import { activeCopilotCompAtom } from "../../store/index.js";
import { useRecoilState } from "recoil";
import Dashboard from "../Dashboard/Dashboard.jsx";

const Header = () => {
  const [activeCopilotComp, setActiveCopilotComp] =
    useRecoilState(activeCopilotCompAtom);

  useEffect(() => {
    setActiveCopilotComp(0)
  }, [])

  const homeTabs = [
    {
      name: "Chat",
      //   component: <Explore />,
    },
    {
      name: "Discover",
      //   component: <Company />,
    },
    {
      name: "Files",
    //   component: <Chats />,
    },
    {
      name: "Reports",
    //   component: <Agents />,
    },
    {
        name: "Dashboard",
        component: <Dashboard />,
    },
  ];
  return (
    <div className="flex justify-between items-center pl-1 pr-4 pt-2">
      {homeTabs.map((tab, index) => (
        <div
          key={index}
          className={`${
            activeCopilotComp === index
              ? "text-white bg-[#E07E65]"
              : "bg-gray-300 font-semibold"
          } flex justify-center items-center border ${
            index === homeTabs.length - 1 ? "rounded-r-md" : "border-r-black"
          } ${
            index === 0 ? "rounded-l-md" : ""
          } px-2 py-1 text-sm cursor-pointer flex-1`}
          onClick={() => setActiveCopilotComp(index)}
        >
          {tab.name}
        </div>
      ))}
    </div>
  );
};

export default Header;

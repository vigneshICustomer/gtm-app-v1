import React, { useEffect } from "react";
import { useRecoilState } from "recoil";
import { activeHomeAtom } from "../../store";
import Explore from "../../components/HomeTabs/Explore/Explore";
import Chats from "../../components/HomeTabs/Chats/Chats";
import Agents from "../../components/HomeTabs/Agents/Agents";
import Catalogue from "../../components/HomeTabs/Catalogue/Catalogue";
import Projects from "../../components/HomeTabs/Projects/Projects";
import Dashboard from "../../components/HomeTabs/Dashboard/Dashboard";
import Company from "../../components/AnalyticsTab/Company/Company";

const Home = () => {
  const [activeHomeComp, setActiveHomeComp] = useRecoilState(activeHomeAtom);

  useEffect(() => {
    setActiveHomeComp(0);
  }, []);

  const homeTabs = [
    {
      name: "Explore",
      component: <Explore />,
    },
    {
      name: "Company Dashboard",
      component: <Company />,
    },
    // {
    //   name: "Your Chats",
    //   component: <Chats />,
    // },
    // {
    //   name: "Your Live Agents",
    //   component: <Agents />,
    // },
    // {
    //   name: "Your Catalogue",
    //   component: <Catalogue />,
    // },
    // {
    //   name: "Your Projects",
    //   component: <Projects />,
    // },
    // {
    //   name: "Your Dashboard",
    //   component: <Dashboard />,
    // },
  ];
  return (
    <div>
      <div className="flex justify-start items-center pl-1 pr-4 pt-2 border-b border-gray-300">
        {homeTabs.map((tab, index) => (
          <div
            key={index}
            className={`${
              activeHomeComp === index
                ? "text-[#2966BC] border-b-2 border-[#2966BC]"
                : "text-gray-600"
            } px-4 py-2 text-sm cursor-pointer`}
            onClick={() => setActiveHomeComp(index)}
          >
            {tab.name}
          </div>
        ))}
      </div>
      <div className="h-[80vh] w-full pl-1 pr-4">
        {homeTabs[activeHomeComp].component}
      </div>
    </div>
  );
};

export default Home;

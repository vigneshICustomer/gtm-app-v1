import React from 'react';
import { useRecoilState, useRecoilValue } from 'recoil';
import { Typography } from 'antd';
import { b2cAtom, dashboardTabAtom } from '../../../store/atoms/AnalyticsAtoms';
import DiffNavbar from './DiffNavbar';

const { Title } = Typography;

const DashboardTab = () => {
  const [activeTab, setActiveTab] = useRecoilState(dashboardTabAtom);
  const b2c = useRecoilValue(b2cAtom);

  return (
    <div className="flex flex-col items-start px-10 py-2 mt-1 border-b border-gray-300">
      {b2c ? <DiffNavbar /> : (
        <>
          {/* Dynamic Heading */}
          <Title level={5} className="text-gray-700 mb-2">
            {activeTab === 0 ? "Revenue Dashboard" : 'Marketing Attribution'}
          </Title>

          {/* Tabs */}
          <div className="flex w-full relative">
            {/* Tab 1 */}
            <div
              className={`flex flex-col items-center mr-8 cursor-pointer ${
                activeTab === 0 ? 'text-blue-500' : 'text-black'
              }`}
              onClick={() => setActiveTab(0)}
            >
              <span className="font-medium">Revenue Dashboard</span>
              {/* Highlight */}
              {
    activeTab === 0 &&
              <div
                className={`w-full h-[2px] mt-1 ${
                  'bg-blue-500'
                }`}
              ></div>
              }
            </div>

            {/* Tab 2 */}
            <div
              className={`flex flex-col items-center cursor-pointer ${
                activeTab === 1 ? 'text-blue-500' : 'text-black'
              }`}
              onClick={() => setActiveTab(1)}
            >
              <span className="font-medium">Attribution Dashboard</span>
              {/* Highlight */}
              {
            activeTab === 1 &&
              <div
                className={`w-full h-[2px] mt-1 ${
                  'bg-blue-500'
                }`}
              ></div>
              }
            </div>

            {/* Add Button */}
            <div
              className="ml-auto cursor-default text-gray-500 hover:text-black"
              // onClick={() => alert('Add new functionality')}
            >
              +
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default DashboardTab;

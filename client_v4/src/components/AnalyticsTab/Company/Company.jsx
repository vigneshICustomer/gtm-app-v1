import React, { useEffect, useState } from 'react';
import CatalogueNavbar from '../Catalogue/CatalogueNavbar';
import CompanyDashboard from './CompanyDashboard';
import CompanyBoundNavbar from './CompanyBoundNavbar';
import { activeTabAtom, b2cAtom, dashboardTabAtom } from '../../../store/atoms/AnalyticsAtoms';
import { useRecoilState, useRecoilValue } from 'recoil';
import { Typography } from 'antd';
import PipelineDashboard from './PipelineDashboard';
import ConversionGraph from './CRblock';
import TimeGraph from './DTblock';
import BowtieTabular from './BowtieTabular';
import DashboardTab from './DashboardTab';
import RevenueTrend from './RevenueTrend';
import MarketingFunnelTable from './MarketingFunnel';
import AttributionChart from './AttributionChart';
import ChannelPerformanceGraph from './ChannelPerformance';
import OptimizationGoals from './OptimizationGoals';
import MlDrivenInsights from './mlDrivenInsights';
import CombinedTable from './CombinedTable';
import AttributionTable from './AttributionTable';
import { jwtDecode } from 'jwt-decode';
import Dashboard from './Dashboard';
import { loginToken } from '../../../store/atoms/AuthUserAtoms';

const { Title } = Typography;

const Company = () => {
  const activeTab = useRecoilValue(activeTabAtom);
  const dashboardTab = useRecoilValue(dashboardTabAtom);
  const jwtToken = useRecoilValue(loginToken)

  const [b2c, setB2c] = useRecoilState(b2cAtom);

  useEffect(() => {
    const user =  jwtDecode(jwtToken)
    if (user) {
      console.log({user})
      if (user?.email === "tenant@b2c.com") {
        setB2c(true)
      } else {
        setB2c(false)
      }
    }
  }, [])

  return (
    <div>
      <div className='fixed z-50 bg-white w-[94%]'>
        {/* <header className="text-[#8EA9D0]">
          <Title style={{ fontSize: '18px', marginLeft: '20px' }} className="mb-0 mt-2" level={5} type="secondary">
            GTM Observability for the company’s full funnel
          </Title>
        </header> */}
        <DashboardTab />
      </div>
      <div className='w-full pt-12'>
        {b2c ? <Dashboard />: (
          <>
            <CatalogueNavbar />
            {[2, 3, 4].includes(activeTab) && <CompanyBoundNavbar />}
            <PipelineDashboard />
            <CompanyDashboard />
            (
            <>
              <div className="flex justify-center ml-[5%] gap-4 w-[90%]">
                <ConversionGraph />
                <TimeGraph />
              </div>
              <div className="w-[90%] ml-[5%]">
                {dashboardTab === 0 ?
                <BowtieTabular /> :
                <>
                <RevenueTrend />
                <MarketingFunnelTable />
                <AttributionChart />
                {/* <CombinedTable /> */}
                <AttributionTable />
                <ChannelPerformanceGraph />
                <OptimizationGoals />
                <MlDrivenInsights />
                </>
                }
              </div>
              <div className="h-[35px]"></div>
            </>
          )
          </>
        )}
      </div>
    </div>
  );
};

export default Company;
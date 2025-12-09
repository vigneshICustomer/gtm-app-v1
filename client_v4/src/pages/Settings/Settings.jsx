import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import './Settings.css';
import Workspace from '../../components/Tabs/WorkspaceTab/Workspace';
import OrganizationTab from '../../components/Tabs/OrganizationTab/OrganizationTab';
import UserTab from '../../components/Tabs/UserTab/UserTab';
import InviteTab from '../../components/Tabs/InviteTab/InviteTab';
import ManageTab from '../../components/Tabs/ManageTab/ManageTab';
import ChromeExtension from '../../components/Tabs/ChromeExtension/ChromeExtension';
import SlackNotification from '../../components/Tabs/SlackNotification/SlackNotification';
import DataManager from '../../components/Tabs/DataManager/DataManager';
import { GetUserSetting } from '../../services/Settings';
import { jwtDecode } from 'jwt-decode';
import { Button, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { saveMailchimpToken } from '../../services/integrationServices';
import secureLocalStorage from "react-secure-storage";
import EnrichTemplates from '../../components/Tabs/EnrichTemplates/EnrichTemplates';
import LLM from '../../components/Tabs/DataManager/LLM';
import APIkey from '../../components/Tabs/DataManager/APIkey';
import { useRecoilValue } from 'recoil';
import { authUserAtom } from '../../store/atoms/AuthUserAtoms';
import Live from '../Live/Live';

const Settings = ({ setWorkToRev, darkMode }) => {
  const location = useLocation();
  
  const authUser = useRecoilValue(authUserAtom);
  
  const user =authUser
  const storedConnected = secureLocalStorage.getItem('SlackConnected');
  const [connected, setConnected] = useState(storedConnected ? JSON.parse(storedConnected) : false);
 

  const allTabs = [
    { id: 1, label: 'Organization' },
    { id: 2, label: 'My Account' },
    { id: 3, label: 'Manage Members' },
    // { id: 4, label: 'Manage Plan' },
    // { id: 5, label: ['Chrome Extension Settings', 'Destination'] },
    // { id: 6, label: ['Slack Notifications', 'Connect Your Slack Workspace To Get Notified About New Leads', 'Disconnect Your Slack Workspace To Stop Notifications'] },
    { id: 7, label: 'Data Manager' },
    { id: 8, label: 'Enrich Templates' },
    { id: 9, label: 'LLM' },
    // { id: 10, label: 'API Key' },
    {id : 11, label : 'Live'}
  ];

  // Filter tabs based on role
  const filteredTabs = allTabs.filter(tab => {
    if (authUser.role === 'Admin') {
      return true;
    } else {
      return tab.id === 2;
    }
    return true;
  });

  const [activeTab, setActiveTab] = useState(filteredTabs[0]?.id || 1);
  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
  }

  // Check if pathname includes "bio-oracle"
  const showChromeExtensionTab = !location.pathname.includes("bio-oracle");

  useEffect(() => {
    // Define an async function to handle the API call
    const checkAndSaveToken = async () => {
      const queryParams = new URLSearchParams(location.search);
      const code = queryParams.get('code');
      const gbq_success = queryParams.get('gbq_success');
      if (code) {
        try {
          const response = await saveMailchimpToken({ code });
          message.success(response?.data?.message || "Mailchimp connection in progress");
        } catch (error) {
          message.error("There was some error in connecting MailChimp");
        }
      }

      if (gbq_success) {
        if (gbq_success === 'true') {
          message.success("Google Big Query Integration successful");
        } else {
          message.error("There was some error in connecting Google Big Query");
        }
      }
    };

    checkAndSaveToken();
  }, [location.search]);

  return (
    <div className={`settings-container ${darkMode ? "dark-theme" : ""}`}>
      <div className='tab-container'>
        <div className='settings-tab-container'>
          {filteredTabs.map((tab) => {
            if (tab.id === 5 && !showChromeExtensionTab) {
              return null;
            }
            return (
              <div
                key={tab.id}
                className={`tabs ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => handleTabClick(tab.id)}
              >
                {tab.id === 5 || tab.id === 6 ? tab.label[0] : tab.label}
              </div>
            );
          })}
        </div>
      </div>

      <div className={`${activeTab !== 7 && activeTab !== 8 && activeTab !== 9 && activeTab !== 10 && activeTab !== 11 && "settings-header"} ${darkMode ? "dark-theme" : ""}`}>
        {activeTab !== 0 && activeTab !== 5 && activeTab !== 6 && activeTab !== 7 && activeTab !== 8 && activeTab !== 9 && activeTab !== 10 && activeTab !== 11 && filteredTabs.find((tab) => tab.id === activeTab).label}
        {activeTab === 5 && filteredTabs.find((tab) => tab.id === 5).label[1]}
        {activeTab === 6 && (!connected ? filteredTabs.find((tab) => tab.id === 6).label[1] : filteredTabs.find((tab) => tab.id === 6).label[2])}
        {activeTab === 4 &&
          <>
            <span className='plan-credit-text'>(Remaining Credit: </span>
            <span className='plan-credit-text'>2 Credit</span>
            <span className='plan-credit-text'>)</span>
          </>
        }
      </div>

      <form className={`${activeTab !== 7 && activeTab !== 8 && activeTab !== 9 && activeTab !== 10 && activeTab !== 11 && "settings-form"}`}>
        {activeTab === 1 && <OrganizationTab GetUserSetting={GetUserSetting} />}
        {activeTab === 2 && <UserTab GetUserSetting={GetUserSetting} />}
        {activeTab === 3 && <InviteTab />}
        {activeTab === 4 && <ManageTab GetUserSetting={GetUserSetting} />}
        {activeTab === 5 && showChromeExtensionTab && <ChromeExtension />}
        {activeTab === 6 && <SlackNotification connected={connected} setConnected={setConnected} />}
        {activeTab === 7 && <DataManager />}
        {activeTab === 8 && <EnrichTemplates />}
        {activeTab === 9 && <LLM />}
        {/* {activeTab === 10 && <APIkey />} */}
        {activeTab === 11 && <Live />}
      </form>

    </div>
  );
}

export default Settings;

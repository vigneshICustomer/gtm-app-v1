import { Row, Col, Modal, message } from "antd";
import { useState, useEffect } from "react";
import { SyncOutlined } from "@ant-design/icons";
import "./GridItem.css"
import { jwtDecode } from "jwt-decode";
import { getTenant } from "../../services/generateListService";
import { airbyteDisconnection, airbyteSync } from "../../services/airbyteServices"
import secureLocalStorage from "react-secure-storage";
import { createSlackChannel, deleteSlackIntegration } from "../../services/slackIntegrationService";
import { useLocation } from 'react-router-dom'
import { useRecoilValue } from "recoil";
import { integrationStatusAtom } from "../../store/atoms/IntegrationAtoms";
import { authUserAtom } from "../../store/atoms/AuthUserAtoms";
export const GridItem = ({ id, logo, name, description, redirect_uri, status, slackChannel, setSlackChannel, disabled }) => {
  const connectedApps = useRecoilValue(integrationStatusAtom)
  const location = useLocation();
  let { pathname } = location;
  pathname = pathname?.replaceAll("/integration", "")
  const [isModalOpen, setIsModalOpen] = useState(null);
  const userDetails = useRecoilValue(authUserAtom)
  const storedConnected = secureLocalStorage.getItem('SlackConnected');
  const [connected, setConnected] = useState(storedConnected ? JSON.parse(storedConnected) : false);

  const authUser = useRecoilValue(authUserAtom)
  // const handleSlackDisconnect = async () => {
  //   const data = {
  //     userid: jwtDecode(localStorage.getItem('loginToken').replace(import.meta.env.VITE_TOKEN_PASSCODE, '')).id
  //   }
  //   let response = await deleteSlackIntegration(data);
  //   if (response.status == 200) {
  //     message.success("Slack disconnected successfully")
  //     setTimeout(() => {
  //       const reloadURL = window.location.href.split('?')
  //       window.location.href = reloadURL[0]
  //       window.location.reload()
  //     }, 500);
  //   }
  // }
  const slackButton = async () => {
    if(!slackChannel) {
      let response = await createSlackChannel({channelName: 'ic_' + userDetails.organisation_name.split('.')[0] + '_support'});
      if (response.data.status == 'success') {
        message.success(response.data.message)
        setSlackChannel(response.data.data)
      }
      else{
        message.error(response.data.message)
      }
    } else {
      let response = await deleteSlackIntegration({channelId: slackChannel.channel_id});
      if (response.data.status == 'success') {
        message.success(response.data.message)
        setSlackChannel(response.data.data)
      }
      else{
        message.error(response.data.message)
      }
    }
  }
  const showModal = async () => {
    if(name == "Salesforce" || name == "Hubspot" || name == "Salesloft" || name == "Outreach" || name=="Google Calendar"){
      if(!connectedApps.includes(name)){
        const uri = redirect_uri+'&path='+pathname
        window.location.href = uri
      } 
      else {
        disconnectAirbyte()
      }
    }
    else{
      message.info("Please contact info@gtmcopilot.com")
    }

  };
  const disconnectAirbyte = async () => {
    const data = {
        user_id: authUser.user_id,
        user_name: authUser.username?.replace("|", " "),
        integration_name: name
    };
    let response = await airbyteDisconnection(data);
    // console.log(response);
    if (response.status == 200) {
      message.success(name+" disconnected successfully")
      setTimeout(() => {
        const reloadURL = window.location.href.split('?')
        window.location.href = reloadURL[0]
        window.location.reload()
      }, 500);
    }
  };
  // const getTenantID = async () => {
  //   const data = {
  //     tenant_name: jwtDecode(localStorage.getItem('loginToken').replace(import.meta.env.VITE_TOKEN_PASSCODE, '')).organization_domain,
  //   };
  //   let response = await getTenant(data);
  //   // console.log(response);
  //   if (response.status == 200) {
  //     // settenant_id(response.data?.data.tenantid);
  //     localStorage.setItem('tenant_id', response.data?.data.tenantid)
  //     // console.log(response, "responseeeeeeee", tenant_id)
  //   }
  // };
  const syncAirbyte = async () => {
    let slackToken = secureLocalStorage.getItem("SlackToken");
    if (!slackToken) {
      slackToken = "";
    }
    const data = {
        userid: authUser.user_id,
        username: authUser.username?.replace("|", " "),
        tenantname: authUser.organization_name,
        tenantid: localStorage.getItem('tenant_id'),
        emailid: authUser.email,
        source_name: name,
        slackToken: slackToken
    };
    let response = await airbyteSync(data);
    // console.log(response);
    if (response.status == 200) {
      message.success(name+" synced successfully")
    }
  };
  // useEffect(() => {
  //   getTenantID();
  // }, []);
  useEffect(() => {
    secureLocalStorage.setItem("SlackConnected", connected);
  }, [connected])

  return (
    <div className={`grid-card ${disabled ? 'opacity-50' : ''}`}>
        <div className="card-top">
          <img src={logo} alt="logo" className="integration-logo" />
          <h4>{name}</h4>
        </div>
        {((name === 'Slack' && !slackChannel) || name !== 'Slack') ? <p>{description}</p> : <p>{userDetails.email == slackChannel?.created_by ? `You've already connected to slack.` : `Slack is already connected by ${slackChannel?.created_by}. Please contact them to add you to the channel.`}</p>}
        {!connectedApps.includes(name) && name !== 'Slack' &&
          <button 
            className={`mt-4 ${disabled ? 'opacity-50 pointer-events-none' : ''}`} 
            onClick={!disabled ? showModal : undefined}
            disabled={disabled}
          >
            {status}
          </button>
        }
        { name === 'Slack' &&
          <button 
            className={`mt-4 ${disabled ? 'opacity-50 pointer-events-none' : ''}`} 
            onClick={!disabled ? (e) => (e.preventDefault(), slackButton()) : undefined}
            disabled={disabled}
          >
            {!slackChannel ? status : 'Disconnect'}
          </button>
        }
        <div className="connectedApps mt-2">
          {connectedApps.includes(name) && 
            <>
            <button 
              className={`sync-button ${disabled ? 'opacity-50 pointer-events-none' : ''}`} 
              onClick={!disabled ? syncAirbyte : undefined}
              disabled={disabled}
            >
              <SyncOutlined style={{fontSize: "1.1rem"}} />
            </button>
            <button 
              className={disabled ? 'opacity-50 pointer-events-none' : ''} 
              onClick={!disabled ? showModal : undefined}
              disabled={disabled}
            >
              {'Disconnect'}
            </button>
            </>
          }
        </div>
    </div>
  );
};

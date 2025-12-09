import { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useSetRecoilState, useRecoilValue, useRecoilState } from "recoil";
import { message, Button } from "antd";
import { jwtDecode } from 'jwt-decode';

// Icons
import {
  FieldTimeOutlined,
  LineChartOutlined,
  RobotOutlined,
  CaretDownOutlined,
  SettingOutlined,
  MessageOutlined,
  TeamOutlined,
  HomeOutlined,
  PlusOutlined
} from "@ant-design/icons";

// Assets
import logoWOname from './../../../assets/images/logoWOname.png';
import gtmLogo from './../../../assets/images/gtmCopilotname.svg';

// Components
import ChatWindow from "../../CopilotComponents/ChatWindow";
import InputBox from "../../CopilotComponents/InputBox";
import InputBoxToast from "../../ToastComponents/InputBoxToast";
import ChatWindowToast from "../../ToastComponents/ChatWindow";
import ChatWindowGumloop from "../../GumloopComponents/ChatWindowGumloop";
import InputBoxGumloop from "../../GumloopComponents/InputBoxGumloop";
import AssistantInputBox from "../../AssistantComponent/AssistantInputBox/AssistantInputBox";
import AssistantChatWindow from "../../AssistantComponent/AssistantChatWindow/AssistantChatWindow";
import ImgToComponent from "../../ImgToComponent/ImgToComponent.jsx";

// Services
import { getRemainingCredits } from "../../../services/InsightsServices";

// Store
import {
  copilotChatArrayAtom,
  toastChatArrayAtom,
  activeSessionAtom,
  assistantFocusAtom,
  fileListAtom,
  reportListAtom,
  extendedChatAtom
} from "../../../store";
import { integrationStatusAtom } from "../../../store/atoms/IntegrationAtoms";
import { initialPageAtom } from "../../../store/atoms/ProjectsAtoms";
import { initialAgentPageAtom } from "../../../store/atoms/AgentsAtoms";
import { sideNavContentAtom, chatModeAtom } from "../../../store/atoms/MainAtoms";
import { authUserAtom, loginToken } from "../../../store/atoms/AuthUserAtoms";

// Config
import { getAllowedMenuItems, MENU_CONFIG, FOOTER_CONFIG, getFooterConfig } from '../../../config/menuConfig';

// Styles
import "./Sidenav.css";

function Sidenav({ collapsed, siderWidth }) {
  // Recoil States
  const [activeSession, setActiveSession] = useRecoilState(activeSessionAtom);
  const [assistantFocus, setAssistantFocus] = useRecoilState(assistantFocusAtom);
  const [fileList, setFileList] = useRecoilState(fileListAtom);
  const [reportList, setReportList] = useRecoilState(reportListAtom);
  const [sideNavContent, setSideNavContent] = useRecoilState(sideNavContentAtom);
  const [toastChatArray, setToastChatArray] = useRecoilState(toastChatArrayAtom);
  
  const chatMode = useRecoilValue(chatModeAtom);
  const extendChat = useRecoilValue(extendedChatAtom);
  const authUser = useRecoilValue(authUserAtom);
  const jwtToken = useRecoilValue(loginToken);
  
  const setChatArray = useSetRecoilState(copilotChatArrayAtom);
  const setInitialAgentPage = useSetRecoilState(initialAgentPageAtom);

  // Local States
  const [chatDropdownOpened, setChatDropdownOpened] = useState(false);
  const [focusValue, setFocusValue] = useState("");
  const [credits, setCredits] = useState(0);
  const [allowedMenuItems, setAllowedMenuItems] = useState([]);
  const [footerConfig, setFooterConfig] = useState({ showInfo: false });

  // Router
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (jwtToken) {
      const decodedToken = jwtDecode(jwtToken);
      const domain = decodedToken.organization_domain;
      setAllowedMenuItems(getAllowedMenuItems(domain));
      setFooterConfig(getFooterConfig(domain));
      fetchCredits(decodedToken.id);
    }
  }, [jwtToken]);

  const handleNewChatClick = () => {
    const defaultSuggestions = authUser?.email === "tenant@b2c.com"
      ? [
          "Monthly Sales by RFV segment for last 12 months",
          "Count of new Customers every month for last 12 months",
          "Distribution of active customers by churn score",
        ]
      : [
          "Filter companies in the technology sector with a revenue between $50 million and $100 million",
          "Show companies in the aerospace sector with more than 10,000 employees",
          "Show me the lost opportunities in previous quarter",
        ];

    const resetChat = () => {
      localStorage.removeItem("session_id");
      localStorage.removeItem("tableName");
    };

    if (pathname === "/assistant") {
      navigate(`assistant`, { replace: true });
      setActiveSession(null);
      setAssistantFocus("master");
      setFileList([]);
      setReportList([]);
      resetChat();
      setChatArray([{
        answer: "Hi this is ADA, your personal assistant. How can I help you today?",
        suggestions: defaultSuggestions
      }]);
    } else if (pathname === "/toast") {
      resetChat();
      setToastChatArray([{
        answer: "Hi I am ADA, for this demo we have picked 121 Toast customer in Boston and built a knowledge graph based on public data ONLY",
        suggestions: [
          "What data was captured for this POC",
          "Data Source for this POC",
          "Monitoring"
        ]
      }]);
    } else {
      const path = localStorage.getItem("path");
      if (path === "assistant" || path === "ttyd-advanced") {
        resetChat();
        navigate(`/${path}`);
        setChatArray([{
          answer: "Hi this is ADA, your personal assistant. How can I help you today?",
          suggestions: defaultSuggestions
        }]);
      } else {
        navigate("/toast");
        resetChat();
        setToastChatArray([{
          answer: "Hi I am ADA, for this demo we have picked 121 Toast customer in Boston and built a knowledge graph based on public data ONLY",
          suggestions: [
            "What data was captured for this POC",
            "Data Source for this POC",
            "Monitoring"
          ]
        }]);
      }
    }
  };

  const handleNavContentClick = (value) => {
    if (chatMode === 0 && !extendChat) {
      message.info("You're already viewing the chat in full screen mode.");
    } else {
      setSideNavContent(value);
    }
  };

  useEffect(() => {
    if (assistantFocus === "master") {
      setFocusValue("Master DB");
    } else {
      const matchedReport = reportList.find(report => report.tableName === assistantFocus);
      const matchedFile = fileList.find(file => file.tableName === assistantFocus);
      setFocusValue(matchedReport?.filename || matchedFile?.filename || null);
    }
  }, [assistantFocus, reportList, fileList]);

  const fetchCredits = async (userId) => {
    try {
      const response = await getRemainingCredits({ user_id: userId });
      if (response?.data?.credits !== credits) {
        setCredits(response.data.credits);
      }
    } catch (error) {
      console.error("Error fetching credits:", error);
    }
  };

  // Disabled polling to reduce backend load
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     const token = jwtToken;
  //     if (token) {
  //       const decodedToken = jwtDecode(token);
  //       fetchCredits(decodedToken.id);
  //     }
  //   }, 4000);

  //   return () => clearInterval(interval);
  // }, [credits, jwtToken]);

  const getIcon = (iconName, path) => {
    const iconProps = { 
      style: { fontSize: "15px", color: pathname.includes(path) ? "#2966BC" : "black" }
    };

    switch (iconName) {
      case 'HomeOutlined':
        return <HomeOutlined {...iconProps} />;
      case 'MessageOutlined':
        return <MessageOutlined {...iconProps} />;
      case 'RobotOutlined':
        return <RobotOutlined {...iconProps} />;
      case 'TeamOutlined':
        return <TeamOutlined {...iconProps} />;
      case 'LineChartOutlined':
        return <LineChartOutlined {...iconProps} />;
      case 'ImgToComponent':
        return <ImgToComponent size={18} color={pathname.includes(path) ? "#2966BC" : "black"} />;
      case 'FieldTimeOutlined':
        return <FieldTimeOutlined {...iconProps} />;
      case 'PlusOutlined':
        return <PlusOutlined {...iconProps} />;
      case 'SettingOutlined':
        return <SettingOutlined {...iconProps} />;
      default:
        return null;
    }
  };

  const renderMenuItem = (itemKey) => {
    const config = MENU_CONFIG[itemKey];
    if (!config) return null;

    const icon = getIcon(config.icon, config.path);
    const onClick = itemKey === 'assistant' 
      ? () => localStorage.getItem("path") === "toast" ? navigate('/toast') : 
          localStorage.getItem("path") === "assistant" ? navigate('/assistant') : 
          navigate('/ttyd-advanced')
      : itemKey === 'agents'
      ? () => { navigate(config.path); setInitialAgentPage(true) }
      : () => navigate(config.path);

    return (
      <div key={itemKey}>
        <div className="flex justify-start">
          <div
            className={`${pathname.includes(config.path) ? "selectedOption bg-even-light-primary" : "hover:bg-gray-200"} 
              px-4 py-2 text-grey cursor-pointer w-full transition duration-300 ease-in-out ${collapsed && 'ml-2.5'}`}
            style={{ borderRadius: "0px", display: "flex", alignItems: "center", gap: 4, fontWeight: "600" }}
            onClick={onClick}
          >
            <div className={`inline-flex ${!collapsed && 'mr-2'} items-center justify-center w-[1.75rem] h-[1.75rem] rounded-full`}>
              {icon}
            </div>
            {!collapsed && (
              <>
                <span className="new-chat-label" style={{ fontSize: "14px" }}>{config.label}</span>
                {config.hasDropdown && (
                  <div className="w-[10%]" onClick={(e) => { e.stopPropagation(); setChatDropdownOpened(!chatDropdownOpened) }}>
                    <CaretDownOutlined className="pt-0.5" style={{ fontSize: "12px" }} />
                  </div>
                )}
              </>
            )}
          </div>
        </div>
        {config.hasDropdown && chatDropdownOpened && (
          <div className="bg-[#E9EDF1] w-full">
            {config.dropdownItems.map(item => (
              <div key={item.label} className="flex pl-6 justify-start">
                <div
                  className="hover:bg-gray-200 px-4 py-2 text-grey cursor-pointer w-full transition duration-300 ease-in-out"
                  style={{ borderRadius: "0px", display: "flex", alignItems: "center", gap: 4, fontWeight: "600" }}
                  onClick={item.action === 'newChat' ? handleNewChatClick : () => navigate(item.path)}
                >
                  <div className="w-[90%] items-center flex gap-1">
                    <div className="inline-flex mr-2 items-center justify-center w-[1.75rem] h-[1.75rem] rounded-full">
                      {getIcon(item.icon)}
                    </div>
                    <span className="new-chat-label" style={{ fontSize: "14px" }}>{item.label}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderFooterInfo = () => {
    const { sections } = FOOTER_CONFIG.info;
    return sections.map((section, index) => (
      <div key={section.type}>
        {index > 0 && <hr className="my-2" />}
        <div className={`${section.type === 'connect' ? 'flex flex-col items-start' : ''} mx-[10px] gap-2`}>
          <div className="w-full bg-gray-50 rounded-md p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">{section.title}</span>
              {section.type === 'connect' && (
                <Button type="primary" size="small" className="bg-blue-600">
                  {section.buttonText}
                </Button>
              )}
              {section.type === 'trial' && (
                <span className="text-xs text-green-600">{section.status}</span>
              )}
            </div>
            {section.showCredits && (
              <div className="flex items-center justify-between">
                <span className="text-sm">Credits Used</span>
                <span className="text-sm font-medium">{credits}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    ));
  };

  return (
    <div className="flex flex-col justify-between h-full border-r border-solid border-slate-300">
      <div>
        {/* Logo */}
        <div className={`px-2 flex flex-col justify-center mt-4 mb-4 w-full`}>
          <div className="flex justify-center">
            <img 
              src={collapsed ? logoWOname : gtmLogo} 
              alt="logo" 
              className={`h-[50%] ${collapsed ? "w-[45px]" : "w-[120px]"}`} 
            />
          </div>
        </div>

        {/* Navigation Tabs */}
        {!collapsed && (
          <div className="flex mb-4 justify-center gap-1">
            {['Menu', 'Chat'].map((tab, index) => (
              <div
                key={tab}
                className="px-2 py-1 rounded cursor-pointer hover:bg-gray-200 transition duration-300 ease-in-out"
                style={{
                  borderBottom: (sideNavContent === index || (sideNavContent?.[0] === 0 && index === 0)) ? '1px solid #2966BC' : '#fff',
                  width: "35%",
                  display: "flex",
                  justifyContent: "space-around",
                  fontWeight: "500",
                  fontSize: "12px"
                }}
                onClick={() => handleNavContentClick(index)}
              >
                <span className="new-chat-label">{tab}</span>
              </div>
            ))}
          </div>
        )}

        {/* Content */}
        {(sideNavContent === 0 || sideNavContent?.[0] === 0) ? (
          <div>
            {allowedMenuItems.map(itemKey => renderMenuItem(itemKey))}
          </div>
        ) : (
          <>
            {/* Chat Focus Banner */}
            {focusValue && (
              <div className="flex justify-center px-4">
                <span className="text-center border border-gray-300 rounded-lg py-1 px-1 bg-gray-100 shadow-sm">
                  Your chat focus is set to <strong>{focusValue}</strong>
                </span>
              </div>
            )}
            
            {/* Chat Window */}
            <div className="h-[80vh]">
              {localStorage.getItem("path") === "assistant" || localStorage.getItem("path") === "ttyd-advanced" ? (
                <ChatWindow />
              ) : localStorage.getItem("path") === "toast" ? (
                <ChatWindowToast />
              ) : pathname === "/assistant_v2" ? (
                <AssistantChatWindow />
              ) : (
                <ChatWindowGumloop />
              )}
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      {!collapsed && (
        <div className="text-center">
          {(sideNavContent === 0 || sideNavContent?.[0] === 0) ? (
            <>
              <hr />
              {footerConfig.showInfo && renderFooterInfo()}
              <hr />
              <div onClick={() => navigate(FOOTER_CONFIG.settings.path)} className="flex justify-start mx-[10px]">
                <div className="hover:bg-gray-200 px-4 py-2 text-grey cursor-pointer w-full transition duration-300 ease-in-out"
                  style={{ borderRadius: "0px", display: "flex", alignItems: "center", gap: 4, fontWeight: "600" }}>
                  {getIcon(FOOTER_CONFIG.settings.icon)}
                  <span className="new-chat-label" style={{ fontSize: "12px" }}>{FOOTER_CONFIG.settings.label}</span>
                </div>
              </div>
            </>
          ) : (
            <div className={`bg-[#2966BC] w-[${siderWidth}] fixed bottom-0`}>
              {localStorage.getItem("path") === "assistant" || localStorage.getItem("path") === "ttyd-advanced" ? (
                <InputBox siderWidth={siderWidth} />
              ) : localStorage.getItem("path") === "toast" ? (
                <InputBoxToast siderWidth={siderWidth} />
              ) : pathname === "/assistant_v2" ? (
                <AssistantInputBox siderWidth={siderWidth} />
              ) : (
                <InputBoxGumloop siderWidth={siderWidth} />
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Sidenav;

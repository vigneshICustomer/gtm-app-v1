import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
// import "./Header.css";
import { message, Col, Typography, Dropdown, Avatar, Menu, Divider, Switch, Button } from "antd";
import {
  RobotOutlined,
  ApiOutlined,
  CompassOutlined,
  SettingOutlined,
  MessageOutlined,
  BookOutlined,
  PlayCircleOutlined,
  LineChartOutlined,
  HomeOutlined,
  TeamOutlined
} from "@ant-design/icons";
import { useRecoilState, useRecoilValue } from "recoil";
import avatar8 from './../../../assets/images/no_profile.png';
import logoWOname from './../../../assets/images/logoWOname.png'
import { jwtDecode } from "jwt-decode";
import { useHistory, useNavigate } from "react-router-dom";
import gtmLogo from './../../../assets/images/gtmCopilotname.svg';
import { readLogo } from "../../../services/Settings";
import { tenantLogoAtom } from "../../../store/atoms/MainAtoms";
import { selectedWorkspaceAtom } from "../../../store/atoms/WorkspaceAtoms";
import { loginToken } from "../../../store/atoms/AuthUserAtoms";

function Header({ siderWidth }) {
  const { Title } = Typography;
  const [pageTitle, setPageTitle] = useState("");
  const [pageIcon, setPageIcon] = useState(null);
  const { pathname } = useLocation();
  const [tenantLogo, setTenenatLogo] = useRecoilState(tenantLogoAtom);
  const [workspace, setWorkspace] = useState('');
  const [selectedWorkspace] = useRecoilState(selectedWorkspaceAtom);
  const jwtToken = useRecoilValue(loginToken)


  // const history = useHistory();
  const navigate = useNavigate();
  const getLogo = async () => {
    try {
      const domain = jwtDecode(jwtToken).organization_domain
      if (!domain) {
        message.error("Please provide an organization domain.")
        return;
      }
      const response = await readLogo({ organizationDomain: domain });
      if (response.data.imageData) {
        localStorage.setItem('logoData', response.data.imageData)
        setTenenatLogo(response.data.imageData)
        console.log(tenantLogo, "tenantLogo")
      }

      if (!response.data.imageData) {
        throw new Error("Image data not provided in the response.");
      }
      return response.data;
    } catch (error) {
      console.error("Error reading image:", error);
      return null; // Return null in case of error.
    }
  };
  useEffect(() => {
    getLogo()
  }, [])
  useEffect(() => {
    let title = "";
    let icon = null;

    if (pathname === "/chat" || pathname === "/copilot") {
      title = "Co-Pilot";
      icon = <MessageOutlined style={{ fontSize: "16px" }} />;
    } else if (pathname === "/discover") {
      title = "ICP";
      icon = <CompassOutlined style={{ fontSize: "16px" }} />;
    } else if (pathname === "/agents" || pathname.includes("/templates") || pathname.includes("/pipeline")) {
      title = "Multi Agent Workflow Builder";
      icon = <RobotOutlined style={{ fontSize: "16px" }} />;
    } else if (pathname === "/settings") {
      title = "Settings";
      icon = <SettingOutlined />;
    } else if (pathname === "/integration") {
      title = "Integrations";
      icon = <ApiOutlined style={{ fontSize: "16px" }} />;
    }
    else if (pathname === "/audiences") {
      title = "Audiences";
      icon = <TeamOutlined style={{ fontSize: "16px" }} />;
    }
    else if (pathname === "/audiences/new-segment") {
      title = "Audiences > New Segment";
      icon = <TeamOutlined style={{ fontSize: "16px" }} />;
    }
    else if (pathname === "/audiences/segment-studio") {
      title = "Audiences > New Segment > Segment Studio";
      icon = <TeamOutlined style={{ fontSize: "16px" }} />;
    }
    else if (pathname === "/live") {
      title = "Live Sync in Production";
      icon = <PlayCircleOutlined style={{ fontSize: "16px" }} />;
    }
    else if (pathname === "/home") {
      title = "Home";
      icon = <HomeOutlined style={{ fontSize: "16px" }} />;
    }
    else if (pathname === "/analytics") {
      title = "Analytics";
      icon = <LineChartOutlined style={{ fontSize: "16px" }} />;
    }


    setPageTitle(title);
    setPageIcon(icon);
  }, [pathname]);
  useEffect(() => {
    const token = jwtToken
    let decodedToken
    token ? decodedToken = jwtDecode(token): decodedToken = null
    if (decodedToken.organization_domain.includes('.')) {
      setWorkspace(decodedToken.organization_domain.split('.')[0])
    }
    else {
      setWorkspace(decodedToken.organization_domain)
    }
  }, [])
  return (
    <>
      <div className="h-full flex">
        <div className={`flex gap-2 justify-start items-center h-full`} style={siderWidth <= 225 ? { width: "225px" } : { width: `${siderWidth}px` }}>
          {/* { tenantLogo != null && <img
                alt="tenant_logo"
                src={`data:image/png;base64, ${tenantLogo}`}
                className= "h-[100%] w-[15%]"
              /> } */}
          <div className="brand flex justify-center p-[1.25rem] items-center flex cursor-pointer w-[90%]" style={{ fontSize: "14px", fontWeight: 600 }}>
            {/* {workspace + "-workspace"} */}
            {/* toast_demo-workspace */}
            {/* {localStorage.getItem("path") == "copilot" ? "CC_demo-workspace" : localStorage.getItem("path") == "toast" ? "toast_demo-workspace" : "demo_workspace"} */}
            {/* CC_demo-workspace */}
            {selectedWorkspace?.workspace_name}
          </div>
        </div>
        <div className="flex w-[85%] gap-2 items-center h-full" style={{ justifyContent: "space-between" }}>
          <div style={{ color: "#2966BC" }} className="flex ml-4 justify-center items-center gap-2">
            {pageIcon}
            <Title className="mt-2" style={{ color: "#2966BC" }} level={4}>{pageTitle}</Title>
            {/* <h4 className="text-[16px] font-[600]">{pageTitle}</h4> */}
          </div>
          <img src={gtmLogo} alt="logo" className="h-[100%]" />
        </div>
      </div>
    </>
  );
}

export default Header;

import React, { useEffect, useState, Suspense } from "react";
import LogRocket from "logrocket";
import { Routes, Route, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useRecoilState, useRecoilValue } from "recoil";
import { message, Spin } from "antd";
import { jwtDecode } from "jwt-decode";

import { GetUserStatus } from "./services/AuthServices.js";
import { integrationStatus } from "./services/integrationServices.js";
import { getTenant } from "./services/generateListService.js";
import { integrationStatusAtom } from "./store/atoms/IntegrationAtoms.js";
import { isPyodideLoadingAtom, pyodideLoadErrorAtom } from "./store/atoms/MainAtoms.js";
import { copilotWindowAtom } from "./store/index.js";
import { loginToken } from "./store/atoms/AuthUserAtoms.js";
import { setAxiosSessionToken, setAxiosToken } from "./services/Client.js";

import ProtectedRoute from "./components/ProtectedRoute.jsx";
import "./App.css";
import { DropIP } from "./services/accountLockingServices.js";
import ResetPassword from "./pages/Auth/ResetPassword/ResetPassword.jsx";
import { SessionPersistence } from "./services/SessionPersistence.js";



// Lazy-loaded components
const SignUp = React.lazy(() => import("./pages/Auth/Signup/SignUp.jsx"));
const LogIn = React.lazy(() => import("./pages/Auth/Login/Login.jsx"));
const ForgotPassword = React.lazy(() => import("./pages/Auth/ForgotPassword/ForgotPassword.jsx"));
const VerifyPassword = React.lazy(() => import("./pages/Auth/VerifyPassword/VerifyPassword.jsx"));
// const ResetPassword = React.lazy(() => import("./pages/Auth/ResetPassword/ResetPassword.jsx"));

const Main2 = React.lazy(() => import("./components/layout2/Main.jsx"));
const Home = React.lazy(() => import("./pages/Home/Home.jsx"));
const Settings = React.lazy(() => import("./pages/Settings/Settings.jsx"));
const ChatWindow = React.lazy(() => import("./pages/ChatWindow/ChatWindow.jsx"));
const AutoDiscover = React.lazy(() => import("./pages/AutoDiscover/AutoDiscover.jsx"));
const Projects = React.lazy(() => import("./pages/Projects/Projects.jsx"));
const Agents = React.lazy(() => import("./pages/Agents/Agents.jsx"));
const Integration = React.lazy(() => import("./pages/Integration/Integration.jsx"));
const Analytics = React.lazy(() => import("./pages/Analytics/Analytics.jsx"));
const Copilot = React.lazy(() => import("./pages/Copilot/Copilot.jsx"));
const DemoSuzieCopilot = React.lazy(() => import("./pages/DemoSuzie/DemoSuzieCopilot.jsx"));
const Toast = React.lazy(() => import("./pages/Toast/Toast.jsx"));
const NewAgent = React.lazy(() => import("./pages/NewAgent/NewAgent.jsx"));
const OnboardingV2 = React.lazy(() => import("./pages/Onboarding/OnboardingV2.jsx"));
const Workspaces = React.lazy(() => import("./pages/Workspaces/Workspaces.jsx"));
const Gallery = React.lazy(() => import("./pages/Gallery/Gallery.jsx"));
const Segment = React.lazy(() => import("./pages/Segment/Segment.jsx"));
const Audiences = React.lazy(() => import("./pages/Audiences/Audiences.jsx"));
const ViewAudience = React.lazy(() => import("./components/AudienceComponents/ViewAudience.jsx"));
const NewSegmentComponent = React.lazy(() => import("./components/AudienceComponents/NewSegmentComponent.jsx"));
const SegmentStudioComponent = React.lazy(() => import("./components/AudienceComponents/SegmentStudioComponent.jsx"));
const Template = React.lazy(() => import("./pages/Template/Template.jsx"));
const EnrichmentTemplate = React.lazy(() => import("./pages/Template/EnrichmentTemplate.jsx"));
const LeadTemplate = React.lazy(() => import("./pages/Template/LeadTemplate.jsx"));
const ProgTemplate = React.lazy(() => import("./pages/Template/ProgTemplate.jsx"));
const CommonTemplate = React.lazy(() => import("./pages/Template/CommonTemplate.jsx"));
const AssistantMain = React.lazy(() => import("./components/AssistantComponent/AssistantMain/AssistantMain.jsx"));
const Gumloop = React.lazy(() => import("./pages/Gumloop/Gumloop.jsx"));
const EnrichmentGumloop = React.lazy(() => import("./pages/Gumloop/EnrichmentGumloop.jsx"));
const LeadGumloop = React.lazy(() => import("./pages/Gumloop/LeadGumloop.jsx"));
const ProgGumloop = React.lazy(() => import("./pages/Gumloop/ProgGumloop.jsx"));
const IntentGumloop = React.lazy(() => import("./pages/Gumloop/IntentGumloop.jsx"));
const ChampionTracking = React.lazy(() => import("./pages/Gumloop/ChampionTracking.jsx"));
const TimeTriggeredGumloop = React.lazy(() => import("./pages/Gumloop/TimeTriggeredGumloop.jsx"));
const CustomerConversion = React.lazy(() => import("./pages/Gumloop/CustomerConversion.jsx"));
const ChatHistory = React.lazy(() => import("./components/ChatHistory/ChatHistory.jsx"));
const ICP_Persona_Scoring = React.lazy(() => import("./components/Tabs/ICP_Persona_Scoring/ICP_Persona_Scoring.jsx"));
const NewTemplate = React.lazy(() => import("./pages/NewTemplate/newTemplate.jsx"));
const Live = React.lazy(() => import("./pages/Live/Live.jsx"));
const Recipes = React.lazy(() => import("./pages/Recipes/Recipes.jsx"));
const RecipesRoutes = React.lazy(() => import("./pages/RecipesRoutes/RecipesRoutes.jsx"));
const SmartLeads = React.lazy(() => import("./pages/Gumloop/SmartLeads.jsx"));
const Precision = React.lazy(() => import("./pages/Gumloop/Precision.jsx"));
const Pinpoint = React.lazy(() => import("./pages/Gumloop/Pinpoint.jsx"));
function App() {
  LogRocket.init("rs0lbg/appgtmcopilot");
  const location = useLocation();
  const navigate = useNavigate();
  const [loginTokenkey, setLoginTokenkey] = useRecoilState(loginToken); 
  const [isLoggedIn, setIsLoggedIn] = useState(!!loginTokenkey);
  const [redirectPath, setRedirectPath] = useState(null);
  const [connectedApps, setConnectedApps] = useRecoilState(integrationStatusAtom);
  const [pyodide, setPyodide] = useState(null);
  const [isPyodideLoading, setIsPyodideLoading] = useRecoilState(isPyodideLoadingAtom);
  const [loadError, setLoadError] = useRecoilState(pyodideLoadErrorAtom);
  const copilotWindow = useRecoilValue(copilotWindowAtom);

  // Update isLoggedIn whenever loginToken changes
  useEffect(() => {
    setIsLoggedIn(!!loginTokenkey);
  }, [loginTokenkey]);

  // LogRocket initialization
  const checkLogin = async () => {
    if (loginTokenkey) {
      try {
        const user = jwtDecode(loginTokenkey);
        if (user) {
          LogRocket.identify(user.id, {
            name: user.name,
            email: user.email,
          });
          // Set the token for axios requests when app initializes
          setAxiosToken(loginTokenkey);
        }
      } catch (error) {
        console.error('Error decoding token:', error);
        setLoginTokenkey(null);
      }
    } else {
      // console.log("checking starts")
      try {
        const response = await SessionPersistence()
        // console.log({response: response?.data, status: response?.status})
        if (response?.status === 200) {
          const { jwt_token, session_token } = response?.data
          setLoginTokenkey(jwt_token);
					// localStorage.setItem('sessionToken', sessionToken);

					// Set tokens in axios client
					setAxiosToken(jwt_token);
					setAxiosSessionToken(session_token);
          setIsLoggedIn(true)
          const currentLocation = localStorage.getItem("currentLocation")
          navigate(currentLocation)
        }
      } catch (e) {
        console.error("Error in checkLogin", e)
      }
    }
  }
  useEffect(() => {
    checkLogin()
  }, [loginTokenkey]);


  const getUserStatus = async () => {
    if (isLoggedIn && loginTokenkey) {
      try {
        const userId = jwtDecode(loginTokenkey).id;
        // console.log({userId})
        let login = await GetUserStatus({ userid: userId });

        if (login.data.status === "failed") {
          setLoginTokenkey(null);
          message.error("It seems like there is some issue. Please re-login.");
          navigate("/login");
        }
      } catch (error) {
        console.error('Error checking user status:', error);
        setLoginTokenkey(null);
        navigate("/login");
      }
    }
  };

  useEffect(() => {
    if (!isLoggedIn && !["/login", "/sign-up", "/verify-user", "/reset-password"].some((path) => location.pathname.includes(path))) {
      setRedirectPath(location.pathname);
    } else if (isLoggedIn && location.pathname !== "/login" && location.pathname !== "/sign-up" && !location.pathname.includes("verify-user") && !location.pathname.includes("reset-password")) {
      getUserStatus();
      getIntegrationStatus();
    }
  }, [isLoggedIn, location.pathname]);

  useEffect(() => {
    const currentLocation = location?.pathname + location?.search
    console.log({currentLocation})
    if (currentLocation !== '/login') {
      localStorage.setItem("currentLocation", currentLocation)
    }
  }, [location])


  const handleLogin = async () => {
    try {
      const dropIP = await DropIP({})
      console.log({dropIP})
    } catch (error) {
      console.error(error)
    } finally {
      // window.location.href = redirectPath || "/assistant";
      // if (isLoggedIn) {
        navigate("/assistant", { replace: true });
      // }
    }
  };  

  useEffect(() => {
    if (isLoggedIn && loginTokenkey) {
      const userId = jwtDecode(loginTokenkey).id;
      if (!localStorage.getItem('tenantid')) {
        getTenantID();
      }
    }
  }, [isLoggedIn, loginTokenkey]);

  const getTenantID = async () => {
    const data = {
      tenant_name: "zillasecurity.com",
    };
    let response = await getTenant(data);
    if (response.status === 200) {
      // localStorage.setItem("tenantid", response.data?.data.tenantid);
      return
    }
  };

  const getIntegrationStatus = async () => {
    if (!loginTokenkey) return;
    
    try {
      const userId = jwtDecode(loginTokenkey).id;
      let response = await integrationStatus({ userid: userId });
      if (response.status === 200) {
        const connectedAppsWithoutSlack = response?.data?.data?.filter((app) => app !== 'Slack');
        setConnectedApps(connectedAppsWithoutSlack);
      }
    } catch (error) {
      console.error('Error getting integration status:', error);
    }
  };

  return (
    <div className={`App`} style={{ height: "100vh" }}>
      {loadError && <div>Failed to load Pyodide. Please try again later.</div>}
      <Suspense fallback={
        <div className="w-screen h-screen flex justify-center items-center">
          <Spin size="large" />
        </div>
      }>
        <Routes>
          <Route path="/agentsUIdemoIDfh54s5gdfhg5v5srtsf4hfssdf5" element={<Gallery />} />
          <Route path="/templatesUIdemoIDfh54s5gdfhg5v5srtsf4hfssdf5/:name" element={<NewTemplate />} />
          <Route path="/templatesUIdemoIDfh54s5gdfhg5v5srtsf4hfssdf5/enable/:name" element={<CommonTemplate />} />
          <Route path="/sign-up" element={<SignUp setIsLoggedIn={setIsLoggedIn} onLogin={handleLogin} />} />
          <Route path="/login" element={<LogIn setIsLoggedIn={setIsLoggedIn} onLogin={handleLogin} />} />
          <Route path="/onboarding" element={isLoggedIn ? <ProtectedRoute><OnboardingV2 /></ProtectedRoute> : <Navigate to="/login" />} />
          <Route path="/workspaces" element={isLoggedIn ? <ProtectedRoute><Workspaces /></ProtectedRoute> : <Navigate to="/login" />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          <Route path="/verify-user/:verifyCode/:verifyId" name="verifyUser Page" element={<VerifyPassword />} />
          <Route path="/" element={isLoggedIn ? 
            <ProtectedRoute>
              <Main2 setIsLoggedIn={setIsLoggedIn} />
            </ProtectedRoute> 
            : <Navigate to="/login" />}>
            <Route path="/" element={<Navigate to={'/assistant'} />} />
            <Route path="/chat" element={<ChatWindow />} />
            <Route path="/discover" element={<AutoDiscover />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/new-agent" element={<Agents />} />
            <Route path="/integration" element={<Integration />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/home" element={<Home />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/copilot" element={<Copilot />} />
            <Route path="/assistant" element={copilotWindow == "ttyd" ? <DemoSuzieCopilot /> : <Copilot />} />
            <Route path="/cc-demo" element={<Copilot />} />
            <Route path="/toast" element={<Toast />} />
            <Route path="/old-agents" element={<NewAgent />} />
            <Route path="/agents" element={<Gallery />} />
            <Route path="/audiences" element={<Audiences />} />
            <Route path="/audiences/:id" element={<ViewAudience />} />
            <Route path="/audiences/old-new-segment" element={<NewSegmentComponent />} />
            <Route path="/audiences/new-segment" element={<Segment />} />
            <Route path="/audiences/icp-scoring" element={<ICP_Persona_Scoring />} />
            <Route path="/audiences/segment-studio" element={<SegmentStudioComponent />} />
            <Route path="/live" element={<Live />} />
            <Route path="/old-templates/sales_crm" element={<Template />} />
            <Route path="/old-templates/enrichment" element={<EnrichmentTemplate />} />
            <Route path="/old-templates/lead" element={<LeadTemplate />} />
            <Route path="/old-templates/prog" element={<ProgTemplate />} />
            <Route path="/templates/:name" element={<NewTemplate />} />
            <Route path="/templates/enable/:name" element={<CommonTemplate />} />
            <Route path="/pipeline" element={<Gumloop />} />
            <Route path="/enrichment" element={<EnrichmentGumloop />} />
            <Route path="/lead" element={<LeadGumloop />} />
            <Route path="/ttyd-advanced" element={<DemoSuzieCopilot />} />
            <Route path="/chat-history" element={<ChatHistory />} />
            <Route path="/prog" element={<ProgGumloop />} />
            <Route path="/intent" element={<IntentGumloop />} />
            <Route path="/time-triggered" element={<TimeTriggeredGumloop />} />
            <Route path="/champion" element={<ChampionTracking />} />
            <Route path="/conversion-platform" element={<CustomerConversion />} />
            <Route path="/smart-lead-segmentation" element={<SmartLeads />} />
            <Route path="/precision" element={<Precision />} />
            <Route path="/pinpoint" element={<Pinpoint />} />
            <Route path="/assistant_v2" element={<AssistantMain />} />
            <Route path="/recipes" element={<Recipes />} />
            <Route path="/recipes/:text_to_show" element={<RecipesRoutes />} />
          </Route>
        </Routes>
      </Suspense>
    </div>
  );
}

export default App;

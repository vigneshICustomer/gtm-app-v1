import React, { useEffect } from 'react';
import Chat from '../../components/CopilotComponents/Chat.jsx';
import { activeCopilotCompAtom, activeSessionAtom, assistantFocusAtom, copilotChatArrayAtom, copilotWindowAtom, extendedChatAtom, fileListAtom, reportListAtom } from "../../store/index.js";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import Dashboard from "../../components/Dashboard/Dashboard.jsx";
import { chatModeAtom, collapsedAtom, sideNavContentAtom } from '../../store/atoms/MainAtoms.js';
import Files from '../../components/CopilotComponents/Files.jsx';
import Reports from '../../components/CopilotComponents/Reports.jsx';
import AssistantMain from '../../components/AssistantComponent/AssistantMain/AssistantMain.jsx';
import { useLocation, useNavigate } from 'react-router-dom';
import { chatHistory } from '../../services/chatServices.js';
import { jwtDecode } from 'jwt-decode';
import { message } from 'antd';
import { authUserAtom, loginToken } from '../../store/atoms/AuthUserAtoms.js';

const Copilot = () => {
  const [activeCopilotComp, setActiveCopilotComp] = useRecoilState(activeCopilotCompAtom);
  const [chatMode, setChatMode] = useRecoilState(chatModeAtom);
  const [sideNavContent, setSideNavContent] = useRecoilState(sideNavContentAtom);
  const [extendedChat, setExtendedChat] = useRecoilState(extendedChatAtom);
  const [chatArray, setChatArray] = useRecoilState(copilotChatArrayAtom);
  const [activeSession, setActiveSession] = useRecoilState(activeSessionAtom);
  const [assistantFocus, setAssistantFocus] = useRecoilState(assistantFocusAtom);
  const [fileList, setFileList] = useRecoilState(fileListAtom);
  const [reportList, setReportList] = useRecoilState(reportListAtom);
  const [copilotWindow, setCopilotWindow] = useRecoilState(copilotWindowAtom)
  const { pathname, search } = useLocation(); // Get query params from URL
  const collapsed = useRecoilValue(collapsedAtom)
  const navigate = useNavigate()
  // Extract query parameters from the URL
  const queryParams = new URLSearchParams(search);
  const sessionId = queryParams.get('session_id');
  const queryId = queryParams.get('query_id');
  const authUser = useRecoilValue(authUserAtom)
  useEffect(() => {
    setCopilotWindow('assistant');
  }, []); 
  useEffect(() => {
    const initializeSession = async () => {
      if (sessionId) {
        await handleSession(sessionId);
      }
      // if (queryId) {
      //   handleQueryId(queryId);
      // }
    };

    if (sessionId || queryId) {
      initializeSession();
    } else {
      setActiveCopilotComp(0);
      setChatMode(0);
      setSideNavContent(0);
      setExtendedChat(false);
      setChatArray([
        {
          answer:
            "Hi this is ADA, your personal assistant. How can I help you today?",
          suggestions:
            authUser?.email === "tenant@b2c.com"
              ? [
                  "Monthly Sales by RFV segment for last 12 months",
                  "Count of new Customers every month for last 12 months",
                  "Distribution of active customers by churn score",
                ]
              : [
                  "Filter companies in the technology sector with a revenue between $50 million and $100 million",
                  "Show companies in the aerospace sector with more than 10,000 employees",
                  "Show me the lost opportunities in previous quarter",
                ],
        },
      ]);
      localStorage.setItem("path", "assistant");
      if(!localStorage.getItem('modelConfigs')){
        const config = { 'Assistant': 'openai' }
        localStorage.setItem('modelConfigs', JSON.stringify(config))
      }
    }
  }, [sessionId, queryId]);

  const jwtToken = useRecoilValue(loginToken)

  const handleSession = async (sessionId) => {
    message.loading("Getting the chat for you...");
    let response = await chatHistory({
      user_id: jwtDecode(jwtToken)?.id,
      session_id: sessionId,
    });


    if (response.data.status === "success" && response?.data?.data?.length > 0) {
      localStorage.removeItem("tableName");
      localStorage.setItem("session_id", sessionId);
      setActiveSession(sessionId);
      setAssistantFocus(response.data.data[0].file_list ? response.data.data[0].file_list[0].tableName : "master");
      setFileList(response.data.data[0].file_list ? response.data.data[0].file_list : []);
      setReportList(response.data.data[0].report_list ? response.data.data[0].report_list : []);

      const modifiedChatArray = response.data.data[0].chat_array
      .filter(chat => !chat.is_error) 
      .map(chat => {
        let modifiedChat = { ...chat };
        
        // Special handling for audience navigation prompt
        if (chat.topic === "Audience Segment Creation" && chat.result === "Let me take you to our Segment builder") {
          modifiedChat.answer = chat.result;
          modifiedChat.suggestions = [];
          modifiedChat.visuals = false;
          modifiedChat.onlySummary = true;
          modifiedChat.query_id = chat.query_id;
          modifiedChat.topic = chat.topic;
          return modifiedChat;
        }
        
        // Special handling for B2C canned responses
        if (chat.topic && (
          chat.topic === "Snack Sales Trends Analysis" || 
          chat.topic === "Snack Sales Share Analysis" || 
          chat.topic === "Top Performing Brands Analysis" || 
          chat.topic === "Shopper Metrics Analysis" || 
          chat.topic === "Snack Shopper Insights"
        )) {
          modifiedChat.answer = chat.result || chat.cleanedData;
          modifiedChat.suggestions = chat.followUpQuestions || [];
          modifiedChat.visuals = true;
          modifiedChat.query_id = chat.query_id;
          modifiedChat.topic = chat.topic;
          
          // Handle chart data based on topic
          if (chat.topic === "Snack Sales Trends Analysis") {
            // Line chart for sales trends
            const plotlyData = {
              data: [
                {
                  x: ["2024 11 wk4", "2024 12 wk1", "2024 12 wk2", "2024 12 wk3", "2024 12 wk4", "2025 01 wk1", "2025 01 wk2", "2025 01 wk3", "2025 01 wk4", "2025 02 wk1", "2025 02 wk2", "2025 02 wk3"],
                  y: [22330081, 23042389, 20202954, 21308813, 20443519, 20732796, 24074262, 23150673, 22280546, 21585316, 22009931, 24338845],
                  type: "scatter",
                  mode: "lines+markers",
                  name: "Sales $",
                  line: { color: "#2966BC", width: 2 },
                  marker: { size: 6, color: "#2966BC" },
                },
                {
                  x: ["2024 11 wk4", "2024 12 wk1", "2024 12 wk2", "2024 12 wk3", "2024 12 wk4", "2025 01 wk1", "2025 01 wk2", "2025 01 wk3", "2025 01 wk4", "2025 02 wk1", "2025 02 wk2", "2025 02 wk3"],
                  y: [20062966, 20536889, 18299777, 19179850, 18369454, 18527968, 21533329, 20707221, 20163390, 19605192, 19757568, 22006043],
                  type: "scatter",
                  mode: "lines+markers",
                  name: "Sales $ LY",
                  line: { color: "#FF8C00", width: 2 },
                  marker: { size: 6, color: "#FF8C00" },
                },
              ],
              layout: {
                autosize: true,
                margin: { t: 10, r: 30, b: 50, l: 60 },
                paper_bgcolor: "white",
                plot_bgcolor: "white",
                xaxis: {
                  showgrid: false,
                  zeroline: false,
                  tickangle: 0,
                  tickfont: { size: 10 },
                },
                yaxis: {
                  title: "",
                  showgrid: true,
                  gridcolor: "#E5E5E5",
                  zeroline: true,
                  zerolinecolor: "#E5E5E5",
                  tickformat: ",",
                  range: [0, 30000000],
                  tickfont: { size: 10 },
                },
                legend: {
                  orientation: "h",
                  y: -0.15,
                  xanchor: "center",
                  x: 0.5,
                },
              },
            };
            modifiedChat.data = [JSON.stringify(plotlyData)];
            modifiedChat.chartType = "plotly";
          } else if (chat.topic === "Snack Sales Share Analysis") {
            // Pie chart for sales share
            const plotlyData = {
              data: [
                {
                  values: [23.9, 22.2, 19.9, 15.1, 13.7, 5.2],
                  labels: ["DC SALTY SNACKS", "LUNCHBOX", "FRITO LAY", "CRACKERS", "COOKIES", "DSD SALTY SNACKS"],
                  type: "pie",
                  textinfo: "label+percent",
                  textposition: "inside",
                  marker: {
                    colors: ["#4285F4", "#F8AE54", "#E0E0E0", "#B6A6E9", "#4FC3F7", "#8BC34A"],
                  },
                  hole: 0.1,
                  insidetextfont: {
                    color: "black",
                    size: 12,
                  },
                },
              ],
              layout: {
                autosize: true,
                margin: { t: 10, r: 10, b: 10, l: 10 },
                paper_bgcolor: "white",
                showlegend: false,
              },
            };
            modifiedChat.data = [JSON.stringify(plotlyData)];
            modifiedChat.chartType = "plotly";
          } else if (chat.topic === "Top Performing Brands Analysis") {
            // Bar and line chart for brands
            const plotlyData = {
              data: [
                {
                  x: ["Pvt Lbl 1", "Pvt Lbl 2", "PLANTERS", "GOLDFISH", "TOSTITOS", "OREO"],
                  y: [35384764, 16932349, 13245692, 12338720, 10175381, 7874905],
                  type: "bar",
                  name: "Sales $",
                  marker: { color: "#2966BC" },
                  width: 0.7,
                },
                {
                  x: ["Pvt Lbl 1", "Pvt Lbl 2", "PLANTERS", "GOLDFISH", "TOSTITOS", "OREO"],
                  y: [-1.8, 16.2, 8.6, 12.5, 10.9, 60.6],
                  type: "scatter",
                  mode: "lines+markers",
                  name: "Sales $ % Chg",
                  yaxis: "y2",
                  line: { color: "#FF8C00", width: 2 },
                  marker: { size: 5, color: "#FF8C00" },
                },
              ],
              layout: {
                autosize: true,
                margin: { t: 20, r: 50, b: 120, l: 60 },
                paper_bgcolor: "white",
                plot_bgcolor: "white",
                barmode: "group",
                bargap: 0.2,
                bargroupgap: 0.1,
                xaxis: {
                  showgrid: false,
                  zeroline: false,
                  tickangle: 90,
                  tickfont: { size: 9 },
                },
                yaxis: {
                  title: "",
                  showgrid: true,
                  gridcolor: "#E5E5E5",
                  zeroline: true,
                  zerolinecolor: "#E5E5E5",
                  tickformat: "$,",
                  range: [0, 40000000],
                  tickfont: { size: 10 },
                },
                yaxis2: {
                  title: "",
                  titlefont: { color: "#FF8C00" },
                  tickfont: { color: "#FF8C00" },
                  overlaying: "y",
                  side: "right",
                  showgrid: false,
                  range: [-20, 120],
                  ticksuffix: "%",
                },
                legend: {
                  orientation: "h",
                  y: -0.15,
                  xanchor: "center",
                  x: 0.5,
                  font: { size: 11 },
                },
              },
            };
            modifiedChat.data = [JSON.stringify(plotlyData)];
            modifiedChat.chartType = "plotly";
          } else if (chat.topic === "Snack Shopper Insights") {
            // Bar chart for shopper insights
            const plotlyData = {
              data: [
                {
                  x: ["Loyalists", "Core", "Opportunity Basket Size", "Opportunity Trips", "Fringe", "Convenience"],
                  y: [38.6, 20.0, 16.6, 5.0, 10.8, 8.9],
                  type: "bar",
                  name: "Company",
                  marker: { color: "#2966BC" },
                },
                {
                  x: ["Loyalists", "Core", "Opportunity Basket Size", "Opportunity Trips", "Fringe", "Convenience"],
                  y: [33.1, 19.9, 18.6, 5.1, 11.3, 11.9],
                  type: "bar",
                  name: "Snacks",
                  marker: { color: "#FF8C00" },
                }
              ],
              layout: {
                title: {
                  text: "Share of $ Sales",
                  font: { size: 16 },
                },
                autosize: true,
                margin: { t: 40, r: 30, b: 80, l: 60 },
                paper_bgcolor: "white",
                plot_bgcolor: "white",
                barmode: "group",
                bargap: 0.15,
                bargroupgap: 0.1,
                xaxis: {
                  showgrid: false,
                  zeroline: false,
                  tickangle: 0,
                  tickfont: { size: 11 },
                },
                yaxis: {
                  title: "",
                  showgrid: true,
                  gridcolor: "#E5E5E5",
                  zeroline: true,
                  zerolinecolor: "#E5E5E5",
                  ticksuffix: "%",
                  range: [0, 45],
                  tickfont: { size: 11 },
                },
                legend: {
                  orientation: "h",
                  y: -0.15,
                  xanchor: "center",
                  x: 0.5,
                  font: { size: 11 },
                },
              },
            };
            modifiedChat.data = [JSON.stringify(plotlyData)];
            modifiedChat.chartType = "plotly";
          } else {
            // Try to use chart data from the database if available
            try {
              if (chat.chart_response && chat.chart_response.data) {
                modifiedChat.data = chat.chart_response.data;
                modifiedChat.chartType = "plotly";
              }
            } catch (error) {
              console.error("Error parsing chart data:", error);
            }
          }
          
          // Handle table data based on topic
          if (chat.topic === "Top Performing Brands Analysis") {
            modifiedChat.tableData = [
              {
                "": "Total",
                "Sales $": "$276,309,409",
                "Sales $ Chg": "11.2",
                Share: "",
                "Shr Chg": "",
              },
              {
                "": "Pvt Lbl 1",
                "Sales $": "$35,384,764",
                "Sales $ Chg": "-1.8",
                Share: "12.70%",
                "Shr Chg": "(1.7)",
              },
              {
                "": "Pvt Lbl 2",
                "Sales $": "$16,932,349",
                "Sales $ Chg": "16.2",
                Share: "6.10%",
                "Shr Chg": "0.3",
              },
              {
                "": "PLANTERS",
                "Sales $": "$13,245,692",
                "Sales $ Chg": "8.6",
                Share: "4.80%",
                "Shr Chg": "(0.1)",
              },
              {
                "": "GOLDFISH",
                "Sales $": "$12,338,720",
                "Sales $ Chg": "12.5",
                Share: "4.40%",
                "Shr Chg": "0.0",
              },
              {
                "": "TOSTITOS",
                "Sales $": "$10,175,381",
                "Sales $ Chg": "10.9",
                Share: "3.70%",
                "Shr Chg": "(0.0)",
              }
            ];
          } else if (chat.topic === "Snack Sales Share Analysis") {
            modifiedChat.tableData = [
              { category: "DC SALTY SNACKS", "% point Change": 0.9 },
              { category: "LUNCHBOX", "% point Change": 0.9 },
              { category: "FRITO LAY", "% point Change": 0.4 },
              { category: "CRACKERS", "% point Change": -0.9 },
              { category: "COOKIES", "% point Change": -0.9 },
              { category: "DSD SALTY SNACKS", "% point Change": -0.4 },
            ];
          } else if (chat.topic === "Shopper Metrics Analysis") {
            modifiedChat.tableData = [
              {
                "": "COOKIES",
                "Trips/ Shopper": 2.22,
                "LY % chg": 3.7,
                "Units/ Trip": 1.58,
                "LY % chg_units": 8.2,
                "Avg Retail": "$2.45",
                "LY % chg_retail": 4.4,
              },
              {
                "": "CRACKERS",
                "Trips/ Shopper": 2.55,
                "LY % chg": 5.4,
                "Units/ Trip": 1.6,
                "LY % chg_units": 8.4,
                "Avg Retail": "$2.21",
                "LY % chg_retail": 3.9,
              },
              {
                "": "Total Snacks",
                "Trips/ Shopper": 4.23,
                "LY % chg": 7.0,
                "Units/ Trip": 2.33,
                "LY % chg_units": 8.5,
                "Avg Retail": "$2.58",
                "LY % chg_retail": 5.5,
              }
            ];
          } else if (chat.topic === "Snack Shopper Insights") {
            modifiedChat.tableData = [
              { "": "Share of $ Sales", "Company": "38.6%", "Snacks": "33.1%" },
              { "": "Loyalists", "Company": "38.6%", "Snacks": "33.1%" },
              { "": "Core", "Company": "20.0%", "Snacks": "19.9%" },
              { "": "Opportunity Basket Size", "Company": "16.6%", "Snacks": "18.6%" },
              { "": "Opportunity Trips", "Company": "5.0%", "Snacks": "5.1%" },
              { "": "Fringe", "Company": "10.8%", "Snacks": "11.3%" },
              { "": "Convenience", "Company": "8.9%", "Snacks": "11.9%" }
            ];
          } else {
            modifiedChat.tableData = [
              {
                category: "Total",
                "Sales $": 276309409,
                "% Chg": 11.2,
                "Reg $": 173168853,
                "% Chg_reg": 5.6,
                "Promo $": 97352612,
                "% chg_promo": 21.3,
              },
              {
                category: "DC SALTY SNACKS",
                "Sales $": 66056949,
                "% Chg": 15.6,
                "Reg $": 47446358,
                "% Chg_reg": 13.1,
                "Promo $": 15421766,
                "% chg_promo": 12.4,
              },
              {
                category: "LUNCHBOX",
                "Sales $": 61246173,
                "% Chg": 15.9,
                "Reg $": 39869249,
                "% Chg_reg": 10.4,
                "Promo $": 20112699,
                "% chg_promo": 27.1,
              }
            ];
          }
          
          return modifiedChat;
        }
        
        // Normal handling for other chats
        modifiedChat.answer = chat.cleanedData || chat.result;
        modifiedChat.suggestions = chat.followUpQuestions || [];
        modifiedChat.visuals = chat.visuals !== undefined ? chat.visuals : true;
        modifiedChat.data = chat.pythonCode ? [chat.pythonCode] : null;
        modifiedChat.chartMessage = chat.graphAnswer ? chat.graphAnswer : null;
        modifiedChat.chartType = chat.chart_type ? chat.chart_type : "plotly";
        modifiedChat.query_id = chat.query_id;
        modifiedChat.postgres_query = chat.postgres_query ? chat.postgres_query : (chat.query_id ? `SELECT * FROM insighttables.new_table_${chat.query_id.replace(/-/g, '_')}` : "");
        modifiedChat.topic = chat.topic;
        modifiedChat.newTable = chat.newTable ? chat.newTable : null;
        modifiedChat.onlySummary = chat.onlySummary !== undefined ? chat.onlySummary : false;
        modifiedChat.feedback = chat.feedback;
        modifiedChat.is_sql_error = chat.is_sql_error ? chat.is_sql_error : false;
        
        if (modifiedChat.cleanedData) {
          delete modifiedChat.cleanedData;
        }
        
        return modifiedChat;
      });
    

      setChatArray(modifiedChatArray);
    }
    else {
      // Don't navigate away, just show an error message
      message.error("Chat not found");
      
      // Initialize a new chat
      setActiveCopilotComp(0);
      setChatMode(0);
      setSideNavContent(0);
      setExtendedChat(false);
      setChatArray([
        {
          answer:
            "Hi this is ADA, your personal assistant. How can I help you today?",
          suggestions:
            authUser?.email === "tenant@b2c.com"
              ? [
                  "sales trends for snacks for last 12 weeks with yoy comparison",
                  "what is the sales share by these classes and how much has it changed",
                  "which are top performing brands and which brands are gaining or losing",
                ]
              : [
                  "Filter companies in the technology sector with a revenue between $50 million and $100 million",
                  "Show companies in the aerospace sector with more than 10,000 employees",
                  "Show me the lost opportunities in previous quarter",
                ],
        },
      ]);
    }
  };

  // const handleQueryId = (query_id) => {
  //   localStorage.setItem("extended_query_id", query_id);
  //   setSideNavContent(1);
  //   setChatMode(1);
  //   setExtendedChat(true);
  // };

  const homeTabs = [
    {
      name: "Chat",
      component: copilotWindow === 'assistant' ? <AssistantMain /> : <Chat />,
    },
    {
      name: "Files",
      component: <Files />,
    },
    {
      name: "Reports",
      component: <Reports />,
    },
    {
      name: "Dashboard",
      component: <Dashboard />,
    },
  ];

  const handleTabClick = (index) => {
    setActiveCopilotComp(index);
    if (homeTabs[index].name === "Chat") {
      setChatMode(0);
      setSideNavContent(0);
    } else {
      if(!collapsed){
        setChatMode(1);
        setSideNavContent(1);
      }
    }
  };

  return (
    <div className='flex flex-col h-[90vh] w-full p-2' style={{overflowY: "hidden"}}>
      <div className="flex justify-start items-center pl-1 pr-4 pt-2 border-b border-gray-300">
        {homeTabs.map((tab, index) => (
          <div
            key={index}
            className={`${activeCopilotComp === index
              ? "text-[#2966BC] border-b-2 border-[#2966BC]"
              : "text-gray-600"
              } px-4 py-2 text-sm cursor-pointer`}
            onClick={() => handleTabClick(index)}
          >
            {tab.name}
          </div>
        ))}
      </div>
      <div className="flex-1 p-4">
        {homeTabs[activeCopilotComp].component}
      </div>
    </div>
  );
};

export default Copilot;

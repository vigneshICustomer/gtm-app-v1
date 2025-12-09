import React, { useEffect, useRef } from "react";
import { PlusCircleOutlined, ArrowUpOutlined, ArrowRightOutlined, StarFilled, PaperClipOutlined } from "@ant-design/icons";
import { Input, message, Button } from "antd";
import { jwtDecode } from "jwt-decode";
import { getGenericResponse, asyncData, uploadToS3 } from "../../services/chatServices";
import { chatModeAtom } from "../../store/atoms/MainAtoms";
import { v4 as uuidv4 } from 'uuid';
import axios from "axios";
import {
  copilotRowsAtom,
  copilotInputFilledAtom,
  copilotQuestionAtom,
  copilotChatArrayAtom,
  copilotLoadingAtom,
  isFollowupClickedAtom,
  attachedFileAtom,
  isFileAttachedAtom,
  copilotFileLoadingAtom,
  cc_tableColsAtom,
  cc_tableDataAtom,
  cc_modalAtom,
  activeCopilotCompAtom
} from "../../store";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import { loginToken } from "../../store/atoms/AuthUserAtoms";

const { TextArea } = Input;
const chatData = [
  { "xValue": "2024-03-01", "yValue": 13 },
  { "xValue": "2024-02-01", "yValue": 26 },
  { "xValue": "2024-01-01", "yValue": 28 },
  { "xValue": "2023-12-01", "yValue": 31 },
  { "xValue": "2023-11-01", "yValue": 34 },
  { "xValue": "2023-10-01", "yValue": 21 },
  { "xValue": "2023-09-01", "yValue": 26 },
  { "xValue": "2023-08-01", "yValue": 34 },
  { "xValue": "2023-07-01", "yValue": 50 },
  { "xValue": "2023-06-01", "yValue": 25 },
  { "xValue": "2023-05-01", "yValue": 35 },
  { "xValue": "2023-04-01", "yValue": 30 },
  { "xValue": "2023-03-01", "yValue": 33 },
  { "xValue": "2023-02-01", "yValue": 38 },
  { "xValue": "2023-01-01", "yValue": 39 },
  { "xValue": "2022-12-01", "yValue": 40 },
  { "xValue": "2022-11-01", "yValue": 41 },
  { "xValue": "2022-10-01", "yValue": 39 },
  { "xValue": "2022-09-01", "yValue": 45 },
  { "xValue": "2022-08-01", "yValue": 42 },
  { "xValue": "2022-07-01", "yValue": 39 },
  { "xValue": "2022-06-01", "yValue": 52 },
  { "xValue": "2022-05-01", "yValue": 44 },
  { "xValue": "2022-04-01", "yValue": 50 },
  { "xValue": "2022-03-01", "yValue": 47 },
  { "xValue": "2022-02-01", "yValue": 62 },
  { "xValue": "2022-01-01", "yValue": 58 },
  { "xValue": "2021-12-01", "yValue": 48 },
  { "xValue": "2021-11-01", "yValue": 46 },
  { "xValue": "2021-10-01", "yValue": 49 },
  { "xValue": "2021-09-01", "yValue": 53 },
  { "xValue": "2021-08-01", "yValue": 49 },
  { "xValue": "2021-07-01", "yValue": 60 },
  { "xValue": "2021-06-01", "yValue": 34 },
  { "xValue": "2021-05-01", "yValue": 46 },
  { "xValue": "2021-04-01", "yValue": 44 },
  { "xValue": "2021-03-01", "yValue": 40 },
  { "xValue": "2021-02-01", "yValue": 78 },
  { "xValue": "2021-01-01", "yValue": 38 },
  { "xValue": "2020-12-01", "yValue": 26 },
  { "xValue": "2020-11-01", "yValue": 46 },
  { "xValue": "2020-10-01", "yValue": 45 },
  { "xValue": "2020-09-01", "yValue": 47 },
  { "xValue": "2020-08-01", "yValue": 53 },
  { "xValue": "2020-07-01", "yValue": 44 },
  { "xValue": "2020-06-01", "yValue": 59 },
  { "xValue": "2020-05-01", "yValue": 36 },
  { "xValue": "2020-04-01", "yValue": 46 },
  { "xValue": "2020-03-01", "yValue": 33 },
  { "xValue": "2020-02-01", "yValue": 62 },
  { "xValue": "2020-01-01", "yValue": 59 },
  { "xValue": "2019-12-01", "yValue": 42 },
  { "xValue": "2019-11-01", "yValue": 67 },
  { "xValue": "2019-10-01", "yValue": 82 },
  { "xValue": "2019-09-01", "yValue": 78 },
  { "xValue": "2019-08-01", "yValue": 75 },
  { "xValue": "2019-07-01", "yValue": 88 },
  { "xValue": "2019-06-01", "yValue": 58 },
  { "xValue": "2019-05-01", "yValue": 85 },
  { "xValue": "2019-04-01", "yValue": 53 },
  { "xValue": "2019-03-01", "yValue": 59 },
  { "xValue": "2019-02-01", "yValue": 66 },
  { "xValue": "2019-01-01", "yValue": 65 }
];
const chatData2 = [
  { "month": 1, "avgOpportunities": 50 },
  { "month": 2, "avgOpportunities": 52 },
  { "month": 3, "avgOpportunities": 60 },
  { "month": 4, "avgOpportunities": 43 },
  { "month": 5, "avgOpportunities": 54 },
  { "month": 6, "avgOpportunities": 42 },
  { "month": 7, "avgOpportunities": 50 },
  { "month": 8, "avgOpportunities": 46 },
  { "month": 9, "avgOpportunities": 47 },
  { "month": 10, "avgOpportunities": 46 },
  { "month": 11, "avgOpportunities": 47 },
  { "month": 12, "avgOpportunities": 39 }
];
const chatData3 = [
  { "month": "I:Above 240", "avgOpportunities": 14 },
  { "month": "H:240", "avgOpportunities": 7 },
  { "month": "G:210", "avgOpportunities": 13 },
  { "month": "F:180", "avgOpportunities": 12 },
  { "month": "E:150", "avgOpportunities": 17 },
  { "month": "D:120", "avgOpportunities": 22 },
  { "month": "C:90", "avgOpportunities": 46 },
  { "month": "B:60", "avgOpportunities": 78 },
  { "month": "A:30", "avgOpportunities": 196 }
];
const InputBox = ({ siderWidth }) => {
  const [pocTableData, setPocTableData] = useRecoilState(cc_tableDataAtom)
  const [pocTableCols, setPocTableCols] = useRecoilState(cc_tableColsAtom)
  const fileInputRef = useRef(null);
  const [rows, setRows] = useRecoilState(copilotRowsAtom);
  const [inputFilled, setInputFilled] = useRecoilState(copilotInputFilledAtom);
  const [question, setQuestion] = useRecoilState(copilotQuestionAtom);
  const [chatArray, setChatArray] = useRecoilState(copilotChatArrayAtom);
  const [loading, setLoading] = useRecoilState(copilotLoadingAtom);
  const [isFollowupClicked, setIsFollowupClicked] = useRecoilState(isFollowupClickedAtom);
  const chatMode = useRecoilValue(chatModeAtom)
  const [attachedFile, setAttachedFile] = useRecoilState(attachedFileAtom);
  const [isFileAttached, setIsFileAttached] = useRecoilState(isFileAttachedAtom);
  const [fileLoading, setFileLoading] = useRecoilState(copilotFileLoadingAtom);
  const setModal = useSetRecoilState(cc_modalAtom);
  const [activeCopilotComp, setActiveCopilotComp] = useRecoilState(activeCopilotCompAtom);
  const jwtToken = useRecoilValue(loginToken)

  const handleInputChange = (e) => {
    if (e.target.value.trim() === "") {
      setInputFilled(false);
    } else {
      setInputFilled(true);
    }
    const lines = e.target.value.split("\n").length;
    const newRows = Math.min(lines, 5);
    setRows(newRows || 1);
    setQuestion(e.target.value);
  };

  const handleSend = async () => {
    const chat_id = uuidv4()
    if (isFileAttached && inputFilled) {
      setChatArray(prevChatArray => (
        [
          ...prevChatArray,
          {
            question: question,
            fileRunning: true,
            answer: "Certainly let me analyze the CSV for you.",
            chartMessage: "Please click on the expand button on the table so we can enrich the data in the table editor."
          }
        ]
      ))
      // handleUpload(chat_id)
      setIsFileAttached(false)
      setFileLoading(true)
      setQuestion(null)
      setInputFilled(false)
    }
    else if (inputFilled) {
      setLoading(true)
      setInputFilled(false)
      const lastQuestion = chatArray.length > 0 ? chatArray[chatArray.length - 1]?.question : null;
      const lastAnswer = chatArray.length > 0 ? chatArray[chatArray.length - 1]?.answer : null;
      if (question.toLowerCase().includes("show me the number of opportunities that were created by month since 2019 where the leadsource contains inbound but does not contain the word conferences or referrals")) {
        setChatArray(prevChatArray => (
          [
            ...prevChatArray,
            {
              question,
              answer: `Certainly! I'll analyze the opportunities data based on your criteria. Let's break this down step by step : \n Filter the data for opportunities created since 2019 \n Filter for lead sources containing "inbound" but not "Conferences" or "Referrals" \n Group the data by month and count the opportunities`,
              suggestions: ["Can you analyze seasonal patterns in the inbound opportunities data?", "Compare inbound opportunities with and without 'Conferences' and 'Referrals' by year?", "Identify trends or anomalies in monthly inbound opportunities?"],
              charts: true,
              toastChartWidthClassName: 'w-full h-[60vh]',
              tileName: "Monthly inbound opportunities created since 2019",
              type: "chart",
              toastChartData: {
                labels: chatData.map((data) => data.xValue),
                datasets: [
                  {
                    label: "No. of Opportunities",
                    data: chatData.map((data) => data.yValue),
                    backgroundColor: ["#73D297"],
                    borderRadius: 0,
                    // categoryPercentage: 0.1,
                    // barPercentage: 2.0,
                  }
                ],
              },
              toastChartOptions: {
                scales: {
                  x: {
                    grid: {
                      display: false, // Disable x-axis grid lines
                    },
                    title: {
                      display: true,
                      text: "Date",
                    },
                  },
                  y: {
                    grid: {
                      display: false, // Disable x-axis grid lines
                    },
                    title: {
                      display: true,
                      text: "Number of Opportunities",
                    },
                  },
                },
                plugins: {
                  title: {
                    display: true,
                    text: "Monthly Inbound Opportunities Created Since 2019",
                    font: {
                      size: 18,
                    },
                  },
                },
              },
            }
          ]
        ))
        setLoading(false)
        setQuestion(null)
      } else if (question.toLowerCase().includes("analyze seasonal patterns")) {
        setChatArray(prevChatArray => (
          [
            ...prevChatArray,
            {
              question,
              answer: "Certainly! I'd be happy to analyze the seasonal patterns in the inbound opportunities data. To do this, we'll need to aggregate the data by month across all years and visualize it. \n Let's get started. \n I've analyzed the seasonal patterns in the inbound opportunities data. Let's take a look at the results. \n First, here's a visualization of the average monthly inbound opportunities:",
              chartMessage: `This bar chart shows the average number of inbound opportunities for each month across all years in the dataset. Now, let's break down the findings: \n 1. Seasonal Trends: \n > • The first quarter of the year (January to March) shows the highest number of inbound opportunities. \n > • There's a noticeable dip in the middle of the year, particularly in June. \n > • The number of opportunities tends to increase again towards the end of the year, but not to the same levels as the first quarter. \n 2. Key Statistics: \n > •Total opportunities: 4739 \n > • Average monthly opportunities: 394.92 \n > • Month with most opportunities: 3.0 (Avg: 58.78) \n > • Month with least opportunities: 12.0 (Avg: 30.22) \n 3. Observations: \n > • March has the highest average number of inbound opportunities (58.78 per year), followed closely by February (53.44) and January (51.89). \n > • December has the lowest average number of inbound opportunities (30.22 per year). \n > • There's a significant difference between the highest and lowest months, with March having nearly twice as many opportunities as December on average. \n 4. Possible Explanations: \n > • The high number of opportunities in Q1 (January-March) could be due to new year budget allocations and planning in many businesses. \n > • The dip in the middle of the year (June-August) might be related to summer holidays and vacation periods. \n > • The slight increase towards the end of the year could be associated with businesses trying to use remaining budgets before the year ends. \n 5. Implications: \n > • Marketing and sales efforts might be most effective if intensified during the first quarter of the year. \n > • There may be an opportunity to develop strategies to boost inbound opportunities during the slower summer months. \n > • The team might want to investigate why December has significantly fewer opportunities and consider ways to improve performance during this month. \n Would you like to explore any specific aspect of these seasonal patterns further? For example, we could: \n > 1. Compare the seasonal patterns across different years to see if they're consistent. \n > 2. Analyze if certain types of opportunities or industries follow different seasonal patterns. \n > 3. Investigate if there's any correlation between the number of opportunities and their success rates in different seasons. \n Let me know what you'd like to focus on next!`,
              suggestions: ["Compare Seasonal patterns across different years.", "Analyze if certain types of inbound opportunities show different seasonal patterns.", "Investigate the correlation between inbound opportunities and their success rates by season."],
              charts: true,
              toastChartWidthClassName: 'w-full h-[60vh]',
              tileName: "Average monthly inbound opportunities (Seasonal Pattern)",
              type: "chart",
              toastChartData: {
                labels: chatData2.map((data) => data.month),
                datasets: [
                  {
                    label: "Dataset 1",
                    data: chatData2.map((data) => data.avgOpportunities),
                    backgroundColor: ["#73D297"],
                    borderRadius: 0,
                    // categoryPercentage: 0.1,
                    // barPercentage: 2.0,
                  }
                ],
              },
              toastChartOptions: {
                scales: {
                  x: {
                    grid: {
                      display: false, // Disable x-axis grid lines
                    },
                    title: {
                      display: true,
                      text: "Month",
                    },
                  },
                  y: {
                    grid: {
                      display: false, // Disable x-axis grid lines
                    },
                    title: {
                      display: true,
                      text: "Average Number of Opportunities",
                    },
                  },
                },
                plugins: {
                  title: {
                    display: true,
                    text: "Average monthly inbound opportunities (Seasonal Pattern)",
                    font: {
                      size: 18,
                    },
                  },
                },
              },
            }
          ]
        ))
        setLoading(false)
        setQuestion(null)
      } else if (question.toLowerCase().includes("compare seasonal patterns")) {
        setChatArray(prevChatArray => (
          [
            ...prevChatArray,
            {
              question,
              answer: " Certainly! Let's compare the seasonal patterns across different years to see if they're consistent or if there are any notable changes over time.",
            }
          ]
        ))
        setTimeout(() => {
          setChatArray((prevChatArray) => {
            const updatedChatArray = [...prevChatArray];
            if (updatedChatArray.length > 0) {
              updatedChatArray[updatedChatArray.length - 1] = {
                ...updatedChatArray[updatedChatArray.length - 1],
                answer: " Certainly! Let's compare the seasonal patterns across different years to see if they're consistent or if there are any notable changes over time. \n I've compared the seasonal patterns of inbound opportunities across different years. \n Here's a heatmap visualization that illustrates the number of opportunities by month for each year:",
                chartMessage: "Observations: \n - \n Peak Periods: \n > • January: High number of opportunities, particularly in 2016 and 2021. \n > • March: Significant peaks in 2016 and 2021.  \n > • July and September: Notable increases in opportunities in 2018 and 2019. \n > • October: Consistently high opportunities across multiple years. \n Low Periods: \n  > • February: Generally lower opportunities, except for a spike in 2021. \n  > • April, May, June: Moderate to low opportunities, with a few exceptions like May 2018. \n  > • November and December: Typically lower opportunities, reflecting the code freeze period you mentioned. \n Trends Over the Years: \n > • The number of opportunities shows variability with certain years (like 2016, 2018, 2019) having more pronounced peaks. \n > • > A notable drop in the number of opportunities is visible from 2022 onwards, \n - \n Correlation with Retail Code Freeze \n Retail companies often implement a code freeze before Black Friday, which typically happens in November. This means: \n > • Pre-Black Friday (July - October): \n > There are higher activities in opportunities, aligning with preparations and campaigns leading up to the holiday season. \n > Noticeable peaks in September and October support this pattern, indicating increased engagement before the freeze. \n > • During Code Freeze (November - December): \n > Opportunities drop significantly, as seen with low numbers in these months. This aligns with the expected slowdown in new initiatives due to the freeze. \n - \n Insights for SaaS Referral Marketing \n > • Target Campaigns Early: Increase marketing efforts in early months (January, March) and pre-Black Friday months (July to October) to capture the heightened interest. \n > • Plan Around Code Freeze: Focus on securing opportunities well before the code freeze period (November onwards) to ensure deals are closed when companies are still actively seeking solutions. \n > • Adapt to Seasonal Variability: Be prepared for fluctuations, with strategies tailored for both high and low opportunity periods to maintain steady growth. \n These insights can help optimize marketing strategies, align sales efforts with seasonal trends, and ensure the timing of campaigns maximizes inbound opportunities.",
                suggestions: ["Explore when to start marketing campaigns with buyer seasonality optimization.", "How do major industry events affect inbound opportunities by month?", "How do inbound opportunities from different sources perform in peak vs. low periods?"],
                heatMap: true,

              }
            }
            return updatedChatArray;
          });
          setLoading(false)
        }, 3000);
        setQuestion(null)
      } else if (question.toLowerCase().includes("marketing campaigns with buyer seasonality optimization")) {
        setChatArray(prevChatArray => (
          [
            ...prevChatArray,
            {
              question,
              answer: "Let’s first figure your inbound lead form fill to deal cycle length so we can factor that into our campaign start dates to optimize campaign performance given your seasonality.",
              chartMessage: "Looks like 50% of your inbound leads close within a month with 75% of them closing within 60 days. Given these numbers here are my recommendations: \n - \n Optimal Campaign Timing \n 1. Maximizing Opportunities Before Black Friday Code Freeze: \n > Start Campaigns by Early July: Given that opportunities peak in September and October, beginning your campaigns by early July ensures that you’re in front of prospects well before the pre-Black Friday surge. This will give you sufficient time to engage and nurture leads through the 60-day deal cycle. \n 2. Post-Black Friday Strategy: \n > Early November: Since many companies enter a code freeze in November, aim to complete your campaigns and close deals before this period. You might want to have special offers or final push campaigns in October to ensure deals are locked in before the freeze begins. \n 3. Reengage After Code Freeze: \n > Early January: Begin new marketing campaigns right after the code freeze ends. This will align with the high opportunity period seen in January, allowing you to capture renewed interest as companies resume their activities. \n - \n Summary Timeline \n > • Campaign Launch: Early July \n > • Intensify Efforts: Mid-July to Mid-August \n > • Final Push: October (before code freeze) \n > • Post-Freeze Reengagement: Early January \n By aligning your marketing campaigns with these timeframes, you can better leverage the observed seasonal patterns and deal cycle length, ensuring that you maximize opportunities and close deals effectively.",
              suggestions: ["How can we adjust campaign messaging to align with different phases of the deal cycle?", "What specific tactics can we use to reengage leads effectively in early January?", "Can we analyze the performance of past campaigns to refine these recommended timings?"],
              charts: true,
              toastChartWidthClassName: 'w-full h-[60vh]',
              tileName: "Average monthly inbound opportunities (Seasonal Pattern)",
              type: "chart",
              toastChartData: {
                labels: chatData3.map((data) => data.month),
                datasets: [
                  {
                    label: "Dataset 1",
                    data: chatData3.map((data) => data.avgOpportunities),
                    backgroundColor: ["#73D297"],
                    borderRadius: 0,
                    // categoryPercentage: 0.1,
                    // barPercentage: 2.0,
                  }
                ],
              },
              toastChartOptions: {
                scales: {
                  x: {
                    grid: {
                      display: false, // Disable x-axis grid lines
                    },
                    title: {
                      display: true,
                      text: "Month",
                    },
                  },
                  y: {
                    grid: {
                      display: false, // Disable x-axis grid lines
                    },
                    title: {
                      display: true,
                      text: "Record Count",
                    },
                  },
                },
                plugins: {
                  title: {
                    display: true,
                    text: "Age Bucket",
                    font: {
                      size: 18,
                    },
                  },
                },
              },
            }
          ]
        ))
        setLoading(false)
        setQuestion(null)
      } else if (question.toLowerCase().includes("hubspot for my marketing operations lead")) {
        setChatArray(prevChatArray => (
          [
            ...prevChatArray,
            {
              question,
              answer: "Certainly creating the following tasks: ",
            }
          ]
        ))
        setTimeout(() => {
          setChatArray((prevChatArray) => {
            const updatedChatArray = [...prevChatArray];
            if (updatedChatArray.length > 0) {
              updatedChatArray[updatedChatArray.length - 1] = {
                ...updatedChatArray[updatedChatArray.length - 1],
                answer: "Certainly creating the following tasks:- ",
                addForm: true,
                suggestions: ["Cancel", "Submit"]
                // chartMessage: "Tasks created. Is there anything else I can do for you?",
              };
            }
            return updatedChatArray;
          });
          setLoading(false)
        }, 5000);
        setQuestion(null)
      } else if (question.toLowerCase().includes("submit")) {
        setChatArray(prevChatArray => (
          [
            ...prevChatArray,
            {
              answer: "Tasks created. Is there anything else I can do for you? ",
            }
          ]
        ))
        setLoading(false)
        setQuestion(null)
      }
      else if (question.toLowerCase().includes("summary and recommendations to suzie via slack")) {
        setChatArray(prevChatArray => (
          [
            ...prevChatArray,
            {
              question,
              answer: "No problem sending Dashboard to Suzie via slack now.",
              // suggestions: ["1", "2", "3"],
              // chartMessage: "Looks like 50% of your inbound leads close within a month with 75% of them closing within 60 days. Given these numbers here are my recommendations: \n - \n Optimal Campaign Timing \n 1. Maximizing Opportunities Before Black Friday Code Freeze: \n > Start Campaigns by Early July: Given that opportunities peak in September and October, beginning your campaigns by early July ensures that you’re in front of prospects well before the pre-Black Friday surge. This will give you sufficient time to engage and nurture leads through the 60-day deal cycle. \n 2. Post-Black Friday Strategy: \n > Early November: Since many companies enter a code freeze in November, aim to complete your campaigns and close deals before this period. You might want to have special offers or final push campaigns in October to ensure deals are locked in before the freeze begins. \n 3. Reengage After Code Freeze: \n > Early January: Begin new marketing campaigns right after the code freeze ends. This will align with the high opportunity period seen in January, allowing you to capture renewed interest as companies resume their activities. \n - \n Summary Timeline \n > • Campaign Launch: Early July \n > • Intensify Efforts: Mid-July to Mid-August \n > • Final Push: October (before code freeze) \n > • Post-Freeze Reengagement: Early January \n By aligning your marketing campaigns with these timeframes, you can better leverage the observed seasonal patterns and deal cycle length, ensuring that you maximize opportunities and close deals effectively."
            }
          ]
        ))
        setLoading(false)
        setQuestion(null)
        setTimeout(() => {
          localStorage.setItem("sendToSuzie", "true")
          setActiveCopilotComp(3)
        }, 1000);
      }
      else {
        setChatArray(prevChatArray => (
          [
            ...prevChatArray,
            {
              question: question
            }
          ]
        ))
        setQuestion(null)
        const orgParam = new URLSearchParams(window.location.search).get('org');
        let organization = jwtDecode(jwtToken)?.organization_domain;
        if (orgParam) {
          const [password, orgName] = orgParam.split(' ');
          const domainPassword = import.meta.env.VITE_DOMAIN_PASSWORD;
          if (password === domainPassword) {
            organization = orgName + ".com";
          }
        }
        let sessionId
        if (localStorage.getItem("session_id")) {
          sessionId = localStorage.getItem("session_id")
        }
        else {
          sessionId = null
        }
        const payload = {
          session_id: sessionId,
          user_id: jwtDecode(jwtToken)?.id,
          question: question,
          organization: organization,
          query_id: chat_id
        };
        let response = await getGenericResponse(payload);
        localStorage.setItem("session_id", response.data.session_id)
        pollAsyncData(response.data.session_id);
      }
    }
  };

  const pollAsyncData = async (sessionId) => {
    let response
    do {
      response = await asyncData({ session_id: sessionId });
      const { data } = response.data;

      const codeMatch = data?.match(/```python([\s\S]*?)```/);
      const pythonCode = codeMatch ? codeMatch[1].trim() : null;

      if (data != null && response.data.status !== 'done') {
        const cleanedData = data.replace(/Currently I am trying to generate a chart based on your query and results generated. This will just take a few seconds./, 'Currently I am trying to generate a chart based on your query and results generated. This will just take a few seconds.').replace(/```python[\s\S]*?```/, '').replace(/Answer:/, '').replace(/follow-up questions: \[.*?\]/, '').trim();

        setChatArray((prevChatArray) => {
          const updatedChatArray = [...prevChatArray];
          if (updatedChatArray.length === 0) {
            updatedChatArray.push({
              answer: cleanedData,
              suggestions: [],
              // chartData: cleanedData,
            });
          } else {
            updatedChatArray[updatedChatArray.length - 1] = {
              ...updatedChatArray[updatedChatArray.length - 1],
              answer: cleanedData,
              suggestions: [],
              // chartData: cleanedData,
              // charts: pythonCode ? [...updatedChatArray[updatedChatArray.length - 1].charts, pythonCode] : updatedChatArray[updatedChatArray.length - 1].charts
            };
          }
          return updatedChatArray;
        });
      }

      if (response.data.status === 'done') {
        setLoading(false);
        setChatArray((prevChatArray) => {
          const updatedChatArray = [...prevChatArray];
          if (updatedChatArray.length > 0) {
            updatedChatArray[updatedChatArray.length - 1] = {
              ...updatedChatArray[updatedChatArray.length - 1],
              answer: response.data.cleanedData,
              suggestions: response.data.followUpQuestions,
              charts: response.data.pythonCode ? [response.data.pythonCode] : null,
              chartMessage: response.data.graphAnswer,
              chartType: response.data.graphAnswer ? "python" : null,
              query_id: response.data.query_id,
              postgres_query: response.data.postgres_query,
              topic: response.data.topic
            };
          }
          return updatedChatArray;
        });
      }
      await new Promise(resolve => setTimeout(resolve, 1000));

    } while (response.data.status !== 'done')
  };


  const handlePressEnter = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };
  useEffect(() => {
    if (isFollowupClicked === true) {
      setInputFilled(true)
      handleSend()
      setIsFollowupClicked(false)
    }
  }, [isFollowupClicked]);
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) {
      // If no file is selected, clear the attached file
      setIsFileAttached(false)
      setAttachedFile(null);
      return;
    }

    // Check if file size is less than 1MB
    const maxFileSize = 1 * 1024 * 1024; // 1MB in bytes
    if (file.size > maxFileSize) {
      message.error("File size should be less than 1MB");
      return;
    }

    setInputFilled(true);
    console.log(attachedFile, "attachhhhhhhhhdfsdfsfdsh");

    setTimeout(() => {
      setIsFileAttached(true)
      setAttachedFile(file);
      fileInputRef.current.value = '';
    }, 1000);
  };
  const handleUpload = async (chat_id) => {
    if (!attachedFile) {
      message.error("No file selected for upload.");
      return;
    }
    if (!(attachedFile instanceof Blob)) {
      console.error("uploadedFile is not a Blob or File object.");
      return;
    }

    try {
      // Pre-signed URL fetch
      const response = await uploadToS3({ query_id: chat_id });
      const { uploadURL } = response.data;

      if (!uploadURL) {
        throw new Error("Pre-signed URL not provided in the response.");
      }

      // Extract the file key from the uploadURL
      const fileKey = uploadURL.split('?')[0];

      // Actual upload
      const options = {
        headers: {
          'Content-Type': 'text/csv',
        },
      };

      await axios.put(uploadURL, attachedFile, options);

      // Construct the file URL
      const fileURL = `https://${fileKey}`;

      // message.success("File uploaded successfully");
      console.log("File URL:", fileURL);
      // You can now use the file URL as needed
    } catch (error) {
      console.error("Error uploading file:", error);
      message.error("Failed to upload file to S3.");
    }
  };
  const handleSuggestionClick = () => {
    setInputFilled(true);
    handleSend()
  }
  const onSuggestionClick = (suggestion) => {
    console.log("Suggestion clicked:", suggestion);
    setQuestion(suggestion);
    handleSuggestionClick();
  };
  return (
    <>
      <div className={`flex items-center ${chatMode == 0 ? "fixed left-[22%] w-full" : `w-full`} bottom-[3%]`}>
        <div className={`border bg-[#E9EDF1] p-1 ${chatMode == 0 ? "w-[70%]" : ``}`} style={chatMode !== 0 ? { width: `${siderWidth}px` } : {}}>
          {chatMode == 0 && chatArray[chatArray.length - 1]?.suggestions && <>
            <div className="flex flex-wrap mt-1 justify-center items-center gap-4 w-full">
              {/* <span className="text-[12px] text-[grey] ml-2 my-2 p-1">Suggested Prompts </span> */}
              {chatArray[chatArray.length - 1]?.suggestions?.map((suggestion, index) => (
                <Button onClick={() => onSuggestionClick(suggestion)} key={index} className="px-4 py-2 mt-1 text-[#9254DE] bg-[#EFDBFF] flex items-center text-[14px] cursor-pointer transition duration-300 ease-in-out">
                  <StarFilled className="" /> {suggestion}
                </Button>
              ))}
            </div>
          </>}
          <div className={`border border-[#E9EDF1] ${chatMode == 0 ? "shadow-xl px-2 p-2" : "px-1"} flex justify-center items-center`}>
            <div className={`flex gap-2 justify-center items-center ${chatMode == 0 ? "gap-5 w-[95%]" : "w-[90%]"}`}>
              {isFileAttached &&
                <div className="flex justify-center items-center gap-2 absolute -top-6 left-1 bg-[#8EA9D0] text-white text-xs rounded p-2 shadow-md">
                  1 File Uploaded
                </div>
              }
              <div className="w-full">
                <div className="flex items-center">
                  {chatMode == 0 &&
                    <div className="mr-2">
                      <Button className="flex items-center justify-center pl-1" onClick={handleFileChange}> <PaperClipOutlined /></Button>
                    </div>
                  }
                  <TextArea
                    autoSize={{ minRows: 1, maxRows: 5 }}
                    value={question}
                    rows={rows}
                    onChange={handleInputChange}
                    onPressEnter={handlePressEnter}
                    placeholder="Message CoPilot"
                    className={`${chatMode == 0 ? "text-xl " : "text-[14px] "} w-[100%] border laterTextArea`}
                    autoFocus
                  />
                  <div
                    className={`flex justify-center items-center gap-2 border-2 ${chatMode == 0 ? "p-2" : "p-1"} ${inputFilled ? "bg-[#F7F8FA] cursor-pointer" : "bg-white cursor-not-allowed"}`}
                    onClick={handleSend}
                  >
                    <ArrowRightOutlined style={{ color: inputFilled ? "black" : "grey" }} />
                  </div>
                </div>
              </div>
            </div>
            <div className={`flex justify-center items-center gap-5 ${chatMode == 0 ? "" : "ml-1"} mt-0.5`}>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default InputBox;
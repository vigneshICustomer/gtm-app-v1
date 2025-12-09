import React from "react";
import { jwtDecode } from "jwt-decode";
import { v4 as uuidv4 } from "uuid";
import axios from "axios";
import * as chatServices from "../../../services/chatServices";

// This component handles special responses for b2c.com organization
const B2CResponseHandler = ({
  question,
  organization,
  setChatArray,
  chatArray,
  setLoading,
  navigate,
  activeSession,
  setActiveSession,
  user_id,
  chat_id,
}) => {
  const handleB2CResponses = () => {
    
    // Helper function to check if input contains key phrases
    const containsKeyPhrases = (input, phrases) => {
      const normalizedInput = input.toLowerCase().trim();
      return phrases.some(phrase => normalizedInput.includes(phrase));
    };
    
    // Special case for navigating to audiences page - check for exact match first, then fallback to key phrases
    const segmentKeywords = [
      "segment", "segmt", "seghment", "loyalist", "loyal", "loghalty", "shopper", "active", "12 weeks", "snacks"
    ];
    
    // The exact prompt that should navigate to the audiences page
    const exactAudiencePrompt = "Create a segment of loyalist shoppers who were active in the last 12 weeks but did not purchase snacks";
    
    if (
      question.toLowerCase().trim() === exactAudiencePrompt.toLowerCase().trim()) {
      
      // Save the audience navigation to chat history using talkableresponse
      // We already have the organization from props
      // We need to get the user_id from the activeSession or create a new one
      
      // Create a result object for the audience navigation
      const resultObj = {
        question: question,
        topic: "Audience Segment Creation",
        result: "Let me take you to our Segment builder",
        date: new Date().toISOString(),
        chart_response: {},
        postgres_query: "",
        postgres_result: "[]",
        query_id: chat_id,
        visuals: false,
        onlySummary: true
      };
      
      // Create API data for the canned response
      const apiData = {
        Status: 'PASS',
        result: resultObj
      };
      
      // Call the talkableresponse service to save to database
      chatServices.talkableresponse({
        session_id: activeSession,
        user_id: user_id,
        question: question,
        organization: organization,
        apiData: apiData
      })
      .then(response => {
        console.log('Saved audience navigation to chat history:', response.data);
        
        // Update session ID if a new one was created
        if (response.data && response.data.status === "success" && response.data.session_id) {
          setActiveSession(response.data.session_id);
          navigate(
            `${window.location.pathname}?session_id=${response.data.session_id}`,
            { replace: true }
          );
        }
      })
      .catch(error => {
        console.error('Error saving audience navigation to chat history:', error);
      });
      
      // Keep loading state for 3 seconds, then update chat array and navigate after 2 more seconds
      setTimeout(() => {
        // After 3 seconds, update chat array with response and set loading to false
        setChatArray((prevChatArray) => {
          const updatedChatArray = [...prevChatArray];
          if (updatedChatArray.length > 0) {
            updatedChatArray[updatedChatArray.length - 1] = {
              ...updatedChatArray[updatedChatArray.length - 1],
              answer: "Let me take you to our Segment builder",
              query_id: chat_id
            };
          }
          return updatedChatArray;
        });
        
        // Set loading to false
        setLoading(false);
        
        // After showing the message, wait 2 more seconds and then navigate
        setTimeout(() => {
          navigate("/audiences", { replace: true });
        }, 4000);
      }, 3000);
      
      return { handled: true };
    }
    
    // Define all available prompts in order
    const allPrompts = [
      "sales trends for snacks for last 12 weeks with yoy comparison",
      "what is the sales share by these classes and how much has it changed",
      "which are top performing brands and which brands are gaining or losing",
      "what are shopper metrics for snacks?",
      "provide me more insights into snacks shoppers",
      "create a segment of loyalist shoppers who were active in the last 12 weeks but did not purchase snacks"
    ];
    
    // Helper function to normalize text for comparison
    function normalizeText(text) {
      return text.toLowerCase().trim().replace(/[.,;:!?]+$/, "");
    }
    
    // Check if the current question matches any prompt
    const normalizedQuestion = normalizeText(question);
    const currentPromptIndex = allPrompts.findIndex(
      prompt => normalizeText(prompt) === normalizedQuestion || normalizedQuestion.includes(normalizeText(prompt))
    );
    
    // Check if this is the first prompt in the conversation
    const isFirstPrompt = chatArray => {
      // If chatArray is empty or has only one item (the current question), this is the first prompt
      return !chatArray || chatArray.length <= 1;
    };
    
    // Special case for specific prompts - check for exact matches first
    const exactMatches = allPrompts.some(prompt => 
      normalizeText(question) === normalizeText(prompt)
    );
    
    // If there's an exact match or it matches the pattern
    if (exactMatches || 
      // Match any of the prompts by keywords
      normalizedQuestion.includes("sales trends") ||
      normalizedQuestion.includes("sales share") ||
      normalizedQuestion.includes("top performing brands") ||
      normalizedQuestion.includes("shopper metrics") ||
      normalizedQuestion.includes("insights into snacks") ||
      normalizedQuestion.includes("loyalist shoppers")
    ) {
      // Chart data from the provided images
      const chartData = [
        {
          period: "2024 11 wk4",
          "Sales $": 22330081,
          "Sales $ LY": 20062966,
        },
        {
          period: "2024 12 wk1",
          "Sales $": 23042389,
          "Sales $ LY": 20536889,
        },
        {
          period: "2024 12 wk2",
          "Sales $": 20202954,
          "Sales $ LY": 18299777,
        },
        {
          period: "2024 12 wk3",
          "Sales $": 21308813,
          "Sales $ LY": 19179850,
        },
        {
          period: "2024 12 wk4",
          "Sales $": 20443519,
          "Sales $ LY": 18369454,
        },
        {
          period: "2025 01 wk1",
          "Sales $": 20732796,
          "Sales $ LY": 18527968,
        },
        {
          period: "2025 01 wk2",
          "Sales $": 24074262,
          "Sales $ LY": 21533329,
        },
        {
          period: "2025 01 wk3",
          "Sales $": 23150673,
          "Sales $ LY": 20707221,
        },
        {
          period: "2025 01 wk4",
          "Sales $": 22280546,
          "Sales $ LY": 20163390,
        },
        {
          period: "2025 02 wk1",
          "Sales $": 21585316,
          "Sales $ LY": 19605192,
        },
        {
          period: "2025 02 wk2",
          "Sales $": 22009931,
          "Sales $ LY": 19757568,
        },
        {
          period: "2025 02 wk3",
          "Sales $": 24338845,
          "Sales $ LY": 22006043,
        },
      ];

      // Table data from the provided images
      let tableData = [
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
        },
        {
          category: "FRITO LAY",
          "Sales $": 55148735,
          "% Chg": 13.2,
          "Reg $": 32267568,
          "% Chg_reg": 14.5,
          "Promo $": 22650592,
          "% chg_promo": 10.9,
        },
        {
          category: "CRACKERS",
          "Sales $": 41318436,
          "% Chg": 4.8,
          "Reg $": 21982909,
          "% Chg_reg": 7.7,
          "Promo $": 18713599,
          "% chg_promo": 25.7,
        },
        {
          category: "COOKIES",
          "Sales $": 38047474,
          "% Chg": 4.4,
          "Reg $": 21412092,
          "% Chg_reg": -14.9,
          "Promo $": 16294987,
          "% chg_promo": 57.9,
        },
        {
          category: "DSD SALTY SNACKS",
          "Sales $": 14493641,
          "% Chg": 4.4,
          "Reg $": 10189676,
          "% Chg_reg": 15.6,
          "Promo $": 4158969,
          "% chg_promo": -15.6,
        },
      ];

      // Create appropriate chart data based on the query
      let plotlyData;
      let analysisText;
      let shareTableData;
      let shopperMetricsData;
      let brandsTableData;

      if (
        question.toLowerCase().trim() ===
        "which are top performing brands and which brands are gaining or losing"
      ) {
        // Table data for top performing brands - exact data from the image
        brandsTableData = [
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
          },
          {
            "": "OREO",
            "Sales $": "$7,874,905",
            "Sales $ Chg": "60.6",
            Share: "2.80%",
            "Shr Chg": "0.9",
          },
          {
            "": "LAYS",
            "Sales $": "$7,334,784",
            "Sales $ Chg": "34.8",
            Share: "2.60%",
            "Shr Chg": "0.5",
          },
          {
            "": "DORITOS",
            "Sales $": "$6,854,595",
            "Sales $ Chg": "13.5",
            Share: "2.50%",
            "Shr Chg": "0.0",
          },
          {
            "": "FRITO-LAY MP",
            "Sales $": "$5,951,760",
            "Sales $ Chg": "15.5",
            Share: "2.10%",
            "Shr Chg": "0.1",
          },
          {
            "": "CHEETOS",
            "Sales $": "$5,799,011",
            "Sales $ Chg": "2.8",
            Share: "2.10%",
            "Shr Chg": "(0.2)",
          },
          {
            "": "KASHI",
            "Sales $": "$5,700,587",
            "Sales $ Chg": "28.2",
            Share: "2.10%",
            "Shr Chg": "0.3",
          },
          {
            "": "NATURE VALLEY",
            "Sales $": "$5,481,594",
            "Sales $ Chg": "-3.3",
            Share: "2.00%",
            "Shr Chg": "(0.3)",
          },
          {
            "": "FIBER ONE",
            "Sales $": "$5,382,361",
            "Sales $ Chg": "107",
            Share: "1.90%",
            "Shr Chg": "0.9",
          },
          {
            "": "PRINGLES",
            "Sales $": "$4,940,830",
            "Sales $ Chg": "18.9",
            Share: "1.80%",
            "Shr Chg": "0.1",
          },
          {
            "": "CHEEZ-IT",
            "Sales $": "$4,479,152",
            "Sales $ Chg": "17.2",
            Share: "1.60%",
            "Shr Chg": "0.1",
          },
          {
            "": "POP-TARTS",
            "Sales $": "$4,281,178",
            "Sales $ Chg": "-1.4",
            Share: "1.50%",
            "Shr Chg": "(0.2)",
          },
          {
            "": "PEPPERIDGE FARM",
            "Sales $": "$4,187,738",
            "Sales $ Chg": "12.1",
            Share: "1.50%",
            "Shr Chg": "0.0",
          },
          {
            "": "SUNCHIPS",
            "Sales $": "$4,125,283",
            "Sales $ Chg": "36.2",
            Share: "1.50%",
            "Shr Chg": "0.3",
          },
          {
            "": "JACK LINKS",
            "Sales $": "$4,049,769",
            "Sales $ Chg": "28.4",
            Share: "1.50%",
            "Shr Chg": "0.2",
          },
          {
            "": "KELLOGG'S",
            "Sales $": "$3,708,211",
            "Sales $ Chg": "25.8",
            Share: "1.30%",
            "Shr Chg": "0.2",
          },
          {
            "": "SPECIAL K",
            "Sales $": "$3,330,436",
            "Sales $ Chg": "4.4",
            Share: "1.20%",
            "Shr Chg": "(0.1)",
          },
          {
            "": "CHIPS AHOY!",
            "Sales $": "$3,187,679",
            "Sales $ Chg": "27.2",
            Share: "1.10%",
            "Shr Chg": "0.1",
          },
          {
            "": "RUFFLES",
            "Sales $": "$3,140,441",
            "Sales $ Chg": "13.7",
            Share: "1.10%",
            "Shr Chg": "0.0",
          },
          {
            "": "QUAKER",
            "Sales $": "$2,887,746",
            "Sales $ Chg": "68",
            Share: "1.00%",
            "Shr Chg": "0.4",
          },
          {
            "": "WHEAT THINS",
            "Sales $": "$2,865,929",
            "Sales $ Chg": "-6.8",
            Share: "1.00%",
            "Shr Chg": "(0.2)",
          },
          {
            "": "SNYDERS",
            "Sales $": "$2,815,481",
            "Sales $ Chg": "42",
            Share: "1.00%",
            "Shr Chg": "0.2",
          },
          {
            "": "ORVILLE REDENBACHER",
            "Sales $": "$2,708,415",
            "Sales $ Chg": "4.7",
            Share: "1.00%",
            "Shr Chg": "(0.1)",
          },
          {
            "": "RITZ",
            "Sales $": "$2,653,736",
            "Sales $ Chg": "10.3",
            Share: "1.00%",
            "Shr Chg": "0.0",
          },
          {
            "": "ROLD GOLD",
            "Sales $": "$2,653,095",
            "Sales $ Chg": "0",
            Share: "1.00%",
            "Shr Chg": "(0.1)",
          },
        ];

        // Analysis text with bolded recommendation
        analysisText =
          'Private Label 1 and Private Label 2 are the top 2 brands, but PL1 is losing share & PL 2 is gaining share within Snacks\n\n**Recommendation:** Develop a strategy to "Re-invent" PL1. Each class should take a deep dive to see where the opportunity exists, for instance, chips';

        // Create a combined bar and line chart for brands that exactly matches the reference image
        const brandLabels = brandsTableData.slice(1, 31).map((item, index) => ({
          label: item[""],
          id: `brand-${index}`
        }));
        const salesValues = brandsTableData.slice(1, 31).map((item, index) => {
          const salesStr = item["Sales $"];
          return {
            value: salesStr ? parseFloat(salesStr.replace(/[^0-9.-]+/g, "")) : 0,
            id: `sales-${index}`
          };
        });
        
        // Use the actual percentage change values from the brandsTableData array
        const percentageChanges = brandsTableData.slice(1, 31).map((item, index) => {
          // Convert string to number, handling special cases
          const chgStr = item["Sales $ Chg"];
          return {
            value: chgStr ? parseFloat(chgStr) : 0,
            id: `pct-${index}`
          };
        });
        
        plotlyData = {
          data: [
            {
              x: brandLabels,
              y: salesValues,
              type: "bar",
              name: "Sales $",
              marker: { color: "#2966BC" },
              width: 0.7, // Slightly wider bars to match the image
            },
            {
              x: brandLabels,
              y: percentageChanges,
              type: "scatter",
              mode: "lines+markers",
              name: "Sales $ % Chg",
              yaxis: "y2",
              line: { color: "#FF8C00", width: 2 },
              marker: { size: 5, color: "#FF8C00" },
            },
          ],
          layout: {
            autosize: true, // Let it resize with the container
            margin: { t: 20, r: 50, b: 120, l: 60 },
            paper_bgcolor: "white",
            plot_bgcolor: "white",
            barmode: "group",
            bargap: 0.2,
            bargroupgap: 0.1,
            xaxis: {
              showgrid: false,
              zeroline: false,
              tickangle: 90, // Vertical labels
              tickfont: { size: 9 },
            },
            yaxis: {
              title: "",
              showgrid: true,
              gridcolor: "#E5E5E5",
              zeroline: true,
              zerolinecolor: "#E5E5E5",
              tickformat: "$,",
              range: [0, 40000000], // Match the image
              tickfont: { size: 10 },
            },
            yaxis2: {
              title: "",
              titlefont: { color: "#FF8C00" },
              tickfont: { color: "#FF8C00" },
              overlaying: "y",
              side: "right",
              showgrid: false,
              range: [-20, 120], // Match the image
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

        // Set the table data
        tableData = brandsTableData;
      } else if (
        question.toLowerCase().trim() ===
        "what is the sales share by these classes and how much has it changed"
      ) {
        // Pie chart data for sales share with colors matching the provided image
        const salesData = [
          { category: "DC SALTY SNACKS", value: 23.9, color: "#4285F4" },  // Blue
          { category: "LUNCHBOX", value: 22.2, color: "#F8AE54" },         // Orange
          { category: "FRITO LAY", value: 19.9, color: "#E0E0E0" },        // Gray
          { category: "CRACKERS", value: 15.1, color: "#B6A6E9" },         // purple
          { category: "COOKIES", value: 13.7, color: "#4FC3F7" },          // Light blue
          { category: "DSD SALTY SNACKS", value: 5.2, color: "#8BC34A" },  // Green
        ];

        // Create pie chart
        plotlyData = {
          data: [
            {
              values: salesData.map((item) => item.value),
              labels: salesData.map((item) => item.category),
              type: "pie",
              textinfo: "label+percent",
              textposition: "inside",
              marker: {
                colors: salesData.map((item) => item.color),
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

        // Table data for share change
        shareTableData = [
          { category: "DC SALTY SNACKS", "% point Change": 0.9 },
          { category: "LUNCHBOX", "% point Change": 0.9 },
          { category: "FRITO LAY", "% point Change": 0.4 },
          { category: "CRACKERS", "% point Change": -0.9 },
          { category: "COOKIES", "% point Change": -0.9 },
          { category: "DSD SALTY SNACKS", "% point Change": -0.4 },
        ];

        // Analysis text
        analysisText =
          "Top gainers in share are DC Salty Snacks and Lunch box. Crackers and Cookies on the other hand have lost share of sales";
      } else if (
        question.toLowerCase().trim() ===
        "provide me more insights into snacks shoppers"
      ) {
        // Table data for Snacks shoppers under index in Loyalist RFV Segment
        const snackShopperInsightsData = [
          { "": "Share of $ Sales", "Company": "38.6%", "Snacks": "33.1%" },
          { "": "Loyalists", "Company": "38.6%", "Snacks": "33.1%" },
          { "": "Core", "Company": "20.0%", "Snacks": "19.9%" },
          { "": "Opportunity Basket Size", "Company": "16.6%", "Snacks": "18.6%" },
          { "": "Opportunity Trips", "Company": "5.0%", "Snacks": "5.1%" },
          { "": "Fringe", "Company": "10.8%", "Snacks": "11.3%" },
          { "": "Convenience", "Company": "8.9%", "Snacks": "11.9%" }
        ];
        
        // Analysis text with recommendation
        analysisText = "Snacks shoppers under index in Loyalist RFV Segment\n\n**Recommendation:** Focused marketing campaigns on loyalist segment";
        
        // Create a bar chart for shopper insights
        // Skip the first row which is the title "Share of $ Sales"
        const categories = snackShopperInsightsData.slice(1).map(item => item[""]);
        const companyValues = snackShopperInsightsData.slice(1).map(item => {
          return item["Company"] ? parseFloat(item["Company"].replace("%", "")) : 0;
        });
        const snacksValues = snackShopperInsightsData.slice(1).map(item => {
          return item["Snacks"] ? parseFloat(item["Snacks"].replace("%", "")) : 0;
        });
        
        plotlyData = {
          data: [
            {
              x: categories,
              y: companyValues,
              type: "bar",
              name: "Company",
              marker: { color: "#2966BC" }, // Blue color for Company
            },
            {
              x: categories,
              y: snacksValues,
              type: "bar",
              name: "Snacks",
              marker: { color: "#FF8C00" }, // Orange color for Snacks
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
              range: [0, 45], // Match the image y-axis range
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
        
        // Set the table data
        tableData = snackShopperInsightsData;
      } else if (
        question.toLowerCase().trim() ===
        "what are shopper metrics for snacks?"
      ) {
        // Table data for shopper metrics
        shopperMetricsData = [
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
            "": "DC SALTY SNACKS",
            "Trips/ Shopper": 2.44,
            "LY % chg": 7.1,
            "Units/ Trip": 1.6,
            "LY % chg_units": 7.9,
            "Avg Retail": "$3.09",
            "LY % chg_retail": 4.1,
          },
          {
            "": "DSD SALTY SNACKS",
            "Trips/ Shopper": 1.98,
            "LY % chg": 5.5,
            "Units/ Trip": 1.42,
            "LY % chg_units": 7.2,
            "Avg Retail": "$2.41",
            "LY % chg_retail": 12.0,
          },
          {
            "": "FRITO LAY",
            "Trips/ Shopper": 2.45,
            "LY % chg": 6.5,
            "Units/ Trip": 1.6,
            "LY % chg_units": 8.5,
            "Avg Retail": "$2.83",
            "LY % chg_retail": 10.8,
          },
          {
            "": "LUNCHBOX",
            "Trips/ Shopper": 2.8,
            "LY % chg": 5.4,
            "Units/ Trip": 1.9,
            "LY % chg_units": 8.4,
            "Avg Retail": "$2.33",
            "LY % chg_retail": 4.1,
          },
          {
            "": "Total Snacks",
            "Trips/ Shopper": 4.23,
            "LY % chg": 7.0,
            "Units/ Trip": 2.33,
            "LY % chg_units": 8.5,
            "Avg Retail": "$2.58",
            "LY % chg_retail": 5.5,
          },
          {
            "": "Total Food & Beverages",
            "Trips/ Shopper": 7.56,
            "LY % chg": 6.6,
            "Units/ Trip": 5.16,
            "LY % chg_units": 2.7,
            "Avg Retail": "$2.52",
            "LY % chg_retail": 4.2,
          },
          {
            "": "Total Company",
            "Trips/ Shopper": 10.66,
            "LY % chg": 4.7,
            "Units/ Trip": 7.85,
            "LY % chg_units": -1.9,
            "Avg Retail": "$5.79",
            "LY % chg_retail": 1.5,
          },
        ];

        // Analysis text with recommendation
        analysisText =
          "Trips per shopper in Snacks are up 7% outpacing food & beverages and total company.\n\n**Recommendation:** Leverage Lunchbox to drive more trips to Snacks and Company as they have the highest trips/shopper at 2.8";

        // No chart for this prompt, just table
        plotlyData = null;

        // Set the table data
        tableData = shopperMetricsData;
      } else {
        // Line chart for sales trends
        plotlyData = {
          data: [
            {
              x: chartData.map((item) => item.period),
              y: chartData.map((item) => item["Sales $"]),
              type: "scatter",
              mode: "lines+markers",
              name: "Sales $",
              line: { color: "#2966BC", width: 2 },
              marker: { size: 6, color: "#2966BC" },
            },
            {
              x: chartData.map((item) => item.period),
              y: chartData.map((item) => item["Sales $ LY"]),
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

        // Default analysis text for sales trends
        analysisText =
          "Sales are up by 11.2% driven by Promo which is up by 21.3%. Sales are shifting to 3 classes namely Lunchbox, Frito Lay, and DC Salty Snacks";
      }

      // Define all available prompts in order
      const allPrompts = [
        "sales trends for snacks for last 12 weeks with yoy comparison",
        "what is the sales share by these classes and how much has it changed",
        "which are top performing brands and which brands are gaining or losing",
        "what are shopper metrics for snacks?",
        "provide me more insights into snacks shoppers",
        "create a segment of loyalist shoppers who were active in the last 12 weeks but did not purchase snacks"
      ];
      
      // Find the current prompt index
      const currentPromptIndex = allPrompts.findIndex(
        prompt => normalizeText(question) === normalizeText(prompt) || 
                 normalizeText(question).includes(normalizeText(prompt))
      );
      
      // Get the next 3 prompts (wrapping around if needed)
      const getNextPrompts = (currentIndex) => {
        if (currentIndex === -1) {
          // If prompt not found, return the first 3
          return [allPrompts[0], allPrompts[1], allPrompts[2]];
        }
        
        const suggestions = [];
        for (let i = 1; i <= 3; i++) {
          const nextIndex = (currentIndex + i) % allPrompts.length;
          suggestions.push(allPrompts[nextIndex]);
        }
        return suggestions;
      };
      
      // Get the next 3 prompts based on the current prompt
      const nextPrompts = getNextPrompts(currentPromptIndex);
      
      // Log for debugging
      console.log("Current prompt index:", currentPromptIndex);
      console.log("Next prompts:", nextPrompts);
      
      // Create response object
      const responseObj = {
        answer: analysisText,
        suggestions: nextPrompts,
        visuals: true,
        data: [JSON.stringify(plotlyData)],
        chartType: "plotly",
        query_id: chat_id,
        postgres_query:
          "SELECT * FROM sales_data WHERE category IN ('DC SALTY SNACKS', 'LUNCHBOX', 'FRITO LAY', 'CRACKERS', 'COOKIES', 'DSD SALTY SNACKS') AND date >= CURRENT_DATE - INTERVAL '12 weeks'",
        topic:
          question.toLowerCase().trim() ===
          "what is the sales share by these classes and how much has it changed"
            ? "Snack Sales Share Analysis"
            : question.toLowerCase().trim() ===
              "which are top performing brands and which brands are gaining or losing"
            ? "Top Performing Brands Analysis"
            : question.toLowerCase().trim() ===
              "what are shopper metrics for snacks?"
            ? "Shopper Metrics Analysis"
            : question.toLowerCase().trim() ===
              "provide me more insights into snacks shoppers"
            ? "Snack Shopper Insights"
            : "Snack Sales Trends Analysis",
        tableData:
          question.toLowerCase().trim() ===
          "what is the sales share by these classes and how much has it changed"
            ? shareTableData
            : question.toLowerCase().trim() ===
              "which are top performing brands and which brands are gaining or losing"
            ? brandsTableData // Use brandsTableData specifically for this prompt
            : question.toLowerCase().trim() ===
              "what are shopper metrics for snacks?"
            ? shopperMetricsData
            : tableData,
        // Add flag to indicate this is a canned response that doesn't need async processing
        flag: true
      };
      
      // Force suggestions to always be included
      if (!responseObj.suggestions || responseObj.suggestions.length === 0) {
        // If no suggestions were generated, provide default next prompts
        responseObj.suggestions = [
          "what is the sales share by these classes and how much has it changed",
          "which are top performing brands and which brands are gaining or losing",
          "what are shopper metrics for snacks?"
        ];
      }
      
      // Function to save chat to history
      const saveToHistory = async () => {
        try {
          // Prepare data for saving to chat history
          const currentDate = new Date();
          const formattedDate = currentDate.toISOString();
          
          // Create a result object with the necessary data for the database
          const resultObj = {
            question: question,
            topic: responseObj.topic || "B2C Response",
            result: responseObj.answer || "B2C canned response",
            date: formattedDate,
            chart_response: plotlyData ? { data: [JSON.stringify(plotlyData)] } : {},
            postgres_query: responseObj.postgres_query || "SELECT * FROM sales_data",
            postgres_result: "[]",
            query_id: chat_id,
            flag: true, // Add flag to indicate this is a canned response that doesn't need async processing
            async_out: JSON.stringify({
              status: 'done',
              data: responseObj.answer,
              cleanedData: responseObj.answer,
              followUpQuestions: responseObj.suggestions,
              pythonCode: null,
              query_id: chat_id,
              postgres_query: responseObj.postgres_query || "SELECT * FROM sales_data",
              newTable: null,
              topic: responseObj.topic
            })
          };
          
          // Always create a new session when the user clicks "New Chat"
          // We can detect this by checking if the URL has a session_id parameter
          const urlParams = new URLSearchParams(window.location.search);
          const urlSessionId = urlParams.get('session_id');
          
          // If the URL doesn't have a session_id or it's different from activeSession,
          // it means the user has clicked "New Chat"
          const isNewChat = !urlSessionId || urlSessionId !== activeSession;
          
          // Use null to create a new session if it's a new chat, otherwise use the existing session
          const sessionToUse = isNewChat ? null : activeSession;
          
          // Add a console log to debug
          console.log('Active session:', activeSession);
          console.log('URL session ID:', urlSessionId);
          console.log('Is new chat:', isNewChat);
          console.log('Session to use:', sessionToUse);
          
          // Call the talkableresponse service directly
          console.log('Calling talkableresponse API with session_id:', sessionToUse);
          const response = await chatServices.talkableresponse({
            session_id: sessionToUse, // Use null to create a new session if it's a new chat
            user_id: user_id, // Use the user_id prop passed from AssistantInputBox
            question: question,
            organization: organization,
            apiData: {
              Status: 'PASS',
              result: resultObj
            }
          });
          
          // Always store the session_id for future prompts
          if (response && response.data && response.data.session_id) {
            console.log('Storing session_id for future prompts:', response.data.session_id);
            localStorage.setItem('b2c_canned_flow_session_id', response.data.session_id);
            localStorage.setItem('session_id', response.data.session_id);
            
            // Also update the activeSession state
            if (setActiveSession) {
              setActiveSession(response.data.session_id);
            }
            
            // Update URL with session_id
            if (navigate) {
              navigate(
                `${window.location.pathname}?session_id=${response.data.session_id}`,
                { replace: true }
              );
            }
          }
          
          console.log('Saved to chat history:', response.data);
          return true;
        } catch (error) {
          console.error('Error saving B2C response to chat history:', error);
          
          // Fallback to direct API call if the service fails
          try {
            const currentDate = new Date();
            const formattedDate = currentDate.toISOString();
            
            const resultObj = {
              question: question,
              topic: responseObj.topic || "B2C Response",
              result: responseObj.answer || "B2C canned response",
              date: formattedDate,
              chart_response: plotlyData ? { data: [JSON.stringify(plotlyData)] } : {},
              postgres_query: responseObj.postgres_query || "SELECT * FROM sales_data",
              postgres_result: "[]",
              query_id: chat_id
            };
            
            // Make a direct API call to save the chat
            const directResponse = await axios({
              method: 'post',
              url: '/api/getTalkableResponse',
              data: {
                session_id: activeSession || null, // Use existing session if available, otherwise create new
                user_id: user_id, // Use the user_id prop passed from AssistantInputBox
                question: question,
                organization: organization,
                apiData: {
                  Status: 'PASS',
                  result: resultObj
                }
              },
              headers: {
                'Content-Type': 'application/json'
              }
            });
            
            console.log('Saved to chat history (direct):', directResponse.data);
            
            // Update session ID if a new one was created
            if (directResponse.data && directResponse.data.status === "success" && directResponse.data.session_id) {
              setActiveSession(directResponse.data.session_id);
              navigate(
                `${window.location.pathname}?session_id=${directResponse.data.session_id}`,
                { replace: true }
              );
            }
            
            return true;
          } catch (directError) {
            console.error('Error with direct API call:', directError);
            return false;
          }
        }
      };
      
      // Check if this is the first prompt in the sequence
      const isFirstPromptInSequence = normalizedQuestion.includes(normalizeText(allPrompts[0]));
      
      // First save to history, then update UI with a delay
      saveToHistory().then((success) => {
        
        // Update chat array with the custom response immediately
        setChatArray((prevChatArray) => {
          const updatedChatArray = [...prevChatArray];
          if (updatedChatArray.length > 0) {
            updatedChatArray[updatedChatArray.length - 1] = {
              ...updatedChatArray[updatedChatArray.length - 1],
              ...responseObj
            };
          }
          console.log("Updated chat array with suggestions:", updatedChatArray);
          return updatedChatArray;
        });
        
        // Set loading to false immediately
        setLoading(false);
      });

      return { handled: true };
    }

    return { handled: false };
  };

  // Only process if the organization is b2c.com
  if (organization === "b2c.com") {
    return handleB2CResponses();
  }

  return { handled: false };
};

export default B2CResponseHandler;

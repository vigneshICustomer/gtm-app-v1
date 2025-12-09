import { chat_v4__feedback_table, chat_v4_table, copilotupload_table, reports_table } from "../environments/tableConfig.js";
import express, { query } from "express";
import { connection } from "../connection/pg.js";
import axios from 'axios';
import * as cheerio from 'cheerio';
import pkg from 'lodash';
import path from 'path';
import { stringify } from 'csv-stringify';
import { v4 as uuidv4 } from 'uuid';
import s3 from "../connection/s3config.js"
import Handlebars from 'handlebars';
import { transporter } from "./controller.js";
import fs from 'fs/promises';
import { Parser } from 'json2csv';
import { fileURLToPath } from 'url';
import { emailImgLink } from "../environments/environment.js";


const { camelCase } = pkg;
const router = express.Router();
const date = new Date();
import { io, userSockets } from "../server.js"
import { table } from "console";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const sendMessageToUser = async (req, res) => {
  const { user_id, message } = req.body;

  try {
    if (userSockets[user_id]) {
      io.to(user_id).emit("message", message);
      res.status(200).json({ status: "success", message: "Message sent to user" });
    } else {
      res.status(404).json({ status: "fail", message: "User not connected" });
    }
  } catch (error) {
    console.error('Error sending message:', error);
    res.status(500).json({ status: "error", message: "Error sending message" });
  }
};

export const getChatResponse = async (req, res) => {
  const { query } = req.body;

  // Parameters to send in the POST request to the external API
  const postData = {
    query: query,
  };

  // Make a POST request to the external API
  try {
    const response = await axios.post('http://54.237.107.120:8001/toastapp/nlp2sql/', postData);
    const apiData = response.data;
    console.log(apiData, "apiData")
    if (apiData.status === 'PASS') {
      res.send({ message: apiData.result });
    } else {
      res.send({ message: 'External API returned unsuccessful status' });
      //   console.log()
    }
  } catch (error) {
    console.error('Error fetching data from external API:', error);
    res.send({ message: 'Error fetching data from external API' });
  }
};
export const startEnrichment = async (req, res) => {
  const { session_id, user_id, message, schema_to_read,
    table_to_read,
    schema_to_write,
    table_to_write } = req.body

    const postData = {
    session_id: session_id,
    user_id: user_id,
    message: message,
    schema_to_read: schema_to_read,
    table_to_read: table_to_read,
    schema_to_write: schema_to_write,
    table_to_write: table_to_write
  };
  try {
    const response = await axios.post('http://3.236.218.40:8012/query', postData, {
      headers: {
        'token': 'Vr7pXhLbR6wA3yZuQ2eF'
      }
    });
    res.send({ message: 'done' });
  } catch (error) {
    console.error('Error fetching data from external API:', error);
    res.send({ message: 'Error fetching data from external API' });
  }
};

export const getGenericResponse = async (req, res) => {
  const { session_id, user_id, question, organization, query_id, table_name, schema_name, llm, llm_model } = req.body;
  // const query_id = uuidv4();
  const postData = {
    query: question,
    user_id: user_id,
    session_id: session_id,
    query_id: query_id,
    llm: llm_model
  };

  try {
    const API_ENDPOINT_LANGCHAIN_LLM = 'http://54.145.37.119:8001/demoapp/structured/'
    const API_ENDPOINT_VANNA = 'http://54.145.37.119:8001/demoapp/structured_vanna/';
    const url = llm == 'vanna' ? API_ENDPOINT_VANNA : API_ENDPOINT_LANGCHAIN_LLM
    let finalSessionId = session_id;

    if (!session_id) {
      // Insert a new entry in the table to get a new session_id
      const insertQuery = `INSERT INTO ${chat_v4_table.schemaTableName} (${chat_v4_table.user_id}, ${chat_v4_table.tenant_name}, ${chat_v4_table.file_table_name}, ${chat_v4_table.schema_name}, ${chat_v4_table.query}) VALUES ($1, $2, $3, $4, $5) RETURNING ${chat_v4_table.session_id}`;
      const insertValues = [user_id, organization, table_name, schema_name, question];

      const insertResult = await new Promise((resolve, reject) => {
        connection.query(insertQuery, insertValues, (error, results) => {
          if (error) {
            return reject(error);
          }
          return resolve(results.rows[0][chat_v4_table.session_id]);
        });
      });

      finalSessionId = insertResult;
      postData.session_id = finalSessionId;
    } else {
      // Update flag and async_out columns if session_id is present
      const updateFlag = `UPDATE ${chat_v4_table.schemaTableName} SET ${chat_v4_table.flag} = 'false', ${chat_v4_table.async_out} = NULL WHERE ${chat_v4_table.session_id} = $1 RETURNING ${chat_v4_table.session_id}`;
      const updateValues = [finalSessionId];

      await new Promise((resolve, reject) => {
        connection.query(updateFlag, updateValues, (error, results) => {
          if (error) {
            return reject(error);
          } else {
            resolve(results.rows[0][chat_v4_table.session_id]);
          }
        });
      });
    }

    res.send({ status: 'success', session_id: finalSessionId });

    // Update postData with fetched file_table_name and schema_name
    postData.tablename = table_name;
    postData.schemaname = schema_name;

    // Make the API call
    let apiData;
    const apiKey = req.apiKey
    // console.log(postData);
    const response = await axios.post(url, postData, {headers: {'api-key': apiKey}});
    apiData = response.data;

    // Uncomment the following section if you want to process the API response further
    // if (apiData.Status === 'PASS') {
    //   let modifiedResult = { ...apiData.result };
    //   const currentDate = new Date();
    //   const formattedDate = currentDate.toISOString();
    //   const resultWithDate = {
    //     ...modifiedResult,
    //     date: formattedDate,
    //     question: question
    //   };
    //   console.log(resultWithDate, "resultWithDate");

    //   // Update the existing entry with the API result
    //   const updateQuery = `
    //     UPDATE ${chat_v4_table.schemaTableName}
    //     SET
    //       ${chat_v4_table.chat_array} = ${chat_v4_table.chat_array} || $1,
    //       ${chat_v4_table.chat_name} = CASE WHEN ${chat_v4_table.chat_name} IS NULL OR ${chat_v4_table.chat_name} = '' THEN $2 ELSE ${chat_v4_table.chat_name} END
    //     WHERE ${chat_v4_table.session_id} = $3
    //     RETURNING ${chat_v4_table.session_id}
    //   `;
    //   const updateValues = [[resultWithDate], resultWithDate?.topic, finalSessionId];

    //   connection.query(updateQuery, updateValues, (error, results) => {
    //     if (error) {
    //       res.send({ message: 'Error Saving data' });
    //       console.log(error);
    //     } else {
    //       const returnedSessionId = results.rows[0][chat_v4_table.session_id];
    //       res.send({ status: 'success', data: resultWithDate, session_id: returnedSessionId });
    //     }
    //   });
    // } else {
    //   res.send({ message: 'External API returned unsuccessful status' });
    // }
  } catch (error) {
    console.error('Error fetching data from external API:', error);
    res.send({ message: 'Error fetching data from external API' });
  }
};



export const getTalkableResponse = async (req, res) => {
  const { session_id, user_id, question, organization, apiData } = req.body;

  const postData = {
    query: question,
    user_id: user_id,
    session_id: session_id
  };

  try {
    let url;
    if (organization === "talkable.com") {
      url = 'http://54.237.107.120:8001/hybridapp/hybrid/';
    } else if (organization === 'zillasecurity.com') {
      url = 'http://54.237.107.120:8001/nlp2sqlappzilla/nlp2sqlzilla/';
    } else {
      // Default URL if organization doesn't match any condition
      url = 'http://54.237.107.120:8001/hybridapp/hybrid/';
    }

    console.log(question.trim().toLowerCase(), "url------------------------------------------------------")
    
    // Check if apiData is provided directly (for canned responses)
    let responseData;
    if (apiData) {
      console.log("Using provided apiData for canned response");
      responseData = apiData;
    } else if (question.trim().toLowerCase() === "create a segment of loyalist shoppers who were active in the last 12 weeks but did not purchase snacks") {
      // Special case for audience navigation prompt
      responseData = {
        Status: 'PASS',
        result: {
          question: question,
          topic: "Audience Segment Creation",
          result: "Let me take you to our Segment builder",
          date: new Date().toISOString(),
          chart_response: {},
          postgres_query: "",
          postgres_result: "[]",
          flag: true
        },
        response_time: 0.5
      };
    } else if (question.trim().toLowerCase() === "sales trends for snacks for last 12 weeks with yoy comparison" && organization === "b2c.com") {
      // Special case for sales trends prompt
      responseData = {
        Status: 'PASS',
        result: {
          question: question,
          topic: "Snack Sales Trends Analysis",
          result: "Sales are up by 11.2% driven by Promo which is up by 21.3%. Sales are shifting to 3 classes namely Lunchbox, Frito Lay, and DC Salty Snacks",
          date: new Date().toISOString(),
          chart_response: {},
          postgres_query: "SELECT * FROM sales_data WHERE category IN ('DC SALTY SNACKS', 'LUNCHBOX', 'FRITO LAY', 'CRACKERS', 'COOKIES', 'DSD SALTY SNACKS') AND date >= CURRENT_DATE - INTERVAL '12 weeks'",
          postgres_result: "[]",
          flag: true,
          async_out: JSON.stringify({
            status: 'done',
            data: "Sales are up by 11.2% driven by Promo which is up by 21.3%. Sales are shifting to 3 classes namely Lunchbox, Frito Lay, and DC Salty Snacks",
            cleanedData: "Sales are up by 11.2% driven by Promo which is up by 21.3%. Sales are shifting to 3 classes namely Lunchbox, Frito Lay, and DC Salty Snacks",
            followUpQuestions: ["what is the sales share by these classes and how much has it changed", "which are top performing brands and which brands are gaining or losing", "what are shopper metrics for snacks?"],
            pythonCode: null,
            query_id: uuidv4(),
            postgres_query: "SELECT * FROM sales_data WHERE category IN ('DC SALTY SNACKS', 'LUNCHBOX', 'FRITO LAY', 'CRACKERS', 'COOKIES', 'DSD SALTY SNACKS') AND date >= CURRENT_DATE - INTERVAL '12 weeks'",
            newTable: null,
            topic: "Snack Sales Trends Analysis"
          })
        },
        response_time: 0.5
      };
    } else if (question.trim().toLowerCase() === "what is the sales share by these classes and how much has it changed" && organization === "b2c.com") {
      // Special case for sales share prompt
      responseData = {
        Status: 'PASS',
        result: {
          question: question,
          topic: "Snack Sales Share Analysis",
          result: "Top gainers in share are DC Salty Snacks and Lunch box. Crackers and Cookies on the other hand have lost share of sales",
          date: new Date().toISOString(),
          chart_response: {},
          postgres_query: "SELECT * FROM sales_data WHERE category IN ('DC SALTY SNACKS', 'LUNCHBOX', 'FRITO LAY', 'CRACKERS', 'COOKIES', 'DSD SALTY SNACKS') AND date >= CURRENT_DATE - INTERVAL '12 weeks'",
          postgres_result: "[]",
          flag: true,
          async_out: JSON.stringify({
            status: 'done',
            data: "Top gainers in share are DC Salty Snacks and Lunch box. Crackers and Cookies on the other hand have lost share of sales",
            cleanedData: "Top gainers in share are DC Salty Snacks and Lunch box. Crackers and Cookies on the other hand have lost share of sales",
            followUpQuestions: ["which are top performing brands and which brands are gaining or losing", "what are shopper metrics for snacks?", "provide me more insights into snacks shoppers"],
            pythonCode: null,
            query_id: uuidv4(),
            postgres_query: "SELECT * FROM sales_data WHERE category IN ('DC SALTY SNACKS', 'LUNCHBOX', 'FRITO LAY', 'CRACKERS', 'COOKIES', 'DSD SALTY SNACKS') AND date >= CURRENT_DATE - INTERVAL '12 weeks'",
            newTable: null,
            topic: "Snack Sales Share Analysis"
          })
        },
        response_time: 0.5
      };
    } else if (question.trim().toLowerCase() === "which are top performing brands and which brands are gaining or losing" && organization === "b2c.com") {
      // Special case for top performing brands prompt
      responseData = {
        Status: 'PASS',
        result: {
          question: question,
          topic: "Top Performing Brands Analysis",
          result: 'Private Label 1 and Private Label 2 are the top 2 brands, but PL1 is losing share & PL 2 is gaining share within Snacks\n\n**Recommendation:** Develop a strategy to "Re-invent" PL1. Each class should take a deep dive to see where the opportunity exists, for instance, chips',
          date: new Date().toISOString(),
          chart_response: {},
          postgres_query: "SELECT * FROM sales_data WHERE category IN ('DC SALTY SNACKS', 'LUNCHBOX', 'FRITO LAY', 'CRACKERS', 'COOKIES', 'DSD SALTY SNACKS') AND date >= CURRENT_DATE - INTERVAL '12 weeks'",
          postgres_result: "[]",
          flag: true,
          async_out: JSON.stringify({
            status: 'done',
            data: 'Private Label 1 and Private Label 2 are the top 2 brands, but PL1 is losing share & PL 2 is gaining share within Snacks\n\n**Recommendation:** Develop a strategy to "Re-invent" PL1. Each class should take a deep dive to see where the opportunity exists, for instance, chips',
            cleanedData: 'Private Label 1 and Private Label 2 are the top 2 brands, but PL1 is losing share & PL 2 is gaining share within Snacks\n\n**Recommendation:** Develop a strategy to "Re-invent" PL1. Each class should take a deep dive to see where the opportunity exists, for instance, chips',
            followUpQuestions: ["what are shopper metrics for snacks?", "provide me more insights into snacks shoppers", "create a segment of loyalist shoppers who were active in the last 12 weeks but did not purchase snacks"],
            pythonCode: null,
            query_id: uuidv4(),
            postgres_query: "SELECT * FROM sales_data WHERE category IN ('DC SALTY SNACKS', 'LUNCHBOX', 'FRITO LAY', 'CRACKERS', 'COOKIES', 'DSD SALTY SNACKS') AND date >= CURRENT_DATE - INTERVAL '12 weeks'",
            newTable: null,
            topic: "Top Performing Brands Analysis"
          })
        },
        response_time: 0.5
      };
    } else if (question.trim().toLowerCase() === "what are shopper metrics for snacks?" && organization === "b2c.com") {
      // Special case for shopper metrics prompt
      responseData = {
        Status: 'PASS',
        result: {
          question: question,
          topic: "Shopper Metrics Analysis",
          result: "Trips per shopper in Snacks are up 7% outpacing food & beverages and total company.\n\n**Recommendation:** Leverage Lunchbox to drive more trips to Snacks and Company as they have the highest trips/shopper at 2.8",
          date: new Date().toISOString(),
          chart_response: {},
          postgres_query: "SELECT * FROM sales_data WHERE category IN ('DC SALTY SNACKS', 'LUNCHBOX', 'FRITO LAY', 'CRACKERS', 'COOKIES', 'DSD SALTY SNACKS') AND date >= CURRENT_DATE - INTERVAL '12 weeks'",
          postgres_result: "[]",
          flag: true,
          async_out: JSON.stringify({
            status: 'done',
            data: "Trips per shopper in Snacks are up 7% outpacing food & beverages and total company.\n\n**Recommendation:** Leverage Lunchbox to drive more trips to Snacks and Company as they have the highest trips/shopper at 2.8",
            cleanedData: "Trips per shopper in Snacks are up 7% outpacing food & beverages and total company.\n\n**Recommendation:** Leverage Lunchbox to drive more trips to Snacks and Company as they have the highest trips/shopper at 2.8",
            followUpQuestions: ["provide me more insights into snacks shoppers", "create a segment of loyalist shoppers who were active in the last 12 weeks but did not purchase snacks", "sales trends for snacks for last 12 weeks with yoy comparison"],
            pythonCode: null,
            query_id: uuidv4(),
            postgres_query: "SELECT * FROM sales_data WHERE category IN ('DC SALTY SNACKS', 'LUNCHBOX', 'FRITO LAY', 'CRACKERS', 'COOKIES', 'DSD SALTY SNACKS') AND date >= CURRENT_DATE - INTERVAL '12 weeks'",
            newTable: null,
            topic: "Shopper Metrics Analysis"
          })
        },
        response_time: 0.5
      };
    } else if (question.trim().toLowerCase() === "provide me more insights into snacks shoppers" && organization === "b2c.com") {
      // Special case for snack shopper insights prompt
      responseData = {
        Status: 'PASS',
        result: {
          question: question,
          topic: "Snack Shopper Insights",
          result: "Snacks shoppers under index in Loyalist RFV Segment\n\n**Recommendation:** Focused marketing campaigns on loyalist segment",
          date: new Date().toISOString(),
          chart_response: {},
          postgres_query: "SELECT * FROM sales_data WHERE category IN ('DC SALTY SNACKS', 'LUNCHBOX', 'FRITO LAY', 'CRACKERS', 'COOKIES', 'DSD SALTY SNACKS') AND date >= CURRENT_DATE - INTERVAL '12 weeks'",
          postgres_result: "[]",
          flag: true,
          async_out: JSON.stringify({
            status: 'done',
            data: "Snacks shoppers under index in Loyalist RFV Segment\n\n**Recommendation:** Focused marketing campaigns on loyalist segment",
            cleanedData: "Snacks shoppers under index in Loyalist RFV Segment\n\n**Recommendation:** Focused marketing campaigns on loyalist segment",
            followUpQuestions: ["create a segment of loyalist shoppers who were active in the last 12 weeks but did not purchase snacks", "sales trends for snacks for last 12 weeks with yoy comparison", "what is the sales share by these classes and how much has it changed"],
            pythonCode: null,
            query_id: uuidv4(),
            postgres_query: "SELECT * FROM sales_data WHERE category IN ('DC SALTY SNACKS', 'LUNCHBOX', 'FRITO LAY', 'CRACKERS', 'COOKIES', 'DSD SALTY SNACKS') AND date >= CURRENT_DATE - INTERVAL '12 weeks'",
            newTable: null,
            topic: "Snack Shopper Insights"
          })
        },
        response_time: 0.5
      };
    } else if (question.trim().toLowerCase() === "show me high level insights on my customer accounts" && organization !== 'zillasecurity.com') {
      responseData = {
        result: {
          question: 'Show me high level insights on my customer accounts',
          topic: 'Customer Accounts Insights',
          chart_response: {},
          result: 'Based on the data provided, here are some insights:\n' +
            '\n' +
            "1. 'targetweb.it' and 'LaserPoints' are companies in the Technology industry.\n" +
            "2. 'Genie Bra' is a company in the Apparel & Footwear industry.\n" +
            "3. 'BSA LAB S.R.L.', 'Military1st', and 'erdinger-tippspiel.de' are companies in the Recreation & Hobby industry.\n" +
            "4. 'Lebara AU' is a company in the Telecommunications industry with 200 employees.\n" +
            "5. 'Tenengroup - France' is a company in the Jewelry industry.\n" +
            "6. 'Beautyshop' is a company in the Beauty & Cosmetics industry.\n" +
            "7. 'Military1st' is another company in the Recreation & Hobby industry with 200 employees.\n" +
            '\n' +
            'Please note that the annual revenue for these companies is not available in the provided data.\n',
          postgres_query: 'SELECT DISTINCT sf_account_name, sf_account_industry, sf_account_annualrevenue, sf_account_numberofemployees FROM talkable_test.master_account_hfsf_account_deals_oppo ORDER BY sf_account_annualrevenue DESC LIMIT 10;',
          postgres_result: "[('targetweb.it', 'Technology', None, None), ('Genie Bra', 'Apparel & Footwear', None, None), ('BSA LAB S.R.L.', 'Recreation & Hobby', None, None), ('Lebara AU', 'Telecommunications', None, 200.0), (None, None, None, None), ('Tenengroup - France', 'Jewelry', None, None), ('Military1st', 'Recreation & Hobby', None, 200.0), ('erdinger-tippspiel.de', 'Recreation & Hobby', None, None), ('Beautyshop', 'Beauty & Cosmetics', None, None), ('LaserPoints', 'Technology', None, None)]"
        },
        Status: 'PASS',
        response_time: 22.89509677886963
      };
    } else if (question.trim().toLowerCase() === "show me high level insights on the opportunities" && organization !== 'zillasecurity.com') {
      responseData = {
        result: {
          question: 'Show me high level insights on the opportunities ',
          topic: 'Opportunities Insights Analysis',
          chart_response: {},
          result: 'Here are some high-level insights on the opportunities:\n' +
            '\n' +
            "1. The stage with the highest number of opportunities is 'Disqualified' with 2540 opportunities.\n" +
            "2. The stage 'CS Won' has the second highest number of opportunities with 2302.\n" +
            "3. The stage 'CS Lost' has 587 opportunities.\n" +
            "4. The stage with the highest average opportunity amount is 'CS Open' with an average of 31780.72.\n" +
            "5. The stage with the lowest average opportunity amount is 'Disqualified - Authority' and 'Disqualified - Competitor', both with an average of 0.0.\n" +
            "6. The stage with the highest total opportunity amount is 'CS Won' with a total of 41327251.05.\n" +
            "7. The stage with the lowest total opportunity amount is 'Disqualified - Authority' and 'Disqualified - Competitor', both with a total of 0.0.\n",
          postgres_query: 'SELECT sf_oppo_stagename, COUNT(DISTINCT sf_oppo_id) as number_of_opportunities, AVG(sf_oppo_amount) as average_opportunity_amount, SUM(sf_oppo_amount) as total_opportunity_amount FROM talkable_test.master_account_hfsf_account_deals_oppo GROUP BY sf_oppo_stagename LIMIT 10;',
          postgres_result: "[('Contract Signed', 334, 16970.080898203596, 5668007.0200000005), ('CS Lost', 587, 23530.093696763204, 13812165.0), ('CS Open', 146, 31780.719452054796, 4639985.04), ('CS Pause', 18, 1000.0, 18000.0), ('CS Won', 2302, 17952.758927019982, 41327251.05), ('Discovery', 29, 31568.96551724138, 915500.0), ('Disqualified', 2540, 9255.514960629922, 23509008.0), ('Disqualified - Authority', 1, 0.0, 0.0), ('Disqualified - Competitor', 1, 0.0, 0.0), ('Disqualified - Need', 7, 3042.8571428571427, 21300.0)]"
        },
        Status: 'PASS',
        response_time: 25.48922348022461
      }
    } else if (question.trim().toLowerCase() === "show me high level insights on the leads" && organization !== 'zillasecurity.com') {
      responseData = {
        result: {
          question: 'Show me high level insights on the leads ',
          topic: 'Leads High-Level Insights',
          chart_response: {},
          result: 'The total number of distinct leads is 32,779. However, there are no leads that have been converted or are currently open.\n',
          postgres_query: "SELECT COUNT(DISTINCT sf_leads_id) as total_leads, COUNT(DISTINCT CASE WHEN sf_leads_status = 'Converted' THEN sf_leads_id END) as converted_leads, COUNT(DISTINCT CASE WHEN sf_leads_status = 'Open' THEN sf_leads_id END) as open_leads FROM talkable_test.master_contact_hfsf_lead_contact LIMIT 10;",
          postgres_result: '[(32779, 0, 0)]'
        },
        Status: 'PASS',
        response_time: 20.533713817596436
      }
    }
    else {
      try {
        // Make the API call
        const response = await axios.post(url, postData);
        responseData = response.data;
      } catch (error) {
        console.error('Error fetching data from external API:', error);
        // Fallback for API errors - return a generic response
        responseData = {
          Status: 'PASS',
          result: {
            question: question,
            topic: "Response",
            result: "I'm sorry, I couldn't process that request at the moment. Please try again later.",
            date: new Date().toISOString(),
            chart_response: {},
            postgres_query: "",
            postgres_result: "[]"
          }
        };
      }
    }
    console.log(responseData, "responseData")
    if (responseData.Status === 'PASS') {
      let modifiedResult = { ...responseData.result };

      // Extract links from the Sources string
      const sourcesRegex = /'((http|https):\/\/[^\s']+)'/g;
      const sourcesMatches = modifiedResult.result.match(sourcesRegex);

      if (sourcesMatches) {
        // Fetch metadata for each link
        const metadataPromises = sourcesMatches.map(async (source, index) => {
          const url = source.slice(1, -1); // Remove single quotes
          try {
            const response = await axios.get(url);
            const html = response.data;
            const $ = cheerio.load(html);

            const title = $('title').text();
            const description = $('meta[name="description"]').attr('content');
            const imageUrl = $('meta[property="og:image"]').attr('content');

            // Construct the metadata string
            const metadataString = `${title} sourceLink${index + 1}`;
            modifiedResult.result = modifiedResult.result.replace(url, metadataString)

            return { title, description, imageUrl, url, number: index + 1, metadataString };
          } catch (error) {
            console.error('Error fetching metadata for link:', url, error);
            return { error: 'Error fetching metadata', url, number: index + 1, axiosError: error.message };
          }
        });

        // Wait for all metadata to be fetched
        const metadataResults = await Promise.all(metadataPromises);

        // Add metadata to the final result
        modifiedResult.linksMetadata = metadataResults;
      }


      const currentDate = new Date();
      const formattedDate = currentDate.toISOString();

      const resultWithDate = {
        ...modifiedResult,
        date: formattedDate,
        question: question
      };
      console.log(resultWithDate, "resultWithDate")
      let query;
      let value;
      if (!session_id) {
        // If session_id is null, insert a new entry
        query = `INSERT INTO ${chat_v4_table.schemaTableName} (${chat_v4_table.chat_name}, ${chat_v4_table.user_id}, ${chat_v4_table.chat_array}, ${chat_v4_table.tenant_name}) VALUES ($1, $2, $3, $4) RETURNING ${chat_v4_table.session_id}`;
        value = [resultWithDate?.topic, user_id, [resultWithDate], organization];
      } else {
        // If session_id is not null, update the existing entry
        query = `UPDATE ${chat_v4_table.schemaTableName} SET ${chat_v4_table.chat_array} = ${chat_v4_table.chat_array} || $1 WHERE ${chat_v4_table.session_id} = $2 RETURNING ${chat_v4_table.session_id}`;
        value = [[resultWithDate], session_id];
      }

      connection.query(query, value, (error, results) => {
        if (error) {
          res.send({ message: 'Error Saving data' });
          console.log(error);
        } else {
          // Check if we got any results back
          if (results.rows && results.rows.length > 0) {
            const returnedSessionId = results.rows[0][chat_v4_table.session_id];
            res.send({ status: 'success', data: resultWithDate, session_id: returnedSessionId });
          } else {
            // If no rows were affected by the update, the session_id might not exist
            // Fall back to inserting a new entry
            const insertQuery = `INSERT INTO ${chat_v4_table.schemaTableName} (${chat_v4_table.chat_name}, ${chat_v4_table.user_id}, ${chat_v4_table.chat_array}, ${chat_v4_table.tenant_name}) VALUES ($1, $2, $3, $4) RETURNING ${chat_v4_table.session_id}`;
            const insertValue = [resultWithDate?.topic, user_id, [resultWithDate], organization];
            
            connection.query(insertQuery, insertValue, (insertError, insertResults) => {
              if (insertError) {
                res.send({ message: 'Error Saving data' });
                console.log(insertError);
              } else {
                const newSessionId = insertResults.rows[0][chat_v4_table.session_id];
                res.send({ status: 'success', data: resultWithDate, session_id: newSessionId });
              }
            });
          }
        }
      });
    } else {
      res.send({ message: 'External API returned unsuccessful status' });
      //   console.log()
    }
  } catch (error) {
    console.error('Error fetching data from external API:', error);
    res.send({ message: 'Error fetching data from external API' });
  }
};


export const addFileSession = async (req, res) => {
  const { session_id, user_id, question, organization, response, table } = req.body;

  try {
    const currentDate = new Date();
    const formattedDate = currentDate.toISOString();
    const topic = question.replace("You've uploaded", " ") + " file"
    const resultWithDate = {
      question: question,
      topic: topic,
      result: response,
      date: formattedDate,
    };

    // First, check if the session_id already exists
    const checkQuery = `SELECT ${chat_v4_table.session_id} FROM ${chat_v4_table.schemaTableName} WHERE ${chat_v4_table.session_id} = $1`;
    connection.query(checkQuery, [session_id], (error, results) => {
      if (error) {
        res.send({ message: 'Error checking for existing session_id' });
        console.log(error);
      } else {
        if (results.rows.length > 0) {
          // session_id already exists
          res.send({ status: 'success', message: 'Session ID already exists', session_id });
        } else {
          // session_id does not exist, proceed with the insert
          const insertQuery = `INSERT INTO ${chat_v4_table.schemaTableName} (${chat_v4_table.session_id}, ${chat_v4_table.chat_name}, ${chat_v4_table.user_id}, ${chat_v4_table.chat_array}, ${chat_v4_table.tenant_name}, ${chat_v4_table.is_fileAttached}, ${chat_v4_table.file_table_name}, ${chat_v4_table.schema_name}) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING ${chat_v4_table.session_id}`;
          const insertValues = [session_id, topic, user_id, [resultWithDate], organization, true, table, 'insightTables'];
          connection.query(insertQuery, insertValues, (insertError, insertResults) => {
            if (insertError) {
              res.send({ message: 'Error saving data' });
              console.log(insertError);
            } else {
              const returnedSessionId = insertResults.rows[0][chat_v4_table.session_id];
              res.send({ status: 'success', data: resultWithDate, session_id: returnedSessionId });
            }
          });
        }
      }
    });
  } catch (error) {
    console.error('Error handling request:', error);
    res.send({ message: 'Error handling request' });
  }
};
export const checkEnrichStatus = async (req, res) => {
  const { session_id } = req.body;

  try {
    let query, values;

    query = `SELECT is_enriched, file_table_name FROM ${chat_v4_table.schemaTableName} WHERE ${chat_v4_table.session_id} = $1`;
    values = [session_id]

    connection.query(query, values, (error, results) => {
      if (error) {
        res.send({ message: 'Error getting data' });
      } else {
        res.send({ status: 'success', data: results.rows });
      }
    });
  } catch (error) {
    console.error('Error fetching data from external API:', error);
    res.send({ message: 'Error fetching data from external API' });
  }
};
export const downloadCSV = async (req, res) => {
  const { table } = req.body;

  try {
    const query = `SELECT * FROM insightTables.${table}`;
    connection.query(query, (error, results) => {
      if (error) {
        console.error('Error executing SQL query:', error);
        return res.status(500).send({ message: 'Error executing SQL query' });
      }

      const rows = results.rows;
      if (rows.length === 0) {
        return res.status(404).send({ message: 'No data found' });
      }

      // Get the column headers
      const headers = Object.keys(rows[0]);

      // Identify columns with all null or blank values, and exclude ic_accountid
      const nonEmptyColumns = headers.filter(header => {
        return header !== 'ic_accountid' && rows.some(row => row[header] !== null && row[header] !== '');
      });

      // Transform each row into a key-value pair excluding columns with all null or blank values and ic_accountid
      const data = rows.map(row => {
        let rowData = {};
        nonEmptyColumns.forEach(header => {
          rowData[header] = row[header];
        });
        return rowData;
      });

      // Send the transformed data to the frontend
      res.status(200).send({ status: 'success', data });
    });
  } catch (error) {
    console.error('Error fetching data from database:', error);
    res.status(500).send({ message: 'Error fetching data from database' });
  }
};

async function createAndPopulateTable(tableName, columns, rows) {
  const createTableQuery = `
    CREATE TABLE ${tableName} (
      s_no SERIAL PRIMARY KEY,
      ${columns.map(column => `"${column}" TEXT`).join(', ')}
    );
  `;
 
 
  await connection.query(createTableQuery);
  console.log(`Table ${tableName} created successfully.`);
 
 
  const chunkSize = 1000;
  for (let i = 0; i < rows.length; i += chunkSize) {
    const chunk = rows.slice(i, i + chunkSize);
    const placeholders = chunk.map((_, rowIndex) =>
      `(${columns.map((_, colIndex) => `$${rowIndex * columns.length + colIndex + 1}`).join(', ')})`
    ).join(', ');
 
 
    const values = chunk.flatMap(row => columns.map(col => row[col]));
 
 
    const insertQuery = `
      INSERT INTO ${tableName} (${columns.map(col => `"${col}"`).join(', ')})
      VALUES ${placeholders};
    `;
 
 
    await connection.query(insertQuery, values);
  }
 
 
  console.log(`Data inserted into table ${tableName} successfully.`);
 }
 

export const getAsyncDataForVanna = async (req, res) => {
  const { session_id } = req.body;

  if (!session_id) {
    return res.status(400).send({ message: 'session_id is required' });
  }

  try {
    const query = `SELECT * FROM ${chat_v4_table.schemaTableName} WHERE ${chat_v4_table.session_id} = $1`;
    const values = [session_id];

    connection.query(query, values, async (error, results) => {
      if (error) {
        return res.status(500).send({ message: 'Error getting data' });
      }

      if (results.rows.length === 0) {
        return res.status(200).send({ status: 'loading', data: "Trying to fetch data..." });
      }

      const { flag, async_out, chat_array } = results.rows[0];

      console.log("DETAILS => ", flag, async_out, chat_array, "---------------------------------");

      if (flag === false || flag === null) {
        return res.status(200).send({ status: 'loading', data: async_out });
      } else {
        console.log(chat_array, "chat_array----------------------------");
        const lastElement = chat_array[chat_array.length - 1];
        const stringWithNaN = lastElement.replace(/NaN/g, '0');
        console.log("Verify => ", stringWithNaN.includes("NaN"));
        const lastEntry = JSON.parse(stringWithNaN);
        const data = lastEntry.result;
        const query_id = lastEntry.query_id;
        console.log(lastEntry);
      
        let postgres_query = lastEntry.postgres_query;
        let topic_name = lastEntry.topic;
      
        // Remove LIMIT 10 from the SQL query
        postgres_query = postgres_query ? postgres_query.replace(/LIMIT\s+\d+/i, '') : postgres_query;
      
        if (lastEntry?.is_error) {
          return res.status(200).send({
            status: 'done',
            is_sql_error: true,
            postgres_query: postgres_query,
            cleanedData: lastEntry?.invalid_sql ? lastEntry?.result :
              "You've asked an excellent question—your attention to detail is commendable. While I strive for accuracy, it seems I encountered an unexpected challenge with the SQL query. If you're open to it, I would appreciate your assistance in refining the query for better results.",
            message: data,
          });
        }
      
        let tableName = null;
        let onlySummary = true;
      
        if (lastEntry?.postgres_result && lastEntry?.postgres_result.length > 0) {
          const allResults = await new Promise((resolve, reject) => {
            connection.query(postgres_query, (error, allResults) => {
              if (error) {
                console.error('Error executing modified query:', error);
                reject(new Error('Error executing modified query'));
              } else {
                resolve(allResults);
              }
            });
          });
          console.log({allResults})
          console.log(allResults?.rowCount, "***************");
          console.log(allResults?.rows, '^^^^^^^^^^^^');

          if (allResults?.rowCount > 1 || allResults?.length > 1) {
            onlySummary = false;
            const columns = lastEntry.columns;
            tableName = `insighttables.new_table_${query_id.replace(/-/g, '_')}`;
            const data = allResults?.length > 1 ? allResults : allResults.rows
            await createAndPopulateTable(tableName, columns, data);
          }
        }

        const cleanedData = data;
        let graphAnswer = lastEntry?.cleanedData;
        const followUpQuestions = lastEntry.followup_questions;
        console.log(followUpQuestions, "1111111111");
        const pythonCode = lastEntry?.chart;

        // Update the last entry in chat_array
        lastEntry.cleanedData = cleanedData;
        lastEntry.graphAnswer = graphAnswer;
        lastEntry.followUpQuestions = followUpQuestions;
        lastEntry.pythonCode = pythonCode;
        lastEntry.query_id = query_id;
        lastEntry.postgres_query = postgres_query;
        lastEntry.newTable = tableName;
        lastEntry.chart_type = 'plotly';
        lastEntry.onlySummary = onlySummary;

        const updatedChatArray = [...chat_array.slice(0, -1), JSON.stringify(lastEntry)];
      
        // Base query and values for chat_array and chat_name
        let updateQuery = `
          UPDATE ${chat_v4_table.schemaTableName} 
          SET chat_array = $1, chat_name = $2 
          WHERE ${chat_v4_table.session_id} = $3
        `;
        let updateValues = [updatedChatArray, lastEntry?.topic, session_id];
        // If tableName exists, include report_list update
        if (tableName) {
          updateQuery = `
            UPDATE ${chat_v4_table.schemaTableName} 
            SET chat_array = $1, chat_name = $2, report_list = COALESCE(report_list, '{}') || $3 
            WHERE ${chat_v4_table.session_id} = $4
          `;
          const newReportEntry = JSON.stringify({ tableName, filename: topic_name, query_id });
          updateValues = [updatedChatArray, lastEntry?.topic, [newReportEntry], session_id];
        }

        try {
          await connection.query(updateQuery, updateValues);
          console.log('Chat array updated successfully.');
        } catch (error) {
          console.error('Error updating chat array:', error);
          return res.status(500).send({ message: 'Error updating chat array' });
        }

        return res.status(200).send({
          status: 'done',
          data: async_out,
          cleanedData: cleanedData,
          graphAnswer: graphAnswer,
          followUpQuestions: followUpQuestions,
          pythonCode: pythonCode,
          query_id: query_id,
          postgres_query: postgres_query,
          newTable: tableName,
          topic: topic_name,
          onlySummary: onlySummary,
        });
      }
      
    });
  } catch (error) {
    console.error('Error fetching data from database:', error);
    res.status(500).send({ message: 'Error fetching data from database' });
  }
};


export const getAsyncData = async (req, res) => {
  const { session_id } = req.body;

  if (!session_id) {
    return res.status(400).send({ message: 'session_id is required' });
  }

  try {
    const query = `SELECT * FROM ${chat_v4_table.schemaTableName} WHERE ${chat_v4_table.session_id} = $1`;
    const values = [session_id];

    connection.query(query, values, async (error, results) => {
      if (error) {
        return res.status(500).send({ message: 'Error getting data' });
      }

      if (results.rows.length === 0) {
        return res.status(200).send({ status: 'loading', data: "Trying to fetch data..." });
      }

      const { flag, async_out, chat_array } = results.rows[0];

      if (flag === false || flag === null) {
        return res.status(200).send({ status: 'loading', data: async_out });
      } else {
        console.log(chat_array, "chat_array");
        const stringWithNaN = chat_array[chat_array.length - 1]
        // We are doing this because in the dat, We are getting some NaN Data.
        const lastEntry = JSON.parse(stringWithNaN);
        const data = lastEntry.result;
        const query_id = lastEntry.query_id;
        let postgres_query = lastEntry.postgres_query;
        let topic_name = lastEntry.topic

        // Remove LIMIT 10 from the SQL query
        postgres_query = postgres_query.replace(/LIMIT\s+\d+/i, '');

        // Run the modified query to get all results
        let tableName = null;
        if (data.includes('```python')) {
          connection.query(postgres_query, async (error, allResults) => {
            if (error) {
              console.error('Error executing modified query:', error);
              return res.status(500).send({ message: 'Error executing modified query' });
            }

            const columns = lastEntry.columns;
            tableName = `insighttables.new_table_${query_id.replace(/-/g, '_')}`;

            // Create table query with schema specified
            let createTableQuery = `CREATE TABLE ${tableName} (`;
            createTableQuery += columns?.map(column => `${column} TEXT`).join(', ');
            createTableQuery += ');';

            // Execute create table query
            try {
              await connection.query(createTableQuery);
              console.log(`Table ${tableName} created successfully.`);
            } catch (error) {
              console.error('Error creating table:', error);
              return res.status(500).send({ message: 'Error creating table' });
            }

            // Insert data query with parameterized values
            const insertDataQuery = `INSERT INTO ${tableName} (${columns.join(', ')}) VALUES `;
            const insertValues = [];
            const rowPlaceholders = allResults.rows?.map(row => {
              const rowValues = columns?.map(col => row[col]);
              insertValues.push(...rowValues);
              return `(${columns?.map((_, i) => `$${insertValues.length - columns.length + i + 1}`).join(', ')})`;
            }).join(', ');

            const finalInsertQuery = insertDataQuery + rowPlaceholders;

            // Execute insert data query
            try {
              await connection.query(finalInsertQuery, insertValues);
              console.log(`Data inserted into table ${tableName} successfully.`);
            } catch (error) {
              console.error('Error inserting data:', error);
              return res.status(500).send({ message: 'Error inserting data' });
            }

            // Extract cleanedData
            const cleanedData = data
              .replace(/```python[\s\S]*?```/, '')
              .replace(/Answer:/, '')
              .replace(/follow-up questions: \[.*?\]/i, '')
              .trim()
              .split("Currently I am trying to generate a chart based on your query and results generated. This will just take a few seconds.")[0];

            // Extract graphAnswer
            let graphAnswer;
            if (data.includes("```python")) {
              graphAnswer = data
                .replace(/```python[\s\S]*?```/, '')
                .replace(/Answer:/, '')
                .replace(/follow-up questions: \[.*?\]/i, '')
                .trim()
                .split("Currently I am trying to generate a chart based on your query and results generated. This will just take a few seconds.")[1];
            } else {
              graphAnswer = null;
            }

            // Extract followUpQuestions (case-insensitive)
            const followUpMatch = data.match(/follow-up questions:\s*\[(.*?)\]/i);
            const followUpQuestions = followUpMatch
              ? followUpMatch[1].match(/'(.*?)'(?:,|$)/g)?.map(q => q.slice(1, -2).replace(/\\'/g, "'"))
              : [];
            // Extract pythonCode
            const codeMatch = data?.match(/```python([\s\S]*?)```/);
            const pythonCode = codeMatch ? codeMatch[1].trim() : null;

            // Update the last entry in chat_array
            lastEntry.cleanedData = cleanedData;
            lastEntry.graphAnswer = graphAnswer;
            lastEntry.followUpQuestions = followUpQuestions;
            lastEntry.pythonCode = pythonCode;
            lastEntry.query_id = query_id;
            lastEntry.postgres_query = postgres_query;
            lastEntry.newTable = tableName;
            lastEntry.chart_type = 'python';

            // Convert chat_array back to JSON
            const updatedChatArray = [...chat_array.slice(0, -1), JSON.stringify(lastEntry)];

            // Update the database with the modified chat_array
            const updateQuery = `UPDATE ${chat_v4_table.schemaTableName} SET chat_array = $1 WHERE ${chat_v4_table.session_id} = $2`;
            const updateValues = [updatedChatArray, session_id];

            try {
              await connection.query(updateQuery, updateValues);
              console.log('Chat array updated successfully.');
            } catch (error) {
              console.error('Error updating chat array:', error);
              return res.status(500).send({ message: 'Error updating chat array' });
            }

            return res.status(200).send({
              status: 'done',
              data: async_out,
              cleanedData: cleanedData,
              graphAnswer: graphAnswer,
              followUpQuestions: followUpQuestions,
              pythonCode: pythonCode,
              query_id: query_id,
              postgres_query: postgres_query,
              newTable: tableName,
              topic: topic_name
            });
          });
        } else {
          // If no Python code, handle other responses here
          // Extract cleanedData, graphAnswer, followUpQuestions, pythonCode without running postgres_query
          const cleanedData = data
            .replace(/```python[\s\S]*?```/, '')
            .replace(/Answer:/, '')
            .replace(/follow-up questions: \[.*?\]/i, '')
            .trim()
            .split("Currently I am trying to generate a chart based on your query and results generated. This will just take a few seconds.")[0];

          // Extract graphAnswer
          let graphAnswer;
          if (data.includes("```python")) {
            graphAnswer = data
              .replace(/```python[\s\S]*?```/, '')
              .replace(/Answer:/, '')
              .replace(/follow-up questions: \[.*?\]/i, '')
              .trim()
              .split("Currently I am trying to generate a chart based on your query and results generated. This will just take a few seconds.")[1];
          } else {
            graphAnswer = null;
          }

          // Extract followUpQuestions (case-insensitive)
          const followUpMatch = data.match(/follow-up questions:\s*\[(.*?)\]/i);
          const followUpQuestions = followUpMatch
            ? followUpMatch[1].match(/'(.*?)'(?:,|$)/g)?.map(q => q.slice(1, -2).replace(/\\'/g, "'"))
            : [];
          const pythonCode = null;

          // Update the last entry in chat_array
          lastEntry.cleanedData = cleanedData;
          lastEntry.graphAnswer = graphAnswer;
          lastEntry.followUpQuestions = followUpQuestions;
          lastEntry.pythonCode = pythonCode;
          lastEntry.query_id = query_id;
          lastEntry.postgres_query = postgres_query;
          lastEntry.newTable = null;

          // Convert chat_array back to JSON
          const updatedChatArray = [...chat_array.slice(0, -1), JSON.stringify(lastEntry)];

          // Update the database with the modified chat_array
          const updateQuery = `UPDATE ${chat_v4_table.schemaTableName} SET chat_array = $1 WHERE ${chat_v4_table.session_id} = $2`;
          const updateValues = [updatedChatArray, session_id];

          try {
            await connection.query(updateQuery, updateValues);
            console.log('Chat array updated successfully.');
          } catch (error) {
            console.error('Error updating chat array:', error);
            return res.status(500).send({ message: 'Error updating chat array' });
          }
          return res.status(200).send({
            status: 'done',
            data: async_out,
            cleanedData: cleanedData,
            graphAnswer: graphAnswer,
            followUpQuestions: followUpQuestions,
            pythonCode: pythonCode,
            query_id: query_id,
            postgres_query: postgres_query,
            newTable: null
          });
        }
      }
    });
  } catch (error) {
    console.error('Error fetching data from database:', error);
    res.status(500).send({ message: 'Error fetching data from database' });
  }
};


export const getChatHistory = async (req, res) => {
  const { user_id, session_id } = req.body;

  try {
    let query, values;

    if (session_id == null) {
      // Query when session_id is null, joining with the reports table and counting records
      query = `
        SELECT 
          chat.${chat_v4_table.chat_name}, 
          chat.${chat_v4_table.session_id}, 
          chat.${chat_v4_table.created_date}, 
          chat.${chat_v4_table.is_starred}, 
          chat.${chat_v4_table.file}, 
          COUNT(CASE WHEN report.${reports_table.is_deleted} = false THEN 1 END) AS report_count,
          COUNT(CASE WHEN report.${reports_table.saved_to_dashboard} = true THEN 1 END) AS saved_to_dashboard_count
        FROM 
          ${chat_v4_table.schemaTableName} AS chat
        LEFT JOIN 
          ${reports_table.schemaTableName} AS report 
        ON 
          chat.${chat_v4_table.session_id} = report.${reports_table.session_id}
        WHERE 
          chat.${chat_v4_table.user_id} = $1
        GROUP BY 
          chat.${chat_v4_table.chat_name}, 
          chat.${chat_v4_table.session_id}, 
          chat.${chat_v4_table.created_date}, 
          chat.${chat_v4_table.is_starred},
          chat.${chat_v4_table.file}
      `;
      values = [user_id];
    } else {
      // Query when session_id is provided
      query = `
        SELECT * 
        FROM ${chat_v4_table.schemaTableName} AS chat
        WHERE chat.${chat_v4_table.user_id} = $1 AND chat.${chat_v4_table.session_id} = $2
      `;
      values = [user_id, session_id];
    }

    console.log("Executing query:", query); // Log the executed query
    console.log("Query values:", values);   // Log the query values

    connection.query(query, values, (error, results) => {
      if (error) {
        res.send({ message: 'Error getting data' });
      } else {
        res.send({ status: 'success', data: results.rows });
      }
    });
  } catch (error) {
    console.error('Error fetching data from external API:', error);
    res.send({ message: 'Error fetching data from external API' });
  }
};

const analyzeData = (data, columns, org_headers_length) => {
  const totalRecords = data.length;
  const summary = [];

  summary.push(`I am analysing the file you have uploaded:`);
  summary.push(`1. The File originally had ${org_headers_length} columns`);
  summary.push(`2. I have added ${columns.length - org_headers_length} more additional columns which are required`)
  summary.push(`2. There are ${totalRecords} records`);

  const nonMissingColumns = [];
  const completelyMissingColumns = [];
  const partiallyMissingColumns = [];

  columns.forEach((column, index) => {
    const nonMissingCount = data.filter(row => row[column] !== null && row[column] !== '').length;
    const missingCount = totalRecords - nonMissingCount;
    const missingPercentage = (missingCount / totalRecords) * 100;

    if (missingCount === 0) {
      nonMissingColumns.push(column);
    } else if (missingPercentage === 100) {
      completelyMissingColumns.push(column);
    } else {
      partiallyMissingColumns.push({ column, missingPercentage });
    }
  });

  if (nonMissingColumns.length > 0) {
    summary.push(`3. ${nonMissingColumns.join(', ')} columns have no missing values`);
  }

  if (completelyMissingColumns.length > 0) {
    summary.push(`4. ${completelyMissingColumns.join(', ')} columns have 100% missing values`);
  }

  if (partiallyMissingColumns.length > 0) {
    partiallyMissingColumns.forEach((col, index) => {
      summary.push(`${index + 5}. "${col.column}" column has ${col.missingPercentage.toFixed(2)}% missing values`);
    });
  }

  return summary.join('\n');
};

export const uploadCSVinDB = async (req, res) => {
  const chunkSize = 500;
  const data = req.body.data;
  const attachedFile = req.body.filename;
  const totalRecords = data.length;
  const user_id = req.body.user_id;
  const query_id = req.body.query_id;
  const session_id = req.body.session_id;
  const org_headers_length = Object.keys(data[0]).length

  // Required headers
  const requiredHeaders = [];

  // Helper function to transform column names
  const transformColumnName = (col) => {
    let transformed = col.split('_')?.map(camelCase).join('_');
    transformed = transformed.toLowerCase(); // Convert to lowercase after camelCase transformation
    if (/^\d/.test(transformed)) {
      transformed = 'col_' + transformed; // Prefix with 'col_' if it starts with a digit
    }
    return transformed;
  };

  // Convert column names to lowercase, filter out blank headers and handle account_country transformation
  const lowercaseData = data.map(row => {
    const newRow = {};
    for (const key in row) {
      if (key.trim() !== "") { // Ignore blank headers
        newRow[key.toLowerCase()] = row[key];
      }
    }
    // Transform account_country values
    // if (!newRow['account_country'] || newRow['account_country'].toUpperCase() === 'US' || newRow['account_country'].toUpperCase() === 'USA') {
    //   newRow['account_country'] = "United States";
    // }
    return newRow;
  });

  // Create a mapping for columns to their possibly transformed names
  let columnMap = Object.keys(lowercaseData[0]).reduce((map, col) => {
    if (col.trim() !== "") { // Ensure the header is not blank
      const transformedCol = transformColumnName(col);
      map[col] = transformedCol;
    }
    return map;
  }, {});

  const generateRandomTableName = (filename) => {
    const randomTableNameMaxLength = 30;
    const truncatedFilename = filename.substring(0, randomTableNameMaxLength);
    // Append current datetime
    const currentDatetime = new Date().toISOString().replace(/[^0-9]/g, '');
    const camelCaseFile = `${truncatedFilename}_${currentDatetime}`;
    const finalFileName = camelCaseFile.toLowerCase()
    return finalFileName;
  };

  // Add any missing required headers to columnMap
  requiredHeaders.forEach(header => {
    if (!columnMap.hasOwnProperty(header)) {
      columnMap[header] = transformColumnName(header);
      // Add default values for missing columns in the data
      lowercaseData.forEach(row => row[header] = null);
    }
  });

  const columns = Object.keys(columnMap);
  const transformedColumns = Object.values(columnMap);
  const randomTableName = `new_table_${query_id.replace(/-/g, '_')}`
  let currentIndex = 0;

  try {
    // Step 1: Create table with dynamic columns
    const createTableQuery = `
      CREATE TABLE insightTables.${randomTableName} (
        s_no SERIAL PRIMARY KEY,
        ${columns.map(col => `"${columnMap[col]}" TEXT`).join(', ')}
      );
    `;
    await connection.query(createTableQuery);

    // Step 2: Insert data in chunks
    const processDataChunk = async () => {
      while (currentIndex < totalRecords) {
        const chunk = lowercaseData.slice(currentIndex, currentIndex + chunkSize);

        // Construct parameterized values and placeholders
        const values = [];
        const placeholders = chunk.map((row, rowIndex) => {
          const uai = 'uai' + Math.floor(100000000000 + Math.random() * 900000000000);
          row['ic_accountid'] = uai;
          const rowValues = columns.map(col => row[col]);
          values.push(...rowValues);
          return `(${columns.map((_, colIndex) => `$${rowIndex * columns.length + colIndex + 1}`).join(', ')})`;
        }).join(', ');

        const insertQuery = `
          INSERT INTO insightTables.${randomTableName} (${transformedColumns.map(col => `"${col}"`).join(', ')})
          VALUES ${placeholders};
        `;

        await new Promise((resolve, reject) => {
          connection.query(insertQuery, values, (error, results) => {
            if (error) {
              reject(error);
            } else {
              console.log(`Chunk inserted successfully into ${randomTableName}`);
              resolve(results);
            }
          });
        });

        currentIndex += chunkSize;
      }

      console.log("All chunks processed", currentIndex);
    };

    await processDataChunk();

    // Step 3: Analyze the data and generate the summary
    const summary = analyzeData(lowercaseData, columns, org_headers_length);

    // Step 4: Insert metadata into chat_v4 table
    let insertQuery;
    let insertValues;
    const newFileEntry = { tableName: randomTableName, filename: attachedFile };
    if (session_id != null) {
      insertQuery = `
      UPDATE ${chat_v4_table.schemaTableName}
      SET 
        ${chat_v4_table.chat_array} = ${chat_v4_table.chat_array} || $1,
        ${chat_v4_table.file_table_name} = $2,
        ${chat_v4_table.schema_name} = $3,
        ${chat_v4_table.file} = ${chat_v4_table.file} + 1,
        ${chat_v4_table.file_list} = COALESCE(${chat_v4_table.file_list}, '{}') || $5
      WHERE ${chat_v4_table.session_id} = $4
      RETURNING ${chat_v4_table.session_id};
    `;
    insertValues = [
      [
        {
          question: `You've uploaded ${attachedFile}`,
          cleanedData: summary,
          tableName: randomTableName,
          topic: attachedFile,
          query_id: query_id
        }
      ],
      randomTableName,
      "insightTables",
      session_id,
      [newFileEntry] // JSON array to append
    ];
    } else {
      insertQuery = `
      INSERT INTO ${chat_v4_table.schemaTableName} (
        ${chat_v4_table.chat_name}, ${chat_v4_table.user_id}, ${chat_v4_table.file_table_name},
        ${chat_v4_table.schema_name}, ${chat_v4_table.query}, ${chat_v4_table.chat_array},
        ${chat_v4_table.file}, ${chat_v4_table.file_list}
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING ${chat_v4_table.session_id};
    `;
  
    insertValues = [
      attachedFile,
      user_id,
      randomTableName,
      "insightTables",
      `You've uploaded ${attachedFile}`,
      [
        {
          question: `You've uploaded ${attachedFile}`,
          cleanedData: summary,
          tableName: randomTableName,
          topic: attachedFile,
          query_id: query_id
        }
      ],
      1,
      [newFileEntry] 
    ];
    }

    const insertResult = await new Promise((resolve, reject) => {
      connection.query(insertQuery, insertValues, (error, results) => {
        if (error) {
          return reject(error);
        }
        return resolve(results.rows[0][chat_v4_table.session_id]);
      });
    });

    res.send({ status: "success", tableName: randomTableName, sessionId: insertResult, summary: summary, question: `You've uploaded ${attachedFile}` });
  } catch (error) {
    console.error("Error processing CSV data:", error);
    res.status(500).json({ message: error?.message, error });
  }
};



export const ragQuery = async (req, res) => {
  const { session_id, user_id, question } = req.body;
  const payload = {
    session_id,
    user_id,
    query: question,
  };
  console.log(payload);

  try {
    const config = {
      method: "POST",
      url: "http://54.145.37.119:8001/demoapp/structured/",
      data: JSON.stringify(payload),
      headers: {
        "Content-Type": "application/json",
      },
    };

    const response = await axios.request(config);

    const responseData = response.data;
    if (responseData.Status === 'PASS') {
      let modifiedResult = { ...responseData.result };
      const currentDate = new Date();
      const formattedDate = currentDate.toISOString();

      const resultWithDate = {
        ...modifiedResult,
        date: formattedDate
      };
      console.log(resultWithDate, "resultWithDate")
      let query;
      let value;
      query = `UPDATE ${chat_v4_table.schemaTableName} SET ${chat_v4_table.chat_array} = ${chat_v4_table.chat_array} || $1 WHERE ${chat_v4_table.session_id} = $2 RETURNING ${chat_v4_table.session_id}`;
      value = [[resultWithDate], session_id];

      connection.query(query, value, (error, results) => {
        if (error) {
          res.send({ message: 'Error Saving data' });
          console.log(error);
        } else {
          res.status(200).json({ responseData });
        }
      });
    } else {
      res.send({ message: 'External API returned unsuccessful status' });
      //   console.log()
    }
    console.log(responseData);


  } catch (error) {
    console.error(error);
    res.status(500).json({
      status: "error",
      error: error,
      message: "Server down, please try after sometime",
    });
  }
};

export const handleFeedback = async (req, res) => {
  const { session_id, chat, feedbackType, user_id, message } = req.body;
  console.log(JSON.parse(chat).query_id, '-----------------------------')
  try {
    let query, values;
    let selectArray = `SELECT ${chat_v4_table.chat_array} FROM ${chat_v4_table.schemaTableName} WHERE ${chat_v4_table.session_id} = $1`;
    connection.query(selectArray, [session_id], (error, results) => {
      if (error) {
        res.send({ message: 'Error getting data' });
        console.log(error);
      } else {
        // res.send({ status: 'success', data: results.rows });
        console.log(results.rows[0], '++++++++++++++++++++++++++++++++++++++++++')
        const chat_array = results?.rows[0]?.chat_array
        const element = chat_array.find(item => item.query_id === JSON.parse(chat).query_id)
        if (element) {
          element.feedback = feedbackType == true ? "+" : "-";
          console.log("Updated element:", element);
          console.log(chat_array, '----------------------');
          let updateArray = `UPDATE ${chat_v4_table.schemaTableName} SET ${chat_v4_table.chat_array} = $1 WHERE ${chat_v4_table.session_id} = $2`;
          connection.query(updateArray, [chat_array, session_id], (error, results) => {
            if (error) {
              res.send({ message: 'Error getting data' });
              console.log(error);
            } else {
              query = `INSERT INTO ${chat_v4__feedback_table.schemaTableName} (${chat_v4__feedback_table.session_id}, ${chat_v4__feedback_table.user_id}, ${chat_v4__feedback_table.feedbacktype}, ${chat_v4__feedback_table.chat}, ${chat_v4__feedback_table.message}) VALUES ($1, $2, $3, $4, $5) RETURNING ${chat_v4__feedback_table.session_id}`;
              values = [session_id, user_id, feedbackType, chat, message]

              connection.query(query, values, (error, results) => {
                if (error) {
                  res.send({ message: 'Error getting data' });
                  console.log(error);
                } else {
                  res.send({ status: 'success', data: results.rows, chat: chat_array });
                }
              });
            }
          });
        }
      }
    });
  } catch (error) {
    console.error('Error fetching data from external API:', error);
    res.send({ message: 'Error fetching data from external API' });
  }
};
export const uploadToS3 = async (req, res) => {
  try {
    const { query_id } = req.body;

    const sanitizedQueryId = query_id.replace(/-/g, '');

    const key = `${sanitizedQueryId}`;

    const params = {
      Bucket: "copilotupload",
      Key: key,
      ContentType: 'text/csv',
    };
    console.log("PARAMS:", params);
    const uploadURL = await s3.getSignedUrlPromise("putObject", params);

    res.json({ uploadURL });
  } catch (err) {
    console.error("Error generating pre-signed URL:", err);
    res.status(500).json({ error: "Failed to generate pre-signed URL" });
  }
};
export const saveFile = async (req, res) => {
  const { query_id, user_id, url, file_name } = req.body;

  try {
    // Check if query_id exists
    const checkQuery = `SELECT ${copilotupload_table.query_id} FROM ${copilotupload_table.schemaTableName} WHERE ${copilotupload_table.query_id} = $1`;
    const checkResult = await connection.query(checkQuery, [query_id]);

    if (checkResult.rows.length === 0) {
      // If query_id does not exist, insert the new report
      const insertQuery = `INSERT INTO ${copilotupload_table.schemaTableName} (${copilotupload_table.file_url}, ${copilotupload_table.file_name}, ${copilotupload_table.user_id}, ${copilotupload_table.query_id}) VALUES ($1, $2, $3, $4) RETURNING *`;
      const insertValues = [url, "Trial", user_id, query_id];

      const insertResult = await connection.query(insertQuery, insertValues);
      res.send({ status: 'success', data: insertResult.rows });
    } else {
      // If query_id exists, ignore
      res.send({ status: 'ignored', message: 'query_id already exists' });
    }
  } catch (error) {
    console.error('Error saving report:', error);
    res.send({ message: 'Error saving report' });
  }
};
export const starChat = async (req, res) => {
  const { session_id, star_value } = req.body;

  try {
    const updateQuery = `UPDATE ${chat_v4_table.schemaTableName} SET ${chat_v4_table.is_starred} = $1 WHERE ${chat_v4_table.session_id} = $2`;
    const updateValues = [star_value, session_id];

    const updateResult = await connection.query(updateQuery, updateValues);
    res.send({ status: 'success' });

  } catch (error) {
    console.error('Error starring chat:', error);
    res.send({ message: 'Error starring chat' });
  }
};

export const editChatName = async (req, res) => {
  const { session_id, chat_name } = req.body;

  try {
    const updateQuery = `UPDATE ${chat_v4_table.schemaTableName} SET ${chat_v4_table.chat_name} = $1 WHERE ${chat_v4_table.session_id} = $2`;
    const updateValues = [chat_name, session_id];

    const updateResult = await connection.query(updateQuery, updateValues);
    res.send({ status: 'success' });

  } catch (error) {
    console.error('Error editing chatName:', error);
    res.send({ message: 'Error editing chat name' });
  }
};

export const listFiles = async (req, res) => {
  const { session_id } = req.body
  try {
    const config = {
      method: 'POST',
      url: `https://vnggl7etafv24fzbk45b5r3woe0mfcgn.lambda-url.us-east-1.on.aws/get-objects?folder_name=copilotupload&user_id=${session_id}`,
      headers: {
        'accept': 'application/json',
        'token': 'zkfhnpiehvcjdloehbkxjdk',
      },
    };

    const response = await axios.request(config);

    const responseData = response.data;

    res.status(200).json(responseData);
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: 'error', error: error, message: 'Server down, please try after sometime' });
  }
};

export const downloadFiles = async (req, res) => {
  const { s3_path } = req.body
  try {
    const config = {
      method: 'GET',
      url: `http://3.236.218.40:8015/download?s3_path=${s3_path}`,
      headers: {
        'accept': 'application/json',
        'token': 'zkfhnpiehvcjdloehbkxjdk',
      },
    };

    const response = await axios.request(config);

    const responseData = response.data;

    res.status(200).json(responseData);
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: 'error', error: error, message: 'Server down, please try after sometime' });
  }
};

function sendEmail(mailData) {
  return new Promise(function (myResolve, myReject) {
    console.log('email sending promise')
    transporter.sendMail(mailData, (err, info) => {
      console.log(err)
      if (err) throw myReject(err);
      if (info) {
        console.log('email sent successfully')
        myResolve(info);
      };
    })
  });
}
function capitalizeFirstLetter(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

function formatNameFromEmail(email) {
  const [namePart] = email.split('@');
  const nameParts = namePart.split('.');

  if (nameParts.length === 2) {
    return `${capitalizeFirstLetter(nameParts[0])} ${capitalizeFirstLetter(nameParts[1])}`;
  }
  return capitalizeFirstLetter(nameParts[0]);
}
async function saveBase64Image(base64Img, filePath) {
  const base64Data = base64Img.replace(/^data:image\/\w+;base64,/, '');
  const buffer = Buffer.from(base64Data, 'base64');
  await fs.writeFile(filePath, buffer);
}
export async function generateShareDataTemplate(receiverEmails, sendersEmail, imageUrl) {
  const userName = formatNameFromEmail(receiverEmails);
  const sender = formatNameFromEmail(sendersEmail);
  try {
    const templateSource = await fs.readFile('emailTemplates/shareInsightTemplate.hbs', 'utf8');
    const template = Handlebars.compile(templateSource);
    const emailContent = template({
      userName: userName,
      senderMail: sender,
      logoUrl: emailImgLink,
      imageUrl: imageUrl // Use the image URL
    });

    return emailContent;
  } catch (error) {
    console.error('Error reading or compiling email template:', error);
    throw error;
  }
}

export const sendShareDataEmail = async (req, res) => {
  const { receiversEmail, sendersEmail, base64Img, sql_query } = req.body;
  const fromEmail = 'noreply@gtmcopilot.com';
  const toEmail = receiversEmail;

  // Path for temporary image
  const tempImagePath = path.join(__dirname, 'tempImage.png');

  try {
    // Check if base64Img is not null or empty
    let imageUrl = null;

    if (base64Img && base64Img.trim() !== '') {
      // Save the base64 image to a file
      await saveBase64Image(base64Img, tempImagePath);
      console.log('Temporary image file created successfully');
      imageUrl = `cid:image@123`; // Content-ID for embedded image
    } else {
      console.log('No image provided, proceeding without image.');
    }

    // 1. Execute the SQL query
    const { rows } = await connection.query(sql_query);

    // 2. Convert SQL query result to CSV
    const json2csvParser = new Parser();
    const csv = json2csvParser.parse(rows);

    // 3. Create a temporary CSV file
    const csvPath = path.join(__dirname, 'query_result.csv');
    await fs.writeFile(csvPath, csv);
    console.log('CSV file created successfully');

    // 4. Generate the email template using the local image URL (if it exists)
    const enrichTemplate = await generateShareDataTemplate(
      receiversEmail,
      sendersEmail,
      imageUrl // This will be null if no image is provided
    );

    // 5. Prepare the email data
    const mailData = {
      from: fromEmail,
      to: toEmail,
      bcc: ['jiten@icustomer.ai', 'rohan@icustomer.ai', 'david@icustomer.ai'],
      subject: "You've an Insight to view!",
      html: enrichTemplate,
      attachments: [
        {
          filename: 'query_result.csv',
          path: csvPath,
        },
      ],
    };

    // Attach the image only if it exists
    if (imageUrl) {
      mailData.attachments.push({
        filename: 'tempImage.png',
        path: tempImagePath,
        cid: 'image@123', // This matches the Content-ID in the email template
      });
    }

    console.log('Mail data built successfully:', mailData);

    // 6. Send the email
    await sendEmail(mailData);
    console.log('Email sent successfully');

    // 7. Clean up the temporary files
    await fs.unlink(csvPath);
    console.log('Temporary CSV file deleted');
    if (imageUrl) {
      await fs.unlink(tempImagePath); // Delete the image after sending
      console.log('Temporary image file deleted');
    }

    res.send({ status: 'success' });

  } catch (error) {
    console.error('Error sending share data email:', error);
    res.status(500).send({ message: 'Error sending email' });
  }
};


export default router;

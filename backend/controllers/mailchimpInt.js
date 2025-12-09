import axios from "axios";
import express from "express";
import { connection } from "../connection/pg.js";
import { userintegration_table } from "../environments/tableConfig.js";
import { log } from "console";

const router = express.Router();
export const saveMailchimpToken = async (req, res) => {
  const { code } = req.body;
  const { user } = req.user;
  try {
    const config = {
      method: "GET",
      url: `https://n5afajelskgwbwk6zkan646anq0safut.lambda-url.us-east-1.on.aws/save-token?callback_code=${code}&user_id=${req.user.organisation_id}`,
    };
    console.log(config)
    const response = await axios.request(config);
    console.log(response.data, "-----------------")
    if (response.data == true) {
      return res.status(200).json({ message: "MailChimp connected successfully" });
    } else {
      // console.error("External API error:", response.data);
      return res.status(500).json({
        response
      });
    }
  } catch (error) {
    console.error("Server error:", error.response);
    if(error?.response?.status == 400) {
      res.status(500).json({
        status: "error",
        message: "The Mailchimp code is expired, please reconnect.",
      })
    } else {
      res.status(500).json({
        status: "error",
        error: error.message || error,
        message: "Server down, please try again later.",
      });
    }
  }
};

export const getMailChimpAudience = async (req, res) => {
  const { user } = req.user;
  const { user_id } = req.body;
  try {
    const config = {
      method: "GET",
      url: `https://n5afajelskgwbwk6zkan646anq0safut.lambda-url.us-east-1.on.aws/get-audience?user_id=${user_id || req.user.organisation_id}`,
    };
    console.log(config)
    const response = await axios.request(config);
    // console.log(response.data.length, "-----------------")
    if (response.data) {
      return res.status(200).json({ result: response.data });
    } else {
      // console.error("External API error:", response.data);
      return res.status(500).json({
        response
      });
    }
  } catch (error) {
    console.error("Server error:", error.response);

      res.status(500).json({
        status: "error",
        error: error.message || error,
        message: "Server down, please try again later.",
      });
    
  }
};

export const pushToMailChimp = async (req, res) => {
  const { user } = req.user; 
  const {source_schema, source_table, audience_id} = req.body; 
  const requestBody = {
    user_id : req.user.organisation_id,
    source_schema,
    source_table,
    audience_id,
    status: ['subscribed']
  }
  try {
    const config = {
      method: "POST", 
      url: "https://n5afajelskgwbwk6zkan646anq0safut.lambda-url.us-east-1.on.aws/push",
      headers: {
        "Content-Type": "application/json", 
      },
      data: requestBody, 
    };

    console.log("Config:", config);

    const response = await axios.request(config);
    console.log("Response:", response.data);

    if (response.data) {
      return res.status(200).json({ result: response.data });
    } else {
      return res.status(500).json({
        message: "External API returned no data.",
      });
    }
  } catch (error) {
    console.error("Server error:", error);

    res.status(500).json({
      status: "error",
      error: error.message || error,
      message: "Server down, please try again later.",
    });
  }
};

export const mailChimpStatus = async (req, res) => {
  try {
    const querySelect = `
      SELECT ${userintegration_table.integrationname} 
      FROM ${userintegration_table.schemaTableName} 
      WHERE ${userintegration_table.user_id} = $1 
      AND ${userintegration_table.integrationname} = $2
    `;
    const valuesSelect = [req?.user?.organisation_id, "Mailchimp"];

    const result = await connection.query(querySelect, valuesSelect);
    const isIntegrationExists = result.rows.length > 0;
    res.status(200).json({ result: isIntegrationExists });
  } catch (error) {
    console.error("Error fetching data:", error);
    res.status(500).json({ message: 'Error fetching data', error: error.message });
  }
};

export default router;

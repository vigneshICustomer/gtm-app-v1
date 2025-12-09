import express from "express";
import { connection } from "../connection/pg.js";
import { userintegration_table } from "../environments/tableConfig.js";
import { log } from "console";

const router = express.Router();

export const integrationStatus = async (req, res) => {
  try {
    var querySelect;
    const { userid, source } = req.body;
    if(source == 'freemium'){
      querySelect = `SELECT ${userintegration_table.integrationname} FROM ${userintegration_table.schemaTableName} WHERE ${userintegration_table.user_id}=$1 AND ${userintegration_table.status}=$2 AND ${userintegration_table.integrationname} = 'Salesforce'`;
    } 
    else {
      querySelect = `SELECT ${userintegration_table.integrationname} FROM ${userintegration_table.schemaTableName} WHERE ${userintegration_table.user_id}=$1 AND ${userintegration_table.status}=$2`;
    }
    const valuesSelect = [userid, true];

    const result = await connection.query(querySelect, valuesSelect);

    const integrationNames = result.rows.map((row) => row[userintegration_table.integrationname]);

    res.status(200).json({ message: 'Integration names fetched successfully', data: integrationNames });
  } catch (error) {
    console.error("Error fetching data:", error);
    res.status(500).json({ message: 'Error fetching data', error: error.message });
  }
};

export const getUserIntegrations = async (req, res) => {
  const {id} = req.user
  try {
    const query = `SELECT ${userintegration_table.integrationname}, ${userintegration_table.status}, ${userintegration_table.createddate}, ${userintegration_table.updateddate} FROM ${userintegration_table.schemaTableName} WHERE ${userintegration_table.user_id}=$1`;
    const result = await connection.query(query, [id])
    res.status(200).json({ message: "Users Integrations fetched successfully!", data: result.rows})
  } catch (error) {
    console.error("Error fetching data:", error);
    res.status(500).json({ message: 'Error fetching data', error: error.message });
  }
}

export default router;

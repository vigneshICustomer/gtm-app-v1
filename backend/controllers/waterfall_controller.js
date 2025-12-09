import express from "express";
import axios from "axios";
import { connection } from "../connection/pg.js";
import { chat_v4_table } from "../environments/tableConfig.js";
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

export const createSession = async (req, res) => {
  try {
    const { user_id } = req.body;
    const session_id = uuidv4();
    const query = `INSERT INTO ${chat_v4_table.schemaTableName} (${chat_v4_table.session_id}, ${chat_v4_table.user_id}) VALUES ($1, $2) RETURNING ${chat_v4_table.session_id}`
    connection.query(query, [session_id, user_id], (error, results) => {
        if (error) throw error;
        // console.log(results?.rows)
        res.status(200).json({ message: 'Session Created', session_id: results?.rows[0]?.session_id });
    })
  } catch (error) {
    console.error("Error fetching data:", error);
    res.status(500).json({ message: 'Error fetching data', error: error?.message });
  }
};

export const startAgent = async (req, res) => {
  try {
    const { user_id, session_id, email, testClicked } = req.body;
    // console.log(JSON.parse(testClicked))
    if (JSON.parse(testClicked)) {
      const query = `UPDATE ${chat_v4_table.schemaTableName} SET ${chat_v4_table.async_out} = '', ${chat_v4_table.chat_array} = NULL WHERE ${chat_v4_table.session_id} = $1`
      connection.query(query, [session_id], (error, results) => {
          if (error) throw error;
          // console.log(results?.rows)
          // res.status(200).json({ message: 'Session Created', session_id: results?.rows[0]?.session_id });
      })
    }
    const payload = {
      email_id: email,
      session_id,
      user_id
    }
    const config = {
      method: 'POST',
      url:  "http://54.145.37.119:8002/multiagentapp/workflow/",
      data: payload,
      headers: {
          'Content-Type': 'application/json'
      },
    };

    const response = axios.request(config);
    // console.log(response)
    res.send("Agent Started")
  } catch (error) {
    console.error("Error starting agent", error);
    res.status(500).json({ message: 'Error starting agent', error: error?.message });
  }
};

export const pollAgent = async (req, res) => {
  try {
    const { user_id, session_id } = req.body;
    const query = `SELECT ${chat_v4_table.flag}, ${chat_v4_table.async_out} FROM ${chat_v4_table.schemaTableName} WHERE ${chat_v4_table.session_id} = $1 AND ${chat_v4_table.user_id} = $2`
    connection.query(query, [session_id, user_id], (error, results) => {
        if (error) throw error;
        // console.log(results?.rows)
        res.status(200).json({ message: 'Polled', flag: results?.rows[0]?.flag, async_out: results?.rows[0]?.async_out });
    })
  } catch (error) {
    console.error("Error polling agent", error);
    res.status(500).json({ message: 'Error polling agent', error: error?.message });
  }
};

export const chatAgent = async (req, res) => {
  try {
    const { user_id, session_id } = req.body;
    const query = `SELECT ${chat_v4_table.chat_array} FROM ${chat_v4_table.schemaTableName} WHERE ${chat_v4_table.session_id} = $1 AND ${chat_v4_table.user_id} = $2`
    connection.query(query, [session_id, user_id], (error, results) => {
        if (error) throw error;
        // console.log(results?.rows)
        res.status(200).json({ message: 'Polled', chatArray: results?.rows[0]?.chat_array });
    })
  } catch (error) {
    console.error("Error polling agent", error);
    res.status(500).json({ message: 'Error polling agent', error: error?.message });
  }
};

export default router;

import { JWT } from "google-auth-library";
import { GoogleSpreadsheet } from "google-spreadsheet";
import express from "express";
import { connection } from "../connection/pg.js";
import puppeteer from 'puppeteer';
import { calendarData_table } from "../environments/tableConfig.js";
let newDoc;
const router = express.Router();

export const addCalendarEvents = async (req, res) => {
  console.table(req.body);
  const { user_id, calendarDataItems } = req.body;

  try {
    const results = await Promise.all(calendarDataItems.map(async (element, index) => {
      const {
        summary,
        description,
        location,
        start,
        end,
        organizer,
        status,
        recurrence,
        attendees,
        attachments,
        categories
      } = element;

      const query = `INSERT INTO ${calendarData_table.schemaTableName} (${calendarData_table.user_id}, ${calendarData_table.summary}, ${calendarData_table.description}, ${calendarData_table.eventlocation}, ${calendarData_table.start_time}, ${calendarData_table.end_time}, ${calendarData_table.organizer}, ${calendarData_table.status}, ${calendarData_table.recurrence}, ${calendarData_table.attendees}, ${calendarData_table.attachments}, ${calendarData_table.categories}) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`;

      const values = [
        user_id,
        summary || "",
        description || "",
        location || "",
        start || "",
        end || "",
        (organizer && organizer.email) || "",
        status || "",
        recurrence || "",
        attendees || "",
        attachments || "",
        categories || ""
      ];

      return new Promise((resolve, reject) => {
        connection.query(query, values, (error, result, fields) => {
          if (error) {
            console.error(`Error executing query ${index + 1}:`, error);
            reject(error);
          } else {
            resolve(result);
          }
        });
      });
    }));

    console.log("All queries executed successfully");
    res.status(200).json({ message: 'Data added successfully', apiData: req.apiData, results });
  } catch (error) {
    console.error('Error adding data to the database:', error);
    res.status(500).json({ message: 'Error adding data to the database', error: error.message });
  }
};



export const establishConnection = async (req, res) => {
  //   console.log(req.body);
  try {
    newDoc = null;
    const { email, key, spreadSheetId, data } = req.body;
    // console.log(email);
    // console.log(key);
    // console.log(spreadSheetId);
    // console.log(data);

    const scopes = [
      "https://www.googleapis.com/auth/spreadsheets",
      "https://www.googleapis.com/auth/drive",
      "https://www.googleapis.com/auth/drive.readonly",
      "https://www.googleapis.com/auth/drive.file",
    ];
    // console.log(scopes);

    const serviceAccountAuth = new JWT({
      email: email,
      key: key,
      scopes: scopes,
    });

    // console.log(serviceAccountAuth);

    try {
      newDoc = new GoogleSpreadsheet(spreadSheetId, serviceAccountAuth);
    //   console.log(newDoc);

      await newDoc.loadInfo();
      const docTitle = newDoc.title;
      console.log(docTitle);
      if (newDoc) {
        const sheet = newDoc.sheetsByIndex[0];
        if (sheet) {
          await sheet.resize({ rowCount: 1000, columnCount: 70 });
          await sheet.setHeaderRow(Object.keys(data[0]));
        } else {
          console.log("Sheet not found in the document.");
          res.send({ status: "error", message: "Sheet not found in the document." });
        }
      }

      //   const permissions = await newDoc.listPermissions();
      //   console.log(permissions);

      console.log("done");
      res.send({ status: "success", docTitle: docTitle });
    } catch (error) {
      const JSONError = JSON.parse(JSON.stringify(error))
      console.log(JSONError)
      res.send({ status: "error", message: "Error establishing Spreadsheet Connection", error: JSONError });
    }
  } catch (error) {
    console.log(error);
    const JSONError = JSON.parse(JSON.stringify(error))
    res.send({ status: "error", message: "Error generating JWT Token", error: JSONError });
  }
};

export const writeInSheet = async (req, res) => {
    const { data } = req.body;
    console.log(data);
    try {
        const sheet = newDoc.sheetsByIndex[0];
 
        await sheet.addRows(data);   

        console.log("Record added to the sheet:", data);   
        res.send({ status: "success", message: "Record added to the sheet", data: data });

    } catch (error) {
        const JSONError = JSON.parse(JSON.stringify(error))
        console.log(JSONError);
        res.send({ status: "error", message: "Error while writing into file", error: JSONError });
    }
}
export default router;
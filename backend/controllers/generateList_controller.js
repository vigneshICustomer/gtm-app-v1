import express from "express";
import { connection } from "../connection/pg.js";
import puppeteer from 'puppeteer';
import { list_table, tenant_table } from "../environments/tableConfig.js";
const router = express.Router();

export const createListRecord = async (req, res) => {
  console.table(req.body);
  const { listName, selectedICPs, user_id, createdBy } = req.body;
  const query = `INSERT INTO ${list_table.schemaTableName} (${list_table.listname}, ${list_table.user_id}, ${list_table.icpid}, ${list_table.createddate}, ${list_table.createdby}) VALUES ($1, $2, $3, current_timestamp, $4)`;
  const values = [listName, user_id, selectedICPs, createdBy];
  connection.query(query, values, (error, results, fields) => {
    if (error) throw error;
    res.status(200).json({ message: 'List created successfully', apiData: req.apiData });
  });
};

export const getAllListData = async (req, res) => {
  const {user_id} = req.body;
  const query = `SELECT * FROM ${list_table.schemaTableName} WHERE ${list_table.user_id} = $1 AND ${list_table.isdeleted}=0`
  connection.query(query, [user_id], (error, results) => {
    if (error) {
      res.status(500).json({ message: 'Error fetching data' });
    } else {
      res.send(results.rows);
      console.log(results);
    }
  });   
}

export const updateListRecord = async (req, res) => {
  const { listName, selectedICPs, createdBy } = req.body;
  const id = req.params.id;
  
  const query = `UPDATE ${list_table.schemaTableName} SET ${list_table.listname}=$1, ${list_table.icpid}=$2, ${list_table.createdby}=$3, ${list_table.updateddate}=current_timestamp WHERE ${list_table.listid}=$4`;

  const values = [listName, selectedICPs, createdBy, id];
  connection.query(query, values, (error, results, fields) => {
    if (error) {
      console.log(error);
      res.status(500).json({ message: 'Error updating data' });
    } else {
      console.log(results);
      res.status(200).json({ message: 'List updated successfully' });
    }
  });
};

export const deleteListRecord = async (req, res) => {
  const id = req.params.id;

  const query = `UPDATE ${list_table.schemaTableName} SET ${list_table.isdeleted}=$1 WHERE ${list_table.listid}=$2`;

  connection.query(query, [1, id], (error, results) => {
    if (error) {
      console.log(error);
      res.status(500).json({ message: 'Error updating data' });
    } else {
      console.log(results);
      res.status(200).json({ message: 'List Deleted successfully' });
    }
  });
};

export const getTenantID = async (req, res) => {
    const {tenant_name} = req.body
    const query = `SELECT ${tenant_table.tenantid} FROM ${tenant_table.schemaTableName} WHERE ${tenant_table.tenantname} = $1 `
    connection.query(query, [tenant_name], (error, results, fields) => {
      if (error) throw error
       if(results.rowCount > 0 ){
        res.send({
            status: "success",
            data: results.rows[0],
            tenant_name: tenant_name
        })
    } else {
      res.send({
            status: "error",
            data: 'No user found'
        })
    }
    });

}


export default router;
import express from "express";
import {pool} from "../connection/pg_pool.js";
import async from 'async';
import { connection } from "../connection/pg.js";

import { librarythreadhistory_table, tenant_aic } from "../environments/tableConfig.js";

const router = express.Router();

export const addLibraryHistory = (request, response) => {
  const { user_id, question, answer } = request.body;
  const answerMod = answer?.responseData || [] 
  const query = `INSERT INTO ${librarythreadhistory_table.schemaTableName} (${librarythreadhistory_table.user_id}, ${librarythreadhistory_table.question}, ${librarythreadhistory_table.answer}) VALUES ($1, $2, $3)
  `
  connection.query(query, [ user_id, question, answerMod ], function(error, results){
      if(error) throw error;
      if(results.rowCount > 0){
          response.send({
              status: "success",
              data: results
          })
      } else {
          response.send({
              status: "error",
              data: 'No Data found'
          })
      }
  });
}
export const getLibraryHistory = (request, response) => {
  const { user_id } = request.body;
  const query = `SELECT * FROM ${librarythreadhistory_table.schemaTableName} WHERE ${librarythreadhistory_table.user_id} =$1`
  connection.query(query, [ user_id ], function(error, results){
      if(error) throw error;
      if(results.rowCount > 0){
          response.send({
              status: "success",
              data: results
          })
      } else {
          response.send({
              status: "error",
              data: 'No Data found'
          })
      }
  });
}
export const getTenantAICdata = (request, response) => {
    // const query = `SELECT member, "unique id", company, first_name, last_name, job_title, job_level, job_function, email, "email status", linkedin, remarks FROM ${tenant_aic.schemaTableName}`;
    const query =`SELECT member, "unique id", company, first_name, last_name, job_title, job_level, job_function, email, "email status", linkedin, remarks
    FROM dev.tenant_aic
    ORDER BY 
        CASE WHEN member IS NOT NULL THEN 0 ELSE 1 END,
        CASE WHEN "unique id" IS NOT NULL THEN 0 ELSE 1 END,
        CASE WHEN company IS NOT NULL THEN 0 ELSE 1 END,
        CASE WHEN first_name IS NOT NULL THEN 0 ELSE 1 END,
        CASE WHEN last_name IS NOT NULL THEN 0 ELSE 1 END,
        CASE WHEN job_title IS NOT NULL THEN 0 ELSE 1 END,
        CASE WHEN job_level IS NOT NULL THEN 0 ELSE 1 END,
        CASE WHEN job_function IS NOT NULL THEN 0 ELSE 1 END,
        CASE WHEN email IS NOT NULL THEN 0 ELSE 1 END,
        CASE WHEN "email status" IS NOT NULL THEN 0 ELSE 1 END,
        CASE WHEN linkedin IS NOT NULL THEN 0 ELSE 1 END,
        CASE WHEN remarks IS NOT NULL THEN 0 ELSE 1 END,
    
        member DESC, "unique id" DESC, company DESC, first_name DESC, last_name DESC, job_title DESC, job_level DESC, job_function DESC, email DESC, "email status" DESC, linkedin DESC, remarks DESC`
    connection.query(query, function(error, results){
        if(error) throw error;
        if(results.rowCount > 0){
            response.send({
                status: "success",
                data: results.rows
            });
        } else {
            response.send({
                status: "error",
                data: 'No Data found'
            });
        }
    });
}


export default router
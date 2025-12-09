
import express from "express";
import {connection} from "../connection/pg.js";
import environment from "../environments/environment.js";
import { rate_limiting_table } from "../environments/tableConfig.js";
const router = express.Router();

const updateLimit = async(req, res, next) => {
    try {
        const { question, user_id, resultQuery } = req.body;
        if(resultQuery != 'Query not generated'){
            const rateLimitCount = environment.rateLimitCount;
            const date = new Date().toLocaleDateString();
            
            console.log("update");
            console.log("udpate");
            const query = `SELECT * FROM ${rate_limiting_table.schemaTableName} WHERE ${rate_limiting_table.user_id}=$1 AND ${rate_limiting_table.date} = $2`
            let select = await connection.query(query, [user_id, date])
            
            if(select.rowCount == 0){
                const insertRateLimitCount = await new Promise((resolve, reject) => {
                    const query2 = `INSERT INTO ${rate_limiting_table.schemaTableName} (${rate_limiting_table.user_id}, ${rate_limiting_table.date}, ${rate_limiting_table.rate_limit_count}) VALUES ($1, $2, $3) RETURNING ${rate_limiting_table.id}`
                    connection.query(query2, [user_id, date, 1], (error, results) => {
                        if(error) reject(error);
                        console.log('insert users');
                        console.log(results);
                        console.log('insert users');
                        if(results){
                            resolve(next());
                        }
                    })
                }) 
            } else {
                const updateRateLimitCount = await new Promise((resolve, reject) =>{
                    const query3 =`UPDATE ${rate_limiting_table.schemaTableName} SET ${rate_limiting_table.rate_limit_count} = ${rate_limiting_table.rate_limit_count} + 1 WHERE ${rate_limiting_table.user_id} = $1 AND ${rate_limiting_table.date} = $2`
                    connection.query(query3, [user_id, date], (error, results) => {
                        if(error) reject(error);
                        console.log('update users');
                        console.log(results);
                        console.log('update users');
                        if(results){
                            resolve(next());
                        }
                    })
                })
            }
        } else {

        }
    } catch (err) {
        // If an error occurs, roll back the transaction and return an error response
        console.error(err);
        await connection.query('ROLLBACK');
        res.status(500).send('Internal server error');
    }
}

export default updateLimit;
import express from "express";
import { connection } from "../connection/pg.js";
import environment from "../environments/environment.js";
import { rate_limiting_table } from "../environments/tableConfig.js";
const router = express.Router();

const rateLimit = async(req, res, next) => {
    try {
        const { question, userID } = req.body;
        const rateLimitCount = environment.rateLimitCount;
        const date = new Date().toLocaleDateString();
        console.table(req.body);
        // console.log('SELECT * FROM sfdc.rate_limiting WHERE user_id="'+userID+'" AND rate_limit_count >= "'+rateLimitCount+'" AND date="'+date+'"');
        const query = `SELECT * FROM ${rate_limiting_table.schemaTableName} WHERE ${rate_limiting_table.user_id}=$1 AND ${rate_limiting_table.rate_limit_count} >= $2 AND ${rate_limiting_table.date} = $3`;
        connection.query(query, [userID, rateLimitCount, date], (error, results) => {
            if (error) return error;
            console.log(results)
            if(results.rowCount == 0){
                next();
            } else {
                res.send({
                    status: "daily limit error",
                    message: 'Your daily limit is '+rateLimitCount+', and it is reached today',
                })
            }
        })
    } catch (err) {
        // If an error occurs, roll back the transaction and return an error response
        console.error(err);
        await connection.query('ROLLBACK');
        res.status(500).send('Internal server error');
    }
}

export default rateLimit;
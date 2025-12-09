import express from 'express';
import { userintegration_table } from "../environments/tableConfig.js";
import { connection } from "../connection/pg.js";
const router = express.Router();

export const insertBotAccessToken = async (data, res) => {
  const query = `SELECT * FROM ${userintegration_table.schemaTableName} WHERE ${userintegration_table.user_id} = $1 AND ${userintegration_table.integrationname} = 'Slack'`;
  const pathname = data?.pathname
  let errRedirect, succRedirect;
  if (pathname && pathname.trim() !== "") {
    errRedirect = `https://app.gtmcopilot.com/#${pathname}/integration?sfsuccess=false`
    succRedirect = `https://app.gtmcopilot.com/#${pathname}/integration?slackConnect=true`
  } else {
    errRedirect = "https://app.gtmcopilot.com/#/demoapp/integration?sfsuccess=false"
    succRedirect = "https://app.gtmcopilot.com/#/demoapp/integration?slackConnect=true"
  }
  const values = [
    data.userid
  ]
  connection.query(query, values, (error, results) => {
    if (error) {
      res.redirect(errRedirect);
    } else {
        let query, values;
        if (results.rows.length > 0) {
            query = `UPDATE ${userintegration_table.schemaTableName} SET ${userintegration_table.refresh_token} = $1, ${userintegration_table.updateddate} = current_timestamp WHERE ${userintegration_table.user_id} = $2 AND ${userintegration_table.integrationname} = 'Slack'`;
            values = [
                data?.tokenData?.access_token,
                data?.userid
            ]
        } else {
            query = `INSERT INTO ${userintegration_table.schemaTableName} (${userintegration_table.user_id}, ${userintegration_table.refresh_token}, ${userintegration_table.connection_id}, ${userintegration_table.createddate}, ${userintegration_table.integration_id}, ${userintegration_table.integrationname}, ${userintegration_table.status}) VALUES ($1, $2, $3, current_timestamp, '4a697c14-86a9-4bdf-9f5b-6f8ccdfa9bd9', 'Slack', true)`;
            values = [
                data?.userid,
                data?.tokenData?.access_token,
                data?.tokenData?.team?.id,
            ]
        }
        connection.query(query, values, (error, results) => {
          if (error) {
            res.redirect(errRedirect);
          } else {
            res.redirect(succRedirect);
          }
        });
    }
  });
};

export const getSlackToken = async (req, res) => {
    const {userid} = req.body
    const query = `SELECT ${userintegration_table.refresh_token} FROM ${userintegration_table.schemaTableName} WHERE ${userintegration_table.user_id} = $1 AND ${userintegration_table.integrationname} = 'Slack'`
    connection.query(query, [userid], (error, results, fields) => {
      if (error) throw error
       if(results.rowCount > 0 ){
        res.send({
            status: "success",
            data: results.rows[0],
            userid: userid
        })
    } else {
      res.send({
            status: "error",
            data: 'No user found'
        })
    }
    });

}

export const deleteSlackIntegration = async (req, res) => {
  const { userid } = req.body;
  const query = `DELETE FROM ${userintegration_table.schemaTableName} WHERE ${userintegration_table.user_id} = $1 AND ${userintegration_table.integrationname} = 'Slack'`
  connection.query(query, [userid], (error, results) => {
    if (error) throw error
     if(results.rowCount > 0 ){
      res.send({
          status: "success",
          data: results.rows[0],
          userid: userid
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

import axios from 'axios';
import express from "express";
import { connection } from "../connection/pg.js";
import environment from "../environments/environment.js";
import { userintegration_table } from "../environments/tableConfig.js";
const router = express.Router();

const stopAirbyteConnection = async (req, res) => {
    const {user_id, user_name, integration_name} = req.body
    var data = {
        user_id: user_id,
        user_name: user_name,
        integration_name: integration_name
      }
    try {
        const config = {
            method: 'DELETE',
            url:  'http://34.203.168.212:8001/airbyte/disconnect',
            data: data,
            headers: {
              'Content-Type': 'application/json',
              'Authorization': 'Bearer Cg-Wl1NrEbYV94HzFyU05-3X6_E'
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
const syncAirbyte = async (req, res) => {
    const {source_name, tenantid, tenantname, username, userid, emailid, slackToken} = req.body
    try {
        const query = `SELECT ${userintegration_table.refresh_token} FROM ${userintegration_table.schemaTableName} WHERE ${userintegration_table.user_id}=$1 AND ${userintegration_table.integrationname} = $2`;
        const results = await new Promise((resolve, reject) => {
            connection.query(query, [userid, source_name], (error, results) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(results);
                }
            });
        });
            console.log(results)
            if(results.rowCount > 0){
                var data;
                source_name == "Salesforce" ? data = {
                    "source": {
                      "name": "Salesforce",
                      "data": {
                        "source_type": "Salesforce",
                        "refresh_token":  results.rows[0].refresh_token,
                        "tenant_id":  tenantid,
                        "tenant_name":  tenantname,
                        "user_name":  username,
                        "user_id":   userid,
                        "email": emailid
                      }
                    },
                    "destination": {
                      "name": "Postgres",
                      "data": {}
                    },
                    "slack_notification": {
                      "bot_access_token": slackToken || ""
                    },
                    "workspace": {
                      "id": " "
                    },
                    "connection": {
                      "id": ""
                    } 
                  } : source_name == "Hubspot" ? data = {
                    "source": {
                      "name": "Hubspot",
                      "data": {
                        "source_type": "Hubspot",
                        "refresh_token":  results.rows[0].refresh_token,
                        "user_name": username,
                        "user_id":   userid,
                        "email": emailid
                      }
                    },
                    "destination": {
                      "name": "Postgres",
                      "data": {}
                    }
                  } : source_name == "Salesloft" ? data = {
                    "source": {
                      "name": "Salesloft",
                      "data": {
                        "source_type": "Salesloft",
                        "refresh_token":    results.rows[0].refresh_token,
                        "user_name":  username,
                        "user_id":   userid,
                        "email": emailid
                      }
                    },
                    "destination": {
                      "name": "Postgres",
                      "data": {}
                    }
                  }  : source_name == "Outreach" ? data = {
                    "source": {
                      "name": "Outreach",
                      "data": {
                        "source_type": "Outreach",
                        "refresh_token":    results.rows[0].refresh_token,
                        "user_name":  username,
                        "user_id":   userid,
                        "email": emailid
                      }
                    },
                    "destination": {
                      "name": "Postgres",
                      "data": {}
                    }
                  } : data = {}
                
                  const config = {
                    method: 'POST',
                    url: 'http://34.203.168.212:8001/airbyte/start',
                    data: data,
                    headers: {
                      'Content-Type': 'application/json',
                      'Authorization': 'Bearer Cg-Wl1NrEbYV94HzFyU05-3X6_E'
                    },
                  };
                
                  try {
                    const response = await axios.request(config);
                    console.log(response, "airbyteeeeee");
                    res.send({ status: 'success', query: response.data });
                  } catch (error) {
                    console.error(error?.response?.data, error);
                    res.status(500).json({ message: 'Error fetching data' });
                  }
            } else {
                res.send({
                    status: "SyncIssue", message: 'XYZ issue',
                })
            }
        
    } catch (err) {
        // If an error occurs, roll back the transaction and return an error response
        console.error(err);
        res.status(500).send('Refresh Token not found');
    }
};
export {
    stopAirbyteConnection,
    syncAirbyte   
} 

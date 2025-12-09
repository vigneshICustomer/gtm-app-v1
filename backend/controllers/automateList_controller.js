import { automation_table } from "../environments/tableConfig.js";
import { connection } from "../connection/pg.js";

export const getAutomateListLinks = async (req, res) => {
    const {tenant_id} = req.body;
    console.log(tenant_id);
    const query = `SELECT * FROM ${automation_table.schemaTableName} WHERE ${automation_table.tenantid} = $1`
    connection.query(query, [tenant_id], (error, results) => {
      if (error) {
        res.status(500).json({ message: 'Error fetching data' });
      } else {
        res.send(results.rows);
        console.log(results);
      }
    });   
  }
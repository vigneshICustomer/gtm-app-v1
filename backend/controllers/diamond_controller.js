import { diamond_table } from "../environments/tableConfig.js";
import { connection } from "../connection/pg.js";

export const fetchCalculations = async (req, res) => {
  const query = `SELECT * FROM ${diamond_table.schemaTableName} ORDER BY ${diamond_table.log_time} DESC`

  connection.query(query, (error, results) => {
    if (error) {
      console.log(error);

      res.status(500).json({
        message: "Error fetching calculations",
        error: error?.message,
      });
    } else {
      console.log(results?.rows?.length);
      if (results?.rows?.length > 0) {
        res.send(results?.rows);
      } else {
        res
          .status(404)
          .json({ message: "No records currently in iGraph" });
      }
    }
  });
};

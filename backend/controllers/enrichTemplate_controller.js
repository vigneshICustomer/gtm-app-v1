import { enrich_template_table } from "../environments/tableConfig.js";
import { connection } from "../connection/pg.js";

export const deleteTemplate = async (req, res) => {
  const { recordID } = req.body;
  const query = `DELETE FROM ${enrich_template_table.schemaTableName} WHERE ${enrich_template_table.id} = $1`;
  connection.query(query, [recordID], (error, results) => {
    if (error) {
      res.status(500).json({ message: "Error deleting data" });
    } else {
      res.send(results.rows);
    }
  });
};

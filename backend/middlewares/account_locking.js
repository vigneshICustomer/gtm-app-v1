import { connection } from "../connection/pg.js";
import { users_table } from "../environments/tableConfig.js";

const checkRequests = async (req, res, next) => {
  try {
    const { email } = req.body;
    const query = `
        UPDATE ${users_table.schemaTableName}
        SET ${users_table.requests_made} = COALESCE(${users_table.requests_made}, 0) + 1
        WHERE ${users_table.email} = $1
        RETURNING ${users_table.requests_made}
    `;
    connection.query(query, [email], (error, results) => {
      if (error) {
        console.error(error);
        return res.status(500).json({
          error: "Error Updating Request Made",
          message: error?.message,
          stack: error?.stack?.split("\n"),
        });
      } else {
        console.log(results?.rows);
      }
    });
  } catch (error) {
    return res.status(500).json({
      error: "Error Checking Requests Made",
      message: error?.message,
      stack: error?.stack?.split("\n"),
    });
  } finally {
    next();
  }
};

export { checkRequests };

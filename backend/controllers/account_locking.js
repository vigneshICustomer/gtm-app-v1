import { connection } from "../connection/pg.js";
import { account_locking } from "../environments/tableConfig.js";

const insertIP = (req, res) => {
  try {
    const default_ip = "0.0.0.0";
    const ip =
      req.headers["x-real-ip"] ||
      req.headers["x-forwarded-for"] ||
      req.headers["cf-connecting-ip"] ||
      req.socket.remoteAddress ||
      default_ip;
    console.log(ip);
    const query = `
        WITH existing AS (
            SELECT ${account_locking.id}, ${account_locking.tries} FROM ${account_locking.schemaTableName} WHERE ${account_locking.ip} = $1 LIMIT 1
        ),
        inserted AS (
            INSERT INTO ${account_locking.schemaTableName} (${account_locking.ip})
            SELECT $1 WHERE NOT EXISTS (SELECT 1 FROM existing)
            RETURNING ${account_locking.id}, ${account_locking.tries}
        )
        SELECT * FROM inserted
        UNION ALL
        SELECT * FROM existing
        LIMIT 1;
    `;
    connection.query(query, [ip], (error, results) => {
      if (error) {
        console.error(error);
        return res.status(500).json({
          error: "Error Inserting into Acc. Locking Table",
          message: error?.message,
          stack: error?.stack?.split("\n"),
        });
      } else {
        return res.send(results?.rows);
      }
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: "Error inserting IP",
      message: error?.message,
      stack: error?.stack?.split("\n"),
    });
  }
};

const checkAndIncreaseTries = async (req, res) => {
  try {
    const { id } = req.query;
    const query = `
        UPDATE ${account_locking.schemaTableName}
        SET ${account_locking.tries} = ${account_locking.tries} + 1
        WHERE ${account_locking.id} = $1
        RETURNING ${account_locking.tries}
    `;
    connection.query(query, [id], (error, results) => {
      if (error) {
        console.error(error);
        return res.status(500).json({
          error: "Error updating tries of IP",
          message: error?.message,
          stack: error?.stack?.split("\n"),
        });
      } else {
        return res.send(results?.rows);
      }
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: "Error checking tries of IP",
      message: error?.message,
      stack: error?.stack?.split("\n"),
    });
  }
};

const dropIP = async (req, res) => {
  try {
    const default_ip = "0.0.0.0";
    const ip =
      req.headers["x-real-ip"] ||
      req.headers["x-forwarded-for"] ||
      req.headers["cf-connecting-ip"] ||
      req.socket.remoteAddress ||
      default_ip;
    const query = `
        DELETE FROM ${account_locking.schemaTableName}
        WHERE ${account_locking.ip} = $1
    `;
    connection.query(query, [ip], (error, results) => {
      if (error) {
        console.error(error);
        return res.status(500).json({
          error: "Error in dropping IP from DB",
          message: error?.message,
          stack: error?.stack?.split("\n"),
        });
      } else {
        return res.send("You can Login Now!");
      }
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: "Error in dropping IP",
      message: error?.message,
      stack: error?.stack?.split("\n"),
    });
  }
};

export { insertIP, checkAndIncreaseTries, dropIP };

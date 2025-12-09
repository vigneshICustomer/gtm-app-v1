import { connection } from "../connection/pg.js";
import { user_sessions } from "../environments/tableConfig.js";

const session_persistence = async (req, res) => {
  try {
    const default_ip = "0.0.0.0";
    const ip =
      req.headers["x-real-ip"] ||
      req.headers["x-forwarded-for"] ||
      req.headers["cf-connecting-ip"] ||
      req.socket.remoteAddress ||
      default_ip;
    console.log(ip);
    const checkQuery = `
        SELECT * FROM ${user_sessions.schemaTableName}
        WHERE ${user_sessions.ip} = $1
        AND ${user_sessions.is_valid} = true
    `;
    connection.query(checkQuery, [ip], (error, results) => {
      if (error) {
        console.error(error);
        return res.status(500).json({
          error: "Error Checking Persistence from DB",
          stack: error?.stack?.split("\n"),
          message: error?.message,
        });
      } else {
        if (results?.rows?.length === 0) {
          return res.status(201).json({
            message: "No Active User right now",
          });
        } else {
          // console.log(results?.rows)
          const currentTime = Date.now()
          const filteredResults = results?.rows?.filter(row => currentTime < row?.expires_at)
          // console.log(filteredResults)
          if (filteredResults?.length === 1) {
            return res.status(200).json({
              message: "Found one active user",
              jwt_token: filteredResults?.[0]?.jwt_token,
              session_token: filteredResults?.[0]?.session_token,
            });
          } else {
            const removeStaleSessionsQuery = `
              UPDATE ${user_sessions.schemaTableName}
              SET ${user_sessions.is_valid} = false
              WHERE ${user_sessions.ip} = $1
              AND ${user_sessions.is_valid} = true 
            `
            connection.query(removeStaleSessionsQuery, [ip], (e, _r) => {
              if (e) {
                console.error(e)
                return res.status(500).json({
                  error: "Error in removing stale sessions",
                  stack: e?.stack?.split("\n"),
                  message: e?.message
                })
              } else {
                return res.status(201).json({
                  message: "Past Sessions Terminated",
                });
              }
            })
          }
        }
      }
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: "Error Checking Session Persistence",
      stack: error?.stack?.split("\n"),
      message: error?.message,
    });
  }
};

export { session_persistence };

import jwt from "jsonwebtoken";
import environment from "../environments/environment.js";
import ApiError from "../utils/ApiError.js";
import httpStatus from "http-status";
import catchAsync from "../utils/catchAsync.js";
import { connection } from "../connection/pg.js";
import { user_auth_table, users_table, user_sessions } from "../environments/tableConfig.js";
import { generateApiKey } from "../controllers/users_controller.js";

export const checkAuthToken = catchAsync(async (req, res, next) => {
  // Extract tokens from headers
  const authHeader = req.headers["authorization"];
  const sessionToken = req.headers["session-token"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token || !sessionToken) {
    throw new ApiError(httpStatus.UNAUTHORIZED, "Missing required tokens");
  }

  try {
    // Verify JWT token
    const decoded = jwt.verify(token, environment.jwtSecretKey);

    // Get user record
    const userRecord = (
      await connection.query(
        `SELECT * FROM ${users_table.schemaTableName} WHERE ${users_table.id}=$1`,
        [decoded.id]
      )
    ).rows[0];

    if (!userRecord) {
      throw new ApiError(httpStatus.FORBIDDEN, "Invalid user");
    }

    // Validate session
    const sessionQuery = `
      SELECT * FROM ${user_sessions.schemaTableName}
      WHERE ${user_sessions.user_id} = $1 
      AND ${user_sessions.session_token} = $2
      AND ${user_sessions.is_valid} = true
      AND ${user_sessions.expires_at} > CURRENT_TIMESTAMP
    `;

    const sessionResult = await connection.query(sessionQuery, [userRecord.id, sessionToken]);

    if (sessionResult.rows.length === 0) {
      throw new ApiError(httpStatus.UNAUTHORIZED, "Invalid or expired session");
    }

    // Attach user information to request
    req.user = userRecord;
    next();
  } catch (error) {
    if (error instanceof ApiError) {
      return next(error);
    }
    return next(new ApiError(httpStatus.FORBIDDEN, "Authentication failed"));
  }
});

export const getAPIkey = catchAsync(async (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    throw new ApiError(httpStatus.UNAUTHORIZED, "Missing Token");
  }

  jwt.verify(token, environment.jwtSecretKey, async (err, user) => {
    if (err) {
      return next(new ApiError(httpStatus.FORBIDDEN, "Invalid token"));
    }

    try {
      const result = await connection.query(
        `SELECT ${user_auth_table.oauth_token} FROM ${user_auth_table.schemaTableName} WHERE ${user_auth_table.user_id}=$1`,
        [user.id]
      );

      let apiKey = result.rows[0]?.oauth_token;
      console.log(apiKey, '--------')
      if (!apiKey) {
        apiKey = generateApiKey(32);

        await connection.query(
          `INSERT INTO ${user_auth_table.schemaTableName} (${user_auth_table.user_id}, ${user_auth_table.oauth_token},  ${user_auth_table.allotedcredits}, ${user_auth_table.remaining_credits}) VALUES ($1, $2, $3, $4)`,
          [user.id, apiKey, 10000, 10000]
        );
      }
      req.apiKey = apiKey;
      console.log("doneeee")
    } catch (dbErr) {
      console.log(dbErr, "+++++++++++++++++++++")
      return next(new ApiError(httpStatus.INTERNAL_SERVER_ERROR, "Database error occurred"));
    }

    next();
  });
});

import httpStatus from "http-status";
import catchAsync from "../utils/catchAsync.js";
import { connection } from "../connection/pg.js";
import {
  organisation_table,
  plans_table,
  subscriptions_table,
} from "../environments/tableConfig.js";
import * as crypto from 'crypto';


export const getAuthUserDetails = catchAsync(async (req, res) => {
  const secretKey = 'JFmE0RfQJ_H2TSJ-0euiUoLPYL4nIkXb5u5B_Se_'
  // 'NIULk8M4OpowJdrQT2tsMfw2-1Ieutic9s-6KPy9';
  const userIdentifier = req.user.id.toString();

  const hash = crypto.createHmac('sha256', secretKey).update(userIdentifier).digest('hex');
  const userRecord = req.user;
  let userDetails = {
    user_id: userRecord.id,
    username: userRecord.username,
    email: userRecord.email,
    organisation_id: userRecord.organisation_id,
    role: userRecord.role,
    intercom_hash: hash
  };
  if (userRecord?.organisation_id) {
    const organisationRecord = (
      await connection.query(
        `SELECT ${organisation_table.organisation_name} FROM ${organisation_table.schemaTableName} WHERE ${organisation_table.organisation_id}=$1`,
        [userRecord.organisation_id]
      )
    ).rows[0];
    if (organisationRecord) {
      userDetails.organisation_name = organisationRecord.organisation_name;
    }
    const planRecord = (
      await connection.query(
        `SELECT p.plan_id, p.plan_name, p.is_freemium from ${subscriptions_table.schemaTableName} subs INNER JOIN ${plans_table.schemaTableName} p ON p.plan_id = subs.plan_id WHERE subs.${subscriptions_table.organisation_id}=$1`,
        [userRecord.organisation_id]
      )
    ).rows[0];

    if (planRecord) {
      userDetails.plan_name = planRecord.plan_name;
      userDetails.plan_id = planRecord.plan_id;
      userDetails.is_freemium = planRecord.is_freemium;
    }
  }

  res.status(httpStatus.OK).json({ data: userDetails });
});

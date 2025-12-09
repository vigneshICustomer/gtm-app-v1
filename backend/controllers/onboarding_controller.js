import httpStatus from "http-status";
import {
  app_request_table,
  organisation_table,
  subscriptions_table,
  users_table,
  workspace_users_table,
  workspaces_table,
} from "../environments/tableConfig.js";
import ApiError from "../utils/ApiError.js";
import catchAsync from "../utils/catchAsync.js";
import { connection } from "../connection/pg.js";
import { USER_QUERY } from "../constants/users.js";
import { PLAN_QUERY } from "../constants/plans.js";
import { ORGANISATON_QUERY } from "../constants/organisation.js";
import { createDefaultRoleByPlan } from "../utils/workspace.js";
import { transporter } from "./controller.js";
import fs from 'fs/promises'; // Using the promise-based version of fs
import Handlebars from 'handlebars';
import { emailImgLink } from "../environments/environment.js";

export const createAppRequest = catchAsync(async (req, res) => {
  if (req.user?.organisation_id) {
    throw new ApiError(
      httpStatus.BAD_REQUEST,
      "User is already part of the organisation"
    );
  }

  const appRequestRecord = (
    await connection.query(
      `SELECT * FROM ${app_request_table.schemaTableName} where ${app_request_table.user_id}=$1 ORDER BY ${app_request_table.created_at} desc`,
      [req.user.id]
    )
  ).rows[0];

  if (appRequestRecord && appRequestRecord.request_status === "pending") {
    throw new ApiError(
      httpStatus.BAD_REQUEST,
      "Request is already registered with us for this user"
    );
  }

  if (appRequestRecord && appRequestRecord.request_status === "accepted") {
    throw new ApiError(
      httpStatus.BAD_REQUEST,
      "Request access is already granted for this user"
    );
  }

  await connection.query(
    `INSERT INTO ${app_request_table.schemaTableName} (${app_request_table.user_id}, ${app_request_table.request_status}) VALUES($1, $2)`,
    [req.user.id, "pending"]
  );
  sendOnboardingEmail("adminMail", ['rohan@icustomer.ai', "jiten@icustomer.ai"])
  return res
    .status(httpStatus.CREATED)
    .json({ message: "Request has been registered successfully" });
});

export const getPendingAppRequest = catchAsync(async (req, res) => {
  if (req.user?.organisation_id) {
    throw new ApiError(
      httpStatus.BAD_REQUEST,
      "User is already part of the organisation"
    );
  }

  const appRequestRecord = (
    await connection.query(
      `SELECT * FROM ${app_request_table.schemaTableName} where ${app_request_table.user_id}=$1 ORDER BY ${app_request_table.created_at} desc`,
      [req.user.id]
    )
  ).rows[0];

  return res.status(httpStatus.OK).json({ data: appRequestRecord });
});

export const getStepStatus = catchAsync(async (req, res) => {

  const appRequestRecord = (
    await connection.query(
      `SELECT * FROM ${organisation_table.schemaTableName} where ${organisation_table.organisation_id}=$1`,
      [req.user.organisation_id]
    )
  ).rows[0];

  return res.status(httpStatus.OK).json({ data: appRequestRecord });
});

export const patchStepStatus = catchAsync(async (req, res) => {
  const { step } = req.body;
  const appRequestRecord = (
    await connection.query(
      `UPDATE ${organisation_table.schemaTableName} 
       SET ${organisation_table.step} = $2 
       WHERE ${organisation_table.organisation_id} = $1 
       RETURNING *`,
      [req.user.organisation_id, step]
    )
  ).rows[0];

  return res.status(httpStatus.OK).json({ data: appRequestRecord });
});


export const approveAppRequest = catchAsync(async (req, res) => {
  const { user_id, plan_id, organisation_name, plan_type } = req.body;
  console.log(req.body);

  try {
    // Start a transaction
    await connection.query("BEGIN");

    // const appRequestRecord = (
    //   await connection.query(
    //     `SELECT * FROM ${app_request_table.schemaTableName} WHERE ${app_request_table.request_id}=$1`,
    //     [request_id]
    //   )
    // ).rows[0];

    // if (!appRequestRecord) {
    //   throw new ApiError(httpStatus.BAD_REQUEST, "Invalid request_id");
    // }

    // if (appRequestRecord.request_status === "accepted") {
    //   throw new ApiError(httpStatus.BAD_REQUEST, "Request is already approved");
    // }
    // const userRecord = (
    //   await connection.query(USER_QUERY.getFullUserRecordById, [
    //     appRequestRecord.user_id,
    //   ])
    // ).rows[0];

    // if (userRecord?.organisation_id) {
    //   throw new ApiError(
    //     httpStatus.BAD_REQUEST,
    //     "User is already associated to another organisation"
    //   );
    // }

    const planResults = await connection.query(PLAN_QUERY.getPlanRecordById, [
      plan_id,
    ]);

    if (planResults.rowCount !== 1) {
      throw new ApiError(httpStatus.BAD_REQUEST, "Selected plan is not valid");
    }

    const planRecord = planResults.rows[0];

    const organisationResult = await connection.query(
      ORGANISATON_QUERY.create,
      [organisation_name, plan_id]
    );

    const organisationRecord = organisationResult.rows[0];

    await connection.query(
      `INSERT INTO ${subscriptions_table.schemaTableName} (${subscriptions_table.plan_id}, ${subscriptions_table.organisation_id}, ${subscriptions_table.subscription_status}, ${subscriptions_table.total_credits}) VALUES ($1, $2, $3, $4)`,
      [
        plan_id,
        organisationRecord.organisation_id,
        "active",
        planRecord.credits,
      ]
    );

    await connection.query(
      `UPDATE ${users_table.schemaTableName} SET ${users_table.organisation_id}=$1 where ${users_table.id} = $2`,
      [organisationRecord.organisation_id, user_id]
    );

    // const workspaceResult = await connection.query(
    //   `INSERT INTO ${workspaces_table.schemaTableName} (${workspaces_table.workspace_name}, ${workspaces_table.organisation_id}, ${workspaces_table.created_by}) VALUES ($1, $2, $3) RETURNING *`,
    //   ["Default", organisationRecord.organisation_id, appRequestRecord.user_id]
    // );

    // const workspaceRecord = workspaceResult.rows[0];

    // const defaultAdminRole = await createDefaultRoleByPlan(
    //   connection,
    //   plan_id,
    //   workspaceRecord.workspace_id
    // );

    // await connection.query(
    //   `INSERT INTO ${workspace_users_table.schemaTableName} (${workspace_users_table.user_id}, ${workspace_users_table.workspace_id}, ${workspace_users_table.role_id}, ${workspace_users_table.is_admin}) VALUES ($1, $2, $3, $4)`,
    //   [
    //     appRequestRecord.user_id,
    //     workspaceRecord.workspace_id,
    //     defaultAdminRole.role_id,
    //     true,
    //   ]
    // );

    // await connection.query(
    //   `UPDATE ${app_request_table.schemaTableName} SET ${app_request_table.request_status}=$1 WHERE ${app_request_table.request_id}=$2`,
    //   ["accepted", appRequestRecord.request_id]
    // );

    const finalResponse = {
      organisation_id: organisationRecord.organisation_id,
      organisation_name: organisationRecord.organisation_name,
      created_by: user_id,
      // workspaces: [
      //   {
      //     workspace_id: workspaceRecord.workspace_id,
      //     workspace_name: workspaceRecord.workspace_name,
      //   },
      // ],
    };
    // Commit the transaction
    await connection.query("COMMIT");
    const query = `SELECT ${users_table.email} FROM ${users_table.schemaTableName} WHERE ${users_table.id} =$1`
    connection.query(query, [user_id], function (error, results, fields) {
      console.log(results);
      if (error) throw error;
      if (results) {
        // sendOnboardingEmail("userMail", results.rows[0].email)
      }
    })
    // res.status(httpStatus.CREATED).json({ data: finalResponse });
  } catch (error) {
    // Rollback the transaction in case of error
    await connection.query("ROLLBACK");
    console.error(error);
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(
      httpStatus.INTERNAL_SERVER_ERROR,
      "Unable to approve onboarding request at the moment"
    );
  }
});

export const autoApproval = async (user_id, plan_id, organisation_name) => {

  console.log(user_id, "user")
  console.log(plan_id, "user")
  console.log(organisation_name, "user")
  try {
    // Start a transaction
    await connection.query("BEGIN");
    const userRecord = (
      await connection.query(USER_QUERY.getFullUserRecordById, [
        user_id,
      ])
    ).rows[0];
    if (userRecord?.organisation_id) {
      console.log(userRecord?.organisation_id, "Already a part of organisation");
      // const workspaceResult = await connection.query(
      //   `SELECT * FROM ${workspaces_table.schemaTableName} WHERE ${workspaces_table.organisation_id} = $1`,
      //   [userRecord.organisation_id]
      // );

      // const workspaceRecord = workspaceResult.rows[0];
      // const defaultAdminRole = await createDefaultRoleByPlan(
      //   connection,
      //   plan_id,
      //   workspaceRecord.workspace_id
      // );
      // await connection.query(
      //   `INSERT INTO ${workspace_users_table.schemaTableName} (${workspace_users_table.user_id}, ${workspace_users_table.workspace_id}, ${workspace_users_table.role_id}, ${workspace_users_table.is_admin}) VALUES ($1, $2, $3, $4)`,
      //   [
      //     user_id,
      //     workspaceRecord.workspace_id,
      //     defaultAdminRole.role_id,
      //     false,
      //   ]
      // );
    }
    else {
      console.log("HEREEEEE")
      const organisationResult = await connection.query(
        ORGANISATON_QUERY.create,
        [organisation_name, plan_id]
      );

      const organisationRecord = organisationResult.rows[0];
      console.log("organisationRecord", organisationRecord)
      const planResults = await connection.query(PLAN_QUERY.getPlanRecordById, [
        plan_id,
      ]);


      const planRecord = planResults.rows[0];
      await connection.query(
        `INSERT INTO ${subscriptions_table.schemaTableName} (${subscriptions_table.plan_id}, ${subscriptions_table.organisation_id}, ${subscriptions_table.subscription_status}, ${subscriptions_table.total_credits}) VALUES ($1, $2, $3, $4)`,
        [
          plan_id,
          organisationRecord.organisation_id,
          "active",
          planRecord.credits,
        ]
      );

      await connection.query(
        `UPDATE ${users_table.schemaTableName} SET ${users_table.organisation_id}=$1, ${users_table.is_super_admin}=$2 where ${users_table.id} = $3`,
        [organisationRecord.organisation_id, true, user_id]
      );
      console.log("updateusersTable")
      // const workspaceResult = await connection.query(
      //   `INSERT INTO ${workspaces_table.schemaTableName} (${workspaces_table.workspace_name}, ${workspaces_table.organisation_id}, ${workspaces_table.created_by}) VALUES ($1, $2, $3) RETURNING *`,
      //   ["Default", organisationRecord.organisation_id, user_id]
      // );

      // const workspaceRecord = workspaceResult.rows[0];

      // const defaultAdminRole = await createDefaultRoleByPlan(
      //   connection,
      //   plan_id,
      //   workspaceRecord.workspace_id
      // );

      // await connection.query(
      //   `INSERT INTO ${workspace_users_table.schemaTableName} (${workspace_users_table.user_id}, ${workspace_users_table.workspace_id}, ${workspace_users_table.role_id}, ${workspace_users_table.is_admin}) VALUES ($1, $2, $3, $4)`,
      //   [
      //     user_id,
      //     workspaceRecord.workspace_id,
      //     defaultAdminRole.role_id,
      //     true,
      //   ]
      // );


    }
    // Commit the transaction
    await connection.query("COMMIT");
    // res.status(httpStatus.CREATED).json({ data: finalResponse });
  } catch (error) {
    // Rollback the transaction in case of error
    await connection.query("ROLLBACK");
    console.error(error);
    if (error instanceof ApiError) {
      throw error;
    }
    // throw new ApiError(
    //   httpStatus.INTERNAL_SERVER_ERROR,
    //   "Unable to approve onboarding request at the moment"
    // );
  }
};

export const listAllAppRequest = catchAsync(async (req, res) => {
  if (req.user?.organisation_id) {
    throw new ApiError(
      httpStatus.BAD_REQUEST,
      "User is already part of the organisation"
    );
  }

  const appRequestRecords = (
    await connection.query(
      `SELECT ar.*, u.email
       FROM ${app_request_table.schemaTableName} ar
       JOIN ${users_table.schemaTableName} u 
       ON ar.${app_request_table.user_id} = u.${users_table.id}
       WHERE ar.${app_request_table.request_status}=$1
       ORDER BY ar.${app_request_table.created_at} desc`,
      ["pending"]
    )
  ).rows;

  return res.status(httpStatus.OK).json({ data: appRequestRecords });
});

function sendEmail(mailData) {
  return new Promise(function (myResolve, myReject) {
    console.log('email sending promise')
    transporter.sendMail(mailData, (err, info) => {
      console.log(err)
      if (err) throw myReject(err);
      if (info) {
        console.log('email sent successfully')
        myResolve(info);
      };
    })
  });
}
function capitalizeFirstLetter(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

function formatNameFromEmail(email) {
  const [namePart] = email.split('@');
  const nameParts = namePart.split('.');

  if (nameParts.length === 2) {
    return `${capitalizeFirstLetter(nameParts[0])} ${capitalizeFirstLetter(nameParts[1])}`;
  }
  return capitalizeFirstLetter(nameParts[0]);
}
export async function generateApprovedEmail(receiverEmails) {
  const userName = formatNameFromEmail(receiverEmails);
  try {
    const templateSource = await fs.readFile('emailTemplates/accessApprovedTemplate.hbs', 'utf8');
    const template = Handlebars.compile(templateSource);
    const emailContent = template({
      userName: userName,
      logoUrl: emailImgLink,
      app: "https://onboard.icustomer.ai/login"
    });

    return emailContent;
  } catch (error) {
    console.error('Error reading or compiling email template:', error);
    throw error;
  }
}
async function sendOnboardingEmail(source, receiverEmails) {
  const fromEmail = 'noreply@gtmcopilot.com';
  const toEmail = receiverEmails;
  const approvalEmailTemplate = source != 'adminMail' ? await generateApprovedEmail(receiverEmails) : null;
  var mailData = {
    from: fromEmail,
    to: toEmail,
    bcc: ["jiten@icustomer.ai", "rohan@icustomer.ai", "david@icustomer.ai"],
    subject: source == 'adminMail' ? `!IMPORTANT - Onboarding approval needed` : `Access granted for the iCustomer onboarding app!`,
    html: source == 'adminMail'
      ? `Approval needed. <a href='https://onboard.icustomer.ai/super-admin'>Click to view</a>`
      : approvalEmailTemplate
  };

  console.log('newMailData built successfully', mailData);
  console.log('sending email');
  return sendEmail(mailData);
}


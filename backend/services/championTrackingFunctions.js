import axios from "axios";
import https from "https";
import { executeQuery } from "./promiseDBCalls.js";
import { connection } from "../connection/pg.js";
import { slackApiRequest } from "../controllers/slack_controller.js";
import { slackbotuser_table } from "../environments/tableConfig.js";
import workflowLogToCloudWatchLogs from "../cloudWatchForWorkflows.js";
import { webhook_recordsTableName } from "../environments/environment.js";

const agent = new https.Agent({
  rejectUnauthorized: false,
});

let inProgressRecordID, orgID, sfRecID;

export const championTrackingFunctions = async (
  record,
  user_email,
  createNewAccount,
  tagOldLead,
  recordID,
  org_id
) => {
  try {

    const { Email } = record;
  
    if (!Email) {
      return;
    }
  
    inProgressRecordID = recordID;
    orgID = org_id;
    sfRecID = record?.Id
  
    const championTrackingData = await oGraphMasterTableSearch(Email);
  
    // console.log(championTrackingData, "championTrackingData");
  
    if (
      (championTrackingData?.person && championTrackingData?.person === null) ||
      championTrackingData?.champion_status === false || championTrackingData?.champion_status === null || championTrackingData?.current_company === null
    ) {
      // Criteria Not Met

      // Update relevant node's logs
      await connection.query(
        `UPDATE ${webhook_recordsTableName} 
        SET node_logs = jsonb_set(
          COALESCE(node_logs, '{}'::jsonb), 
          '{decisionChangeCriteria}', 
          to_jsonb($2::text)
        )
        WHERE id = $1`,
        [inProgressRecordID, 'Criteria Not Met']
      );

      await stop(Email, inProgressRecordID);
      // console.log("Journey Ended for ", Email);
      await workflowLogToCloudWatchLogs(
        'info',
        {
          info: `Journey Ended for ${Email}`
        }
      );
      return;
    } else {
      // Criteria Met

      // Update relevant node's logs
      await connection.query(
        `UPDATE ${webhook_recordsTableName} 
        SET node_logs = jsonb_set(
          COALESCE(node_logs, '{}'::jsonb), 
          '{decisionChangeCriteria}', 
          to_jsonb($2::text)
        )
        WHERE id = $1`,
        [inProgressRecordID, 'Criteria Met']
      );

      await tagSetVariable(tagOldLead);
    }
  
    if (!championTrackingData?.current_company) {
      // console.log("No Current Company recognized by Champion Tracking API");
      await workflowLogToCloudWatchLogs(
        'info',
        {
          info: `No Current Company recognized by Champion Tracking API for ${Email}`
        }
      );
      return;
    }
    await oGraphGetNewLead(championTrackingData);
    const championTrackingDataWithAccountID = await decisionNewLeadAccount(
      user_email,
      championTrackingData
    );
  
    if (championTrackingDataWithAccountID) {
      await serviceConnectorAppend3(user_email, tagOldLead, record);
  
      // Update relevant node in progress
      await connection.query(
        `UPDATE ${webhook_recordsTableName} 
          SET node_in_focus = node_in_focus || ARRAY['serviceConnectorPushLead3']
          WHERE id = $1`,
        [inProgressRecordID]
      );
  
      await new Promise(resolve => setTimeout(resolve, 10000))
  
      const sfPushStatus = await serviceConnectorPush(
        "serviceConnectorPushLead3",
        user_email,
        championTrackingDataWithAccountID
      );
  
      if (!sfPushStatus) {
        // console.log("Salesforce Push Failed..........");
        await workflowLogToCloudWatchLogs(
          'info',
          {
            info: `Salesforce Push Lead 3 Failed..........`
          }
        );
        return;
      }
  
      // console.log("Salesforce Push Succeeded!!!!");
      await workflowLogToCloudWatchLogs(
        'info',
        {
          info: `Salesforce Push Lead 3 Succeeded..........`
        }
      );
      // Update relevant node in progress
      await connection.query(
        `UPDATE ${webhook_recordsTableName} 
        SET node_logs = jsonb_set(
              COALESCE(node_logs, '{}'::jsonb), 
              '{serviceConnectorPushLead3}', 
              to_jsonb($2::text)
            )
        WHERE id = $1`,
        [inProgressRecordID, "Pushed New Lead Data in Salesforce Successfully!!"]
      );

      const slackMessage = {
        Salutation: championTrackingData["person.salutation"],
        FirstName: championTrackingData["person.firstName"],
        LastName: `${championTrackingData["person.lastName"]}`,
        Title: championTrackingData?.job_title,
        Level__c: championTrackingData?.job_level,
        Email: championTrackingData?.current_email,
        Phone: championTrackingData["person.phone"],
        "New Account Name": championTrackingData["company.name"],
      }
      await sendSlackAlert('alert3', slackMessage)
    } else {
      // Update relevant node's logs
      await connection.query(
        `UPDATE ${webhook_recordsTableName} 
        SET node_logs = jsonb_set(
          COALESCE(node_logs, '{}'::jsonb), 
          '{decisionCreateNewAccount}', 
          to_jsonb($2::text)
        )
        WHERE id = $1`,
        [inProgressRecordID, createNewAccount === true ? "Yes" : "No"]
      );
      if (createNewAccount) {
        // console.log("Create new Account");
        await workflowLogToCloudWatchLogs(
          'info',
          {
            info: `Create new Account`
          }
        );
        await oGraphGetAccountData(championTrackingData);
  
        // Update relevant node in progress
        await connection.query(
          `UPDATE ${webhook_recordsTableName} 
      SET node_in_focus = node_in_focus || ARRAY['serviceConnectorPushAccount']
      WHERE id = $1`,
          [inProgressRecordID]
        );
  
        await new Promise(resolve => setTimeout(resolve, 5000))
  
        const sfPushStatus = await serviceConnectorPush(
          "serviceConnectorPushAccount",
          user_email,
          championTrackingData,
          tagOldLead, record
        );
  
        if (!sfPushStatus) {
          // console.log("Salesforce Push Failed..........");
          await workflowLogToCloudWatchLogs(
            'info',
            {
              info: `Salesforce Push Failed..........`
            }
          );
          return;
        }
  
        // console.log("Salesforce Push Succeeded!!!!");
        await workflowLogToCloudWatchLogs(
          'info',
          {
            info: `Salesforce Push Account Succeeded..........`
          }
        );
      } else {
        // console.log("Don't Create new Account");
        await workflowLogToCloudWatchLogs(
          'info',
          {
            info: `Don't Create new Account`
          }
        );
        await serviceConnectorAppend1(user_email, tagOldLead, record);
  
        // Update relevant node in progress
        await connection.query(
          `UPDATE ${webhook_recordsTableName} 
      SET node_in_focus = node_in_focus || ARRAY['serviceConnectorPushLead1']
      WHERE id = $1`,
          [inProgressRecordID]
        );
  
        await new Promise(resolve => setTimeout(resolve, 5000))
  
        const sfPushStatus = await serviceConnectorPush(
          "serviceConnectorPushLead1",
          user_email,
          championTrackingData
        );
  
        if (!sfPushStatus) {
          // console.log("Salesforce Push Failed..........");
          await workflowLogToCloudWatchLogs(
            'info',
            {
              info: `Salesforce Push Lead 1 Failed..........`
            }
          );
          return;
        }
  
        // console.log("Salesforce Push Succeeded!!!!");
        await workflowLogToCloudWatchLogs(
          'info',
          {
            info: `Salesforce Push Lead 1 Succeeded..........`
          }
        );
        // Update relevant node in progress
        await connection.query(
          `UPDATE ${webhook_recordsTableName} 
          SET node_logs = jsonb_set(
                COALESCE(node_logs, '{}'::jsonb), 
                '{serviceConnectorPushLead1}', 
                to_jsonb($2::text)
              )
          WHERE id = $1`,
          [inProgressRecordID, "Pushed New Lead Data in Salesforce Successfully!!"]
        );

        const slackMessage = {
          Salutation: championTrackingData["person.salutation"],
          FirstName: championTrackingData["person.firstName"],
          LastName: `${championTrackingData["person.lastName"]}`,
          Title: championTrackingData?.job_title,
          Level__c: championTrackingData?.job_level,
          Email: championTrackingData?.current_email,
          Phone: championTrackingData["person.phone"],
          "New Account Name": championTrackingData["company.name"],
        }
        await sendSlackAlert('alert1', slackMessage)
      }
      // return;
    }
    // await sendSlackAlert(championTrackingData)
  } catch (error) {
    console.error(error)
    await workflowLogToCloudWatchLogs(
      'errors',
      {
        info: `Something went wrong in championTrackingFunctions`,
        error: {
          message: error?.message,
          stack: error?.stack?.split("\n")
        }
      }
    );
  }
};

export const getSlackStatus = async (orgID) => {
  const query = `SELECT * FROM ${slackbotuser_table.schemaTableName} WHERE ${slackbotuser_table.organisation_id}=$1`;

  const res = await executeQuery(query, [orgID])
  // console.log(res)
  if (res?.rowCount > 0) {
    // console.log(res?.rows[0])
    const channelID = res?.rows[0]?.channel_id
    return channelID;
  }
  return null;
};

const sendSlackAlert = async (nodeInProgress, slackMessage) => {
  // // Update relevant node in progress
  await connection.query(
    `UPDATE ${webhook_recordsTableName} 
     SET node_in_focus = node_in_focus || ARRAY[$2]
     WHERE id = $1`,
    [inProgressRecordID, nodeInProgress]
  );

  // await new Promise(resolve => setTimeout(resolve, 10000))

  // const channelId = "C07UDLVECNA"
  const channelId = await getSlackStatus(orgID)
  // console.log(channelId, "channelId----")
  await workflowLogToCloudWatchLogs(
    'info',
    {
      channelId
    }
  );
  if (!channelId) {
    return;
  }
  

  try {
    const response = await slackApiRequest('chat.postMessage', {
      channel: channelId,
      // text: "📋 *New Champion Tracked*\n\n\`\`\`First Name: David\nLast Name: Slavich\nJob Title: Co-Founder\nJob Level: C-level / CXO\nNew Account Name: iCustomer\`\`\`",
      text: `📋 *New Champion Tracked*\n\n\`\`\`${JSON.stringify(slackMessage, null, 2)}\`\`\``,
    });

    if (!response.data.ok) {
      // console.log(response);
      await workflowLogToCloudWatchLogs(
        'info',
        {
          errorInSlackSend: "Failed to send message",
          response
        }
      );
      throw new Error('Failed to send message');
    }

    // Update relevant node in progress
    await connection.query(
      `UPDATE ${webhook_recordsTableName} 
      SET node_logs = jsonb_set(
            COALESCE(node_logs, '{}'::jsonb), 
            '{${nodeInProgress}}', 
            to_jsonb($2::text)
          )
      WHERE id = $1`,
      [inProgressRecordID, "Notification sent to Slack Channel Successfully!!"]
    );

    // console.log(`Notification sent to channel ${channelId}!`);
    await workflowLogToCloudWatchLogs(
      'info',
      {
        info: `Notification sent to channel ${channelId}!`
      }
    );
  } catch (error) {
    console.error('Error:', error);
    await workflowLogToCloudWatchLogs(
      'errors',
      {
        info: `Failed to send Slack Notification`,
        error: {
          message: error?.message,
          stack: error?.stack?.split("\n")
        }
      }
    );
  }
}

const oGraphMasterTableSearch = async (email) => {
  // Update relevant node in progress
  await connection.query(
    `UPDATE ${webhook_recordsTableName} 
     SET node_in_focus = node_in_focus || ARRAY['oGraphMasterTableSearch']
     WHERE id = $1`,
    [inProgressRecordID]
  );

  try {
    const config = {
      method: "POST",
      url: "https://api.icustomer.ai/v1/contact/champion-tracking",
      data: {
        email,
      },
      headers: {
        accept: "application/json",
        "api-key": "y7RbL2xZ9uVgH3aFpK5qW8iU0sX1oJ6",
        "Content-Type": "application/json",
      },
      httpsAgent: agent,
    };
    const response = await axios.request(config);
    if (response?.data) {
      // Update relevant node's logs
      await connection.query(
        `UPDATE ${webhook_recordsTableName} 
        SET node_logs = jsonb_set(
          COALESCE(node_logs, '{}'::jsonb), 
          '{oGraphMasterTableSearch}', 
          $2
        )
        WHERE id = $1`,
        [inProgressRecordID, response?.data]
      );
      // Update relevant node in progress
      await connection.query(
        `UPDATE ${webhook_recordsTableName} 
        SET node_in_focus = node_in_focus || ARRAY['decisionChangeCriteria']
        WHERE id = $1`,
        [inProgressRecordID]
      );
      await new Promise(resolve => setTimeout(resolve, 5000))
      return response?.data;
    } else {
      console.error("Error Finding Response for current Email");
      await workflowLogToCloudWatchLogs(
        'errors',
        {
          info: `Error Finding Response for ${email}`
        }
      );
    }
  } catch (error) {
    console.error(`Error using champion tracking API: ${error}`);
    await workflowLogToCloudWatchLogs(
      'errors',
      {
        info: `Error using champion tracking API`,
        error: {
          message: error?.message,
          stack: error?.stack?.split("\n")
        }
      }
    );
  }
};

export const stop = async (Record, inProgressRecord) => {
  // console.log(`Stopping....... ${Record}`);
  await workflowLogToCloudWatchLogs(
    'info',
    {
      Record,
      info: `Stopping....... ${Record}`
    }
  );
  // Update relevant node in progress
  await connection.query(
    `UPDATE ${webhook_recordsTableName} 
     SET node_in_focus = node_in_focus || ARRAY['stop']
     WHERE id = $1`,
    [inProgressRecord]
  );
  await new Promise((resolve) => setTimeout(resolve, 5000));
};

const tagSetVariable = async (tagOldLead) => {
  // console.log("Tagging Old Lead Data.......");
  await workflowLogToCloudWatchLogs(
    'info',
    {
      tagOldLead,
      info: "Tagging Old Lead Data......."
    }
  );
  // Update relevant node in progress
  await connection.query(
    `UPDATE ${webhook_recordsTableName} 
     SET node_in_focus = node_in_focus || ARRAY['tagSetVariable'],
         node_logs = jsonb_set(
          COALESCE(node_logs, '{}'::jsonb), 
          '{tagSetVariable}', 
          $2
        )
     WHERE id = $1`,
    [inProgressRecordID, tagOldLead]
  );
  await new Promise((resolve) => setTimeout(resolve, 5000));
};

const oGraphGetNewLead = async (championTrackingData) => {
  // console.log("Getting New Lead Data From oGraph.......");
  await workflowLogToCloudWatchLogs(
    'info',
    {
      info: `Getting New Lead Data From oGraph.......`
    }
  );
  // Update relevant node in progress
  await connection.query(
    `UPDATE ${webhook_recordsTableName} 
     SET node_in_focus = node_in_focus || ARRAY['oGraphGetNewLead'],
         node_logs = jsonb_set(
          COALESCE(node_logs, '{}'::jsonb), 
          '{oGraphGetNewLead}', 
          $2
        )
     WHERE id = $1`,
    [inProgressRecordID, {
      Salutation: championTrackingData["person.salutation"],
      FirstName: championTrackingData["person.firstName"],
      LastName: `${championTrackingData["person.lastName"]}`,
      Title: championTrackingData?.job_title,
      Level__c: championTrackingData?.job_level,
      Email: championTrackingData?.current_email,
      Phone: championTrackingData["person.phone"],
      "New Company": championTrackingData?.current_company
    }]
  );
  await new Promise((resolve) => setTimeout(resolve, 5000));
};

const decisionNewLeadAccount = async (user_email, championTrackingData) => {
  // console.log("Checking if lead's new account exists or not");
  await workflowLogToCloudWatchLogs(
    'info',
    {
      user_email,
      info: `Checking if lead's new account exists or not`,
      current_company: championTrackingData?.current_company
    }
  );
  // Update relevant node in progress
  await connection.query(
    `UPDATE ${webhook_recordsTableName} 
     SET node_in_focus = node_in_focus || ARRAY['decisionNewLeadAccount']
     WHERE id = $1`,
    [inProgressRecordID]
  );

  // await new Promise(resolve => setTimeout(resolve, 10000))

  try {
    const config = {
      method: "POST",
      url: "https://puthukmcheiyc3fo5d7ajjf7be0irmok.lambda-url.us-east-1.on.aws/salesforce-query",
      params: {
        email: user_email,
        query: `select name from account where name like '%${championTrackingData?.current_company}%' limit 2`,
      },
      headers: {
        accept: "application/json",
        token: "Vr7pXhLbR6wA3yZuQ2eF",
        "Content-Type": "application/json",
      },
    };
    const response = await axios.request(config);
    if (response?.data) {
      // console.log(response?.data);
      const { totalSize, records } = response?.data;
      if (totalSize && totalSize > 0 && records && records?.length > 0) {
        // Account Exists

        // Update relevant node's logs
        await connection.query(
          `UPDATE ${webhook_recordsTableName} 
          SET node_logs = jsonb_set(
            COALESCE(node_logs, '{}'::jsonb), 
            '{decisionNewLeadAccount}', 
            to_jsonb($2::text)
          )
          WHERE id = $1`,
          [inProgressRecordID, 'Account Exists in Salesforce']
        );

        // Get Account ID
        // Generally url is of form
        // "/services/data/v60.0/sobjects/Account/001an00000BwMg9AAF"

        const url = records[0]?.attributes?.url;
        const accountName = records[0]?.Name;
        if (url) {
          const splitURL = url?.split("/");
          const accountID = splitURL[splitURL?.length - 1];
          // console.log("Account ID: ", accountID);
          await workflowLogToCloudWatchLogs(
            'info',
            {
              user_email,
              info: `Account ID: ${accountID}`,
              current_company: championTrackingData?.current_company
            }
          );
          const updatedData = {
            ...championTrackingData,
            newLeadAccountID: accountID,
            newLeadAccountName: accountName,
          };
          return updatedData;
        }
      } else {
        // Account Does Not Exist
        // console.log("Account Does Not Exist");
        await workflowLogToCloudWatchLogs(
          'info',
          {
            user_email,
            info: `Account Does Not Exist`,
            current_company: championTrackingData?.current_company
          }
        );
        // Update relevant node's logs
        await connection.query(
          `UPDATE ${webhook_recordsTableName} 
          SET node_logs = jsonb_set(
            COALESCE(node_logs, '{}'::jsonb), 
            '{decisionNewLeadAccount}', 
            to_jsonb($2::text)
          )
          WHERE id = $1`,
          [inProgressRecordID, 'Account Does Not Exist in Salesforce']
        );
        return null;
      }
    }
  } catch (error) {
    console.error(error);
    await workflowLogToCloudWatchLogs(
      'errors',
      {
        info: `Error checking for account existence in Salesforce`,
        error: {
          message: error?.message,
          stack: error?.stack?.split("\n")
        }
      }
    );
    return null;
  }
};

const serviceConnectorAppend3 = async (user_email, tagOldLead, record) => {
  // console.log("Append Old Lead Data, node in focus = 3...........");
  await workflowLogToCloudWatchLogs(
    'info',
    {
      user_email,
      tagOldLead,
      info: `Append Old Lead Data, node in focus = 3...........`
    }
  );
  // Update relevant node in progress
  await connection.query(
    `UPDATE ${webhook_recordsTableName} 
     SET node_in_focus = node_in_focus || ARRAY['serviceConnectorAppend3']
     WHERE id = $1`,
    [inProgressRecordID]
  );

  // console.log(tagOldLead, "Data to Append")

  // Object.entries(tagOldLead)?.forEach(([key, value]) => {
  //   let newRecord = { ...record }
  //   if (!newRecord[key]) {
  //     newRecord[key] = ""
  //   }
  //   if (value) {

  //   }
  //   newRecord[key] += `(${value})`
  //   record = newRecord
  // })

  // console.log(record)
  // const { attributes, ...recordWithoutAttributes } = record

  // const championTrack = {
  //   "person.salutation": recordWithoutAttributes["Salutation"],
  //   "person.firstName": recordWithoutAttributes["FirstName"],
  //   "person.lastName": recordWithoutAttributes["LastName"],
  //   job_title: recordWithoutAttributes["Title"],
  //   job_level: recordWithoutAttributes["Level__c"],
  //   email: recordWithoutAttributes["Email"],
  //   "person.phone": recordWithoutAttributes["Phone"],
  //   newLeadAccountID: recordWithoutAttributes["AccountId"]
  // }

  const championTrack = {
    id: sfRecID,
    ic_agenticworkflow: tagOldLead?.IC_AgenticWorkflow__c,
    ic_tracked: tagOldLead?.IC_Tracked__c,
    ic_custom1: tagOldLead?.IC_Custom1__c,
    ic_custom2: tagOldLead?.IC_Custom2__c,
    ic_custom3: tagOldLead?.IC_Custom3__c
  }

  const sfPushStatus = await serviceConnectorPush(
    "serviceConnectorAppend3",
    user_email,
    championTrack
  );

  if (!sfPushStatus) {
    // console.log("Salesforce Push Failed..........");
    await workflowLogToCloudWatchLogs(
      'info',
      {
        user_email,
        tagOldLead,
        info: `Salesforce Append Failed`
      }
    );
    // Update relevant node in progress
    await connection.query(
      `UPDATE ${webhook_recordsTableName} 
      SET node_logs = jsonb_set(
            COALESCE(node_logs, '{}'::jsonb), 
            '{serviceConnectorAppend3}', 
            $2
          )
      WHERE id = $1`,
      [inProgressRecordID, {
        "Append Status": false,
        ...tagOldLead
      }]
    );
    return null;
  }

  // console.log("Salesforce Push Succeeded!!!!");
  await workflowLogToCloudWatchLogs(
    'info',
    {
      user_email,
      tagOldLead,
      info: `Salesforce Append Succeeded!!!!`
    }
  );
  // Update relevant node in progress
  await connection.query(
    `UPDATE ${webhook_recordsTableName} 
     SET node_logs = jsonb_set(
          COALESCE(node_logs, '{}'::jsonb), 
          '{serviceConnectorAppend3}', 
          $2
        )
     WHERE id = $1`,
    [inProgressRecordID, {
      "Append Status": true,
      ...tagOldLead
    }]
    // Salutation: recordWithoutAttributes["Salutation"],
    // FirstName: recordWithoutAttributes["FirstName"],
    // LastName: recordWithoutAttributes["LastName"],
    // Title: recordWithoutAttributes["Title"],
    // Level__c: recordWithoutAttributes["Level__c"],
    // Email: recordWithoutAttributes["Email"],
    // Phone: recordWithoutAttributes["Phone"],
  );

  await new Promise((resolve) => setTimeout(resolve, 5000));
};

const serviceConnectorPush = async (
  nodeInFocus,
  user_email,
  championTrackingData,
  tagOldLead, record
) => {
  // "nodeInFocus" can be either
  //   -> "serviceConnectorPushLead3" OR
  //   -> "serviceConnectorPushLead2" OR
  //   -> "serviceConnectorPushLead1" OR
  //   -> "serviceConnectorAppend3"   OR
  //   -> "serviceConnectorPushAccount"
  // console.log(`Push Data, node in focus = ${nodeInFocus}...........`);
  await workflowLogToCloudWatchLogs(
    'info',
    {
      info: `Push Data, node in focus = ${nodeInFocus}...........`
    }
  );

  const object = nodeInFocus?.includes("serviceConnectorPushLead")
    ? "lead"
    : nodeInFocus?.includes("serviceConnectorAppend")
    ? "contact"
    : "account" // "account" OR "contact" OR "lead"

  // console.log(object, "objectttttttttt")
  await workflowLogToCloudWatchLogs(
    'info',
    {
      info: `object: ${object}`
    }
  );

  // 4 Steps in SfPush:
  //    createTempTable
  //    insertIntoTempTable
  //    sfPush
  //    dropCreatedTable

  const tableName = await createTempTable(
    user_email?.replace(/[@.]/g, "_"),
    object,
    nodeInFocus?.includes("serviceConnectorAppend") ? true : false
  );
  // console.log(tableName, "tableName inside serviceConnectorPush");
  await workflowLogToCloudWatchLogs(
    'info',
    {
      info: `${tableName}, tableName inside serviceConnectorPush`
    }
  );

  if (!tableName) {
    // console.log("New Table Cannot Be Created.........");
    await workflowLogToCloudWatchLogs(
      'info',
      {
        info: `New Table Cannot Be Created.........`
      }
    );
    return null;
  }

  // console.log(`${tableName} created successfully!!`);
  await workflowLogToCloudWatchLogs(
    'info',
    {
      info: `${tableName} created successfully!!`
    }
  );

  let payload;
  // If Updated Email Required in future
  // console.log(`${championTrackingData["person.firstName"]?.toLowerCase()}@${championTrackingData["company.websiteUrl"]?.replace(/https:\/\/|www\.|\//g, '')}`),
  if (nodeInFocus?.includes("serviceConnectorAppend")) {
    payload = {
      tableName,
      object,
      ...championTrackingData
    }
  } else {
    if (object === "lead") {
      payload = {
        tableName,
        object,
        salutation: championTrackingData["person.salutation"],
        first_name: championTrackingData["person.firstName"],
        last_name: championTrackingData["person.lastName"],
        job_title: championTrackingData?.job_title,
        email: championTrackingData?.current_email,
        phone: championTrackingData["person.phone"],
        account_name: (nodeInFocus !== "serviceConnectorPushLead1") ? championTrackingData["company.name"] : 'Unknown Account',
        account_industry: (nodeInFocus !== "serviceConnectorPushLead1") ? championTrackingData["company.industry"] : '',
      };
    } else {
      payload = {
        tableName,
        object,
        account_url: championTrackingData["company.websiteUrl"],
        account_phone: championTrackingData["company.phone"],
        account_name: championTrackingData["company.name"],
        account_industry: championTrackingData["company.industry"],
        account_addressstreet:
          championTrackingData["company.headquarter.street1"],
        account_addressstate: null,
        account_addresszip:
          championTrackingData["company.headquarter.postalCode"],
        account_country: championTrackingData["company.headquarter.country"],
        account_addresscity: championTrackingData["company.headquarter.city"],
      };
    }
  }

  const response = await insertIntoTempTable(payload, nodeInFocus?.includes("serviceConnectorAppend") ? true : false);
  // console.log(response);

  if (!response) {
    // console.log("Error Inserting into Temp Table");
    await workflowLogToCloudWatchLogs(
      'info',
      {
        info: `Error Inserting into Temp Table`
      }
    );
    return null;
  }

  // console.log(`Table: ${tableName} Created & Values Inserted`);
  await workflowLogToCloudWatchLogs(
    'info',
    {
      info: `Table: ${tableName} Created & Values Inserted`
    }
  );

  const actualTableName = tableName?.replace("webhook_response.", "");
  // console.log(actualTableName, "actualTableName");
  await workflowLogToCloudWatchLogs(
    'info',
    {
      info: `${actualTableName}, actualTableName`
    }
  );

  const responsePush = await sfPush(user_email, object, actualTableName, nodeInFocus?.includes("serviceConnectorAppend") ? true : false);
  if (!responsePush) {
    await workflowLogToCloudWatchLogs(
      'info',
      {
        info: `SF Push has Failed!!!`
      }
    );
    return null;
  }
  // console.log(responsePush, "responsePush");
  await workflowLogToCloudWatchLogs(
    'info',
    {
      responsePush
    }
  );

  let updatedData;

  if (responsePush && responsePush?.length > 0 && responsePush[0]?.length > 0) {
    const mainObj = responsePush[0][0];
    if (mainObj?.success) {
      // console.log("Pushed Data Successfully (Actually.....)");
      await workflowLogToCloudWatchLogs(
        'info',
        {
          info: "Pushed Data Successfully (Actually.....)"
        }
      );
      if (nodeInFocus === "serviceConnectorPushAccount") {
        // Update relevant node's logs
        await connection.query(
          `UPDATE ${webhook_recordsTableName} 
          SET node_logs = jsonb_set(
            COALESCE(node_logs, '{}'::jsonb), 
            '{serviceConnectorPushAccount}', 
            to_jsonb($2::text)
          )
          WHERE id = $1`,
          [inProgressRecordID, "Pushed Account Data in Salesforce Successfully!!"]
        );
        const accountID = mainObj?.id;
        updatedData = {
          ...championTrackingData,
          newLeadAccountID: accountID,
          newLeadAccountName: championTrackingData["company.name"],
        };
      }
    } else {
      const errMessage =
        mainObj?.errors?.length > 0 ? mainObj?.errors[0]?.statusCode : null;
      console.error(`Error while pushing to Salesforce: ${errMessage}`);
      // Update relevant node in progress
      await connection.query(
        `UPDATE ${webhook_recordsTableName} 
        SET node_logs = jsonb_set(
              COALESCE(node_logs, '{}'::jsonb), 
              '{${nodeInFocus}}', 
              to_jsonb($2::text)
            )
        WHERE id = $1`,
        [inProgressRecordID, `Error while pushing to Salesforce: ${errMessage}`]
      );
      await workflowLogToCloudWatchLogs(
        'info',
        {
          info: `Error while pushing to Salesforce: ${errMessage}`
        }
      );
      return null;
    }
  }

  const dropTableResponse = await dropCreatedTable(tableName);
  if (!dropTableResponse) {
    // console.log("Table Cannot be Dropped!!!");
    await workflowLogToCloudWatchLogs(
      'info',
      {
        info: `Table Cannot be Dropped!!!`
      }
    );
    return null;
  }
  // console.log(`${dropTableResponse} dropped successfully!!`);
  await workflowLogToCloudWatchLogs(
    'info',
    {
      info: `${dropTableResponse} dropped successfully!!`
    }
  );

  if (nodeInFocus === "serviceConnectorPushAccount") {
    const res = await serviceConnectorAppend2(user_email, updatedData, tagOldLead, record);
    if (!res) {
      await workflowLogToCloudWatchLogs(
        'info',
        {
          info: `Service Connector Push into account -> push new lead flow failed!!`
        }
      );
      return null;
    }
  }

  return true;
};

const createTempTable = async (email, object, append) => {
  // Get the current timestamp
  const currentDate = new Date();

  // Format the date and time
  const year = currentDate.getFullYear();
  const month = String(currentDate.getMonth() + 1).padStart(2, "0"); // Months are zero-indexed
  const day = String(currentDate.getDate()).padStart(2, "0");
  const hours = String(currentDate.getHours()).padStart(2, "0");
  const minutes = String(currentDate.getMinutes()).padStart(2, "0");
  const seconds = String(currentDate.getSeconds()).padStart(2, "0");

  // Construct the formatted timestamp
  const formattedTimestamp = `${year}${month}${day}${hours}${minutes}${seconds}`; // Example: YYYYMMDDHHMMSS

  let query;
  const tableName = `webhook_response.${email}_${object}_${formattedTimestamp}`;
  if (append) {
    query = `
      CREATE TABLE ${tableName} (
        id TEXT,
        ic_lasttrackeddate TEXT DEFAULT TO_CHAR(CURRENT_TIMESTAMP, 'MM/DD/YYYY, HH12:MI AM'),
        ic_agenticworkflow TEXT,
        ic_tracked BOOLEAN,
        ic_custom1 TEXT,
        ic_custom2 TEXT,
        ic_custom3 TEXT
      )
    `;
  } else {
    if (object === "account") {
      query = `
                  CREATE TABLE ${tableName} (
                    account_url TEXT,
                    account_phone TEXT,
                    account_name TEXT,
                    account_industry TEXT,
                    account_addressstreet TEXT,
                    account_addressstate TEXT,
                    account_addresszip TEXT,
                    account_country TEXT,
                    account_addresscity TEXT
                  )
                `;
    } else {
      query = `
                  CREATE TABLE ${tableName} (
                    salutation TEXT,
                    first_name TEXT,
                    last_name TEXT,
                    job_title TEXT,
                    email TEXT,
                    phone TEXT,
                    account_name TEXT,
                    account_industry TEXT
                  )
                `;
    }
  }
  try {
    await executeQuery(query, []);
    return tableName;
  } catch (error) {
    console.error("Create Query failed:", error);
    await workflowLogToCloudWatchLogs(
      'errors',
      {
        info: `Create Query failed`,
        error: {
          message: error?.message,
          stack: error?.stack?.split("\n")
        }
      }
    );
    return null;
  }
};

const insertIntoTempTable = async (payload, append) => {
  const {
    tableName,
    object,

    id,
    ic_agenticworkflow,
    ic_tracked,
    ic_custom1,
    ic_custom2,
    ic_custom3,

    salutation,
    first_name,
    last_name,
    job_title,
    job_level,
    email,
    phone,
    account_id,

    account_url,
    account_phone,
    account_name,
    account_industry,
    account_addressstreet,
    account_addressstate,
    account_addresszip,
    account_country,
    account_addresscity,
  } = payload;

  // console.log(
  //   id,
  //   ic_agenticworkflow,
  //   ic_tracked,
  //   ic_custom1,
  //   ic_custom2,
  //   ic_custom3
  // )

  // console.log("-----------");

  // console.log(
  //   salutation,
  //   first_name,
  //   last_name,
  //   job_title,
  //   job_level,
  //   email,
  //   phone,
  //   account_id
  // );

  // console.log("-----------");

  // console.log(
  //   account_url,
  //   account_phone,
  //   account_name,
  //   account_industry,
  //   account_addressstreet,
  //   account_addressstate,
  //   account_addresszip,
  //   account_country,
  //   account_addresscity
  // );

  await workflowLogToCloudWatchLogs(
    'info',
    {
      tableName,
      object,
      append: {
        id,
        ic_agenticworkflow,
        ic_tracked,
        ic_custom1,
        ic_custom2,
        ic_custom3
      },
      leadPush: {
        salutation,
        first_name,
        last_name,
        job_title,
        job_level,
        email,
        phone,
        account_id
      },
      accountPush: {
        account_url,
        account_phone,
        account_name,
        account_industry,
        account_addressstreet,
        account_addressstate,
        account_addresszip,
        account_country,
        account_addresscity
      }
    }
  );

  let columnNames, columnValues;
  if (append) {
    columnNames =
      "id, ic_agenticworkflow, ic_tracked, ic_custom1, ic_custom2, ic_custom3"
    columnValues = [
      id,
      ic_agenticworkflow,
      ic_tracked,
      ic_custom1,
      ic_custom2,
      ic_custom3
    ];
  } else {
    if (object === "lead") {
      columnNames =
        "salutation, first_name, last_name, job_title, email, phone, account_name, account_industry";
      columnValues = [
        salutation,
        first_name,
        last_name,
        job_title,
        email,
        phone,
        account_name,
        account_industry
      ];
    } else {
      columnNames =
        "account_url, account_phone, account_name, account_industry, account_addressstreet, account_addressstate, account_addresszip, account_country, account_addresscity";
      columnValues = [
        account_url,
        account_phone,
        account_name,
        account_industry,
        account_addressstreet,
        account_addressstate,
        account_addresszip,
        account_country,
        account_addresscity,
      ];
    }
  }

  const query = `
      INSERT INTO ${tableName}
      (${columnNames})
      VALUES
      (${columnValues?.map((_, idx) => `$${idx + 1}`)?.join(", ")})
    `;

  try {
    await executeQuery(query, columnValues);
    return tableName;
  } catch (error) {
    console.error("Insert Query failed:", error);
    await workflowLogToCloudWatchLogs(
      'errors',
      {
        info: `Insert Query failed`,
        error: {
          message: error?.message,
          stack: error?.stack?.split("\n")
        }
      }
    );
    return null;
  }
};

const sfPush = async (email, object, tableName, append) => {
  try {
    let fieldMap;
    if (append) {
      fieldMap = {
        id: "id",
        ic_agenticworkflow: "IC_AgenticWorkflow__c",
        ic_lasttrackeddate: "IC_LastTrackedDate__c",
        ic_tracked: "IC_Tracked__c",
        ic_custom1: "IC_Custom1__c",
        ic_custom2: "IC_Custom2__c",
        ic_custom3: "IC_Custom3__c"
      };
    } else {
      if (object === "account") {
        fieldMap = {
          account_url: "Website",
          account_phone: "Phone",
          account_name: "Name",
          account_industry: "Industry",
          account_addressstreet: "BillingStreet",
          account_addressstate: "BillingState",
          account_addresszip: "BillingPostalCode",
          account_country: "BillingCountry",
          account_addresscity: "BillingCity",
        };
      } else {
        fieldMap = {
          salutation: "Salutation",
          first_name: "FirstName",
          last_name: "LastName",
          job_title: "Title",
          email: "Email",
          phone: "Phone",
          account_name: "Company",
          account_industry: "Industry",
        };
      }
    }
    let url;
    if (append) {
      url = "https://puthukmcheiyc3fo5d7ajjf7be0irmok.lambda-url.us-east-1.on.aws/salesforce-update"
    } else {
      url = "https://puthukmcheiyc3fo5d7ajjf7be0irmok.lambda-url.us-east-1.on.aws/salesforce-push"
    }
    const config = {
      method: "POST",
      url,
      data: {
        user_email: email,
        salesforce_object: object,
        source_schema: "webhook_response",
        source_table: tableName,
        fields_map: fieldMap,
      },
      headers: {
        accept: "application/json",
        token: "Vr7pXhLbR6wA3yZuQ2eF",
        "Content-Type": "application/json",
      },
    };
    const response = await axios.request(config);
    if (response?.data) {
      // console.log(response?.data);
      return response?.data;
    }
    await workflowLogToCloudWatchLogs(
      'info',
      {
        info: `Sf Push Failed!!!`
      }
    );
    return null;
  } catch (error) {
    console.error(error);
    await workflowLogToCloudWatchLogs(
      'errors',
      {
        info: `SF Push Failed`,
        error: {
          message: error?.message,
          stack: error?.stack?.split("\n")
        }
      }
    );
    return null;
  }
};

export const dropCreatedTable = async (tableName) => {
  const query = `DROP TABLE ${tableName} CASCADE`;
  try {
    await executeQuery(query, []);
    return tableName;
  } catch (error) {
    console.error("Delete Query failed:", error);
    await workflowLogToCloudWatchLogs(
      'errors',
      {
        info: `Delete Query failed`,
        error: {
          message: error?.message,
          stack: error?.stack?.split("\n")
        }
      }
    );
    return null;
  }
};

const serviceConnectorAppend1 = async (user_email, tagOldLead, record) => {
  // console.log("Append Old Lead Data, node in focus = 1...........");
  await workflowLogToCloudWatchLogs(
    'info',
    {
      user_email,
      tagOldLead,
      info: `Append Old Lead Data, node in focus = 1...........`
    }
  );
  // Update relevant node in progress
  await connection.query(
    `UPDATE ${webhook_recordsTableName} 
    SET node_in_focus = node_in_focus || ARRAY['decisionCreateNewAccount', 'serviceConnectorAppend1']
    WHERE id = $1`,
    [inProgressRecordID]
  );

  // console.log(tagOldLead, "Data to Append")

  // Object.entries(tagOldLead)?.forEach(([key, value]) => {
  //   let newRecord = { ...record }
  //   if (!newRecord[key]) {
  //     newRecord[key] = ""
  //   }
  //   if (value) {

  //   }
  //   newRecord[key] += `(${value})`
  //   record = newRecord
  // })

  // console.log(record)
  // const { attributes, ...recordWithoutAttributes } = record

  // const championTrack = {
  //   "person.salutation": recordWithoutAttributes["Salutation"],
  //   "person.firstName": recordWithoutAttributes["FirstName"],
  //   "person.lastName": recordWithoutAttributes["LastName"],
  //   job_title: recordWithoutAttributes["Title"],
  //   job_level: recordWithoutAttributes["Level__c"],
  //   email: recordWithoutAttributes["Email"],
  //   "person.phone": recordWithoutAttributes["Phone"],
  //   newLeadAccountID: recordWithoutAttributes["AccountId"]
  // }

  const championTrack = {
    id: sfRecID,
    ic_agenticworkflow: tagOldLead?.IC_AgenticWorkflow__c,
    ic_tracked: tagOldLead?.IC_Tracked__c,
    ic_custom1: tagOldLead?.IC_Custom1__c,
    ic_custom2: tagOldLead?.IC_Custom2__c,
    ic_custom3: tagOldLead?.IC_Custom3__c
  }

  const sfPushStatus = await serviceConnectorPush(
    "serviceConnectorAppend1",
    user_email,
    championTrack
  );

  if (!sfPushStatus) {
    // console.log("Salesforce Push Failed..........");
    await workflowLogToCloudWatchLogs(
      'info',
      {
        user_email,
        tagOldLead,
        info: `Salesforce Append Failed`
      }
    );
    // Update relevant node in progress
    await connection.query(
      `UPDATE ${webhook_recordsTableName} 
      SET node_logs = jsonb_set(
            COALESCE(node_logs, '{}'::jsonb), 
            '{serviceConnectorAppend1}', 
            $2
          )
      WHERE id = $1`,
      [inProgressRecordID, {
        "Append Status": false,
        ...tagOldLead
      }]
    );
    return null;
  }

  // console.log("Salesforce Push Succeeded!!!!");
  await workflowLogToCloudWatchLogs(
    'info',
    {
      user_email,
      tagOldLead,
      info: `Salesforce Append Succeeded`
    }
  );
  // Update relevant node in progress
  await connection.query(
    `UPDATE ${webhook_recordsTableName} 
     SET node_logs = jsonb_set(
          COALESCE(node_logs, '{}'::jsonb), 
          '{serviceConnectorAppend1}', 
          $2
        )
     WHERE id = $1`,
    [inProgressRecordID, {
      "Append Status": true,
      ...tagOldLead
    }]
    // Salutation: recordWithoutAttributes["Salutation"],
    // FirstName: recordWithoutAttributes["FirstName"],
    // LastName: recordWithoutAttributes["LastName"],
    // Title: recordWithoutAttributes["Title"],
    // Level__c: recordWithoutAttributes["Level__c"],
    // Email: recordWithoutAttributes["Email"],
    // Phone: recordWithoutAttributes["Phone"],
  );

  await new Promise((resolve) => setTimeout(resolve, 5000));
};

const oGraphGetAccountData = async (championTrackingData) => {
  // console.log("Get Account data From oGraph");
  await workflowLogToCloudWatchLogs(
    'info',
    {
      info: `Get Account data From oGraph`
    }
  );
  const payload = {
    Website: championTrackingData["company.websiteUrl"],
    Phone: championTrackingData["company.phone"],
    Name: championTrackingData["company.name"],
    Industry: championTrackingData["company.industry"],
    BillingStreet: championTrackingData["company.headquarter.street1"],
    BillingState: null,
    BillingPostalCode: championTrackingData["company.headquarter.postalCode"],
    BillingCountry: championTrackingData["company.headquarter.country"],
    BillingCity: championTrackingData["company.headquarter.city"],
  }
  // Update relevant node in progress
  await connection.query(
    `UPDATE ${webhook_recordsTableName} 
    SET node_in_focus = node_in_focus || ARRAY['decisionCreateNewAccount', 'oGraphGetAccountData'],
        node_logs = jsonb_set(
          COALESCE(node_logs, '{}'::jsonb), 
          '{oGraphGetAccountData}', 
          $2
        )
    WHERE id = $1`,
    [inProgressRecordID, payload]
  );
  await new Promise((resolve) => setTimeout(resolve, 5000));
};

const serviceConnectorAppend2 = async (user_email, championTrackingData, tagOldLead, record) => {
  // console.log("Append Old Lead Data, node in focus = 2...........");
  await workflowLogToCloudWatchLogs(
    'info',
    {
      user_email,
      tagOldLead,
      info: `Append Old Lead Data, node in focus = 2...........`
    }
  );
  // Update relevant node in progress
  await connection.query(
    `UPDATE ${webhook_recordsTableName} 
    SET node_in_focus = node_in_focus || ARRAY['serviceConnectorAppend2']
    WHERE id = $1`,
    [inProgressRecordID]
  );

  // console.log(tagOldLead, "Data to Append")

  // Object.entries(tagOldLead)?.forEach(([key, value]) => {
  //   let newRecord = { ...record }
  //   if (!newRecord[key]) {
  //     newRecord[key] = ""
  //   }
  //   if (value) {

  //   }
  //   newRecord[key] += `(${value})`
  //   record = newRecord
  // })

  // console.log(record)
  // const { attributes, ...recordWithoutAttributes } = record

  // const championTrack = {
  //   "person.salutation": recordWithoutAttributes["Salutation"],
  //   "person.firstName": recordWithoutAttributes["FirstName"],
  //   "person.lastName": recordWithoutAttributes["LastName"],
  //   job_title: recordWithoutAttributes["Title"],
  //   job_level: recordWithoutAttributes["Level__c"],
  //   email: recordWithoutAttributes["Email"],
  //   "person.phone": recordWithoutAttributes["Phone"],
  //   newLeadAccountID: recordWithoutAttributes["AccountId"]
  // }

  const championTrack = {
    id: sfRecID,
    ic_agenticworkflow: tagOldLead?.IC_AgenticWorkflow__c,
    ic_tracked: tagOldLead?.IC_Tracked__c,
    ic_custom1: tagOldLead?.IC_Custom1__c,
    ic_custom2: tagOldLead?.IC_Custom2__c,
    ic_custom3: tagOldLead?.IC_Custom3__c
  }

  const sfPushOldStatus = await serviceConnectorPush(
    "serviceConnectorAppend2",
    user_email,
    championTrack
  );

  if (!sfPushOldStatus) {
    // console.log("Salesforce Push Failed..........");
    await workflowLogToCloudWatchLogs(
      'info',
      {
        user_email,
        tagOldLead,
        info: `Salesforce Append Failed`
      }
    );
    // Update relevant node in progress
    await connection.query(
      `UPDATE ${webhook_recordsTableName} 
      SET node_logs = jsonb_set(
            COALESCE(node_logs, '{}'::jsonb), 
            '{serviceConnectorAppend2}', 
            $2
          )
      WHERE id = $1`,
      [inProgressRecordID, {
        "Append Status": false,
        ...tagOldLead
      }]
    );
    return null;
  }

  // console.log("Salesforce Push Succeeded!!!!");
  await workflowLogToCloudWatchLogs(
    'info',
    {
      user_email,
      tagOldLead,
      info: `Salesforce Append Succeeded!!!!`
    }
  );
  // Update relevant node in progress
  await connection.query(
    `UPDATE ${webhook_recordsTableName} 
     SET node_logs = jsonb_set(
          COALESCE(node_logs, '{}'::jsonb), 
          '{serviceConnectorAppend2}', 
          $2
        )
     WHERE id = $1`,
    [inProgressRecordID, {
      "Append Status": true,
      ...tagOldLead
    }]
    // Salutation: recordWithoutAttributes["Salutation"],
    // FirstName: recordWithoutAttributes["FirstName"],
    // LastName: recordWithoutAttributes["LastName"],
    // Title: recordWithoutAttributes["Title"],
    // Level__c: recordWithoutAttributes["Level__c"],
    // Email: recordWithoutAttributes["Email"],
    // Phone: recordWithoutAttributes["Phone"],
  );

  await new Promise((resolve) => setTimeout(resolve, 5000));

  // Update relevant node in progress
  await connection.query(
    `UPDATE ${webhook_recordsTableName} 
    SET node_in_focus = node_in_focus || ARRAY['serviceConnectorPushLead2']
    WHERE id = $1`,
    [inProgressRecordID]
  );

  const sfPushStatus = await serviceConnectorPush(
    "serviceConnectorPushLead2",
    user_email,
    championTrackingData
  );

  if (!sfPushStatus) {
    // console.log("Salesforce Push Failed..........");
    await workflowLogToCloudWatchLogs(
      'info',
      {
        user_email,
        info: `Salesforce Push Lead 2 Failed!!!!`
      }
    );
    return null;
  }

  // console.log("Salesforce Push Succeeded!!!!");
  await workflowLogToCloudWatchLogs(
    'info',
    {
      user_email,
      info: `Salesforce Push Lead 2 Succeeded!!!!`
    }
  );
  // Update relevant node in progress
  await connection.query(
    `UPDATE ${webhook_recordsTableName} 
     SET node_logs = jsonb_set(
          COALESCE(node_logs, '{}'::jsonb), 
          '{serviceConnectorPushLead2}', 
          to_jsonb($2::text)
        )
     WHERE id = $1`,
    [inProgressRecordID, "Pushed New Lead Data in Salesforce Successfully!!"]
  );

  const slackMessage = {
    Salutation: championTrackingData["person.salutation"],
    FirstName: championTrackingData["person.firstName"],
    LastName: `${championTrackingData["person.lastName"]}`,
    Title: championTrackingData?.job_title,
    Level__c: championTrackingData?.job_level,
    Email: championTrackingData?.current_email,
    Phone: championTrackingData["person.phone"],
    "New Account Name": championTrackingData["company.name"],
  }
  await sendSlackAlert('alert2', slackMessage)
  return true;
};

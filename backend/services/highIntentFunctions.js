import axios from "axios";
import https from "https";
import workflowLogToCloudWatchLogs from "../cloudWatchForWorkflows.js";
import { connection } from "../connection/pg.js";
import { webhook_recordsTableName, workflowsTableName } from "../environments/environment.js";
import { users_table } from "../environments/tableConfig.js";
import { executeQuery } from "./promiseDBCalls.js";
import { dropCreatedTable, getSlackStatus } from "./championTrackingFunctions.js";
import { slackApiRequest } from "../controllers/slack_controller.js";

const agent = new https.Agent({
  rejectUnauthorized: false,
});

let inProgressRecordID, orgID, workflowID

export const highIntentFunctions = async (
  record,
  user_email,
  aggregrator,
  set_variable,
  recordID,
  org_id,
  workflow_id
) => {
  try {
    // console.log("Inside highIntentFunction------------>")
    // console.log("aggregrator: ", aggregrator, "set_variable: ", set_variable, "record: ", record, "user_email: ", user_email, "recordID: ", recordID, "org_id: ", org_id)

    inProgressRecordID = recordID;
    orgID = org_id;
    workflowID = workflow_id;

    await loop(record, inProgressRecordID)

    await setVariable(user_email, set_variable)

    const contacts = await contactSearch(record, user_email, set_variable)

    // console.log({contacts_length: contacts?.length})
    if (contacts?.length >= aggregrator) {
      await aggregratorFunc("Max. Leads Aggregration Limit Exceeded!!", inProgressRecordID)

      // console.log("Push to Salesforce")

      // Update relevant node in progress
      await connection.query(
        `UPDATE ${webhook_recordsTableName} 
          SET node_in_focus = node_in_focus || ARRAY['serviceConnectorPush']
          WHERE id = $1`,
        [inProgressRecordID]
      );
  
      await new Promise(resolve => setTimeout(resolve, 10000))
  
      const sfPushStatus = await serviceConnectorPush(
        "serviceConnectorPush",
        user_email,
        contacts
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
              '{serviceConnectorPush}', 
              to_jsonb($2::text)
            )
        WHERE id = $1`,
        [inProgressRecordID, "Pushed New Lead Data in Salesforce Successfully!!"]
      );

      const slackMessage = contacts?.map(contact => ({
        Name: `${contact?.first_name || "FirstName"} ${contact?.last_name || "LastName"}`,
        Title: contact?.job_title || "N/A",
        Company: contact?.company || "Company",
      }));
      await sendSlackAlert('alert', slackMessage)

      // Empty contact_list column
      await connection.query(
        `UPDATE ${workflowsTableName} 
        SET contact_list = NULL
        WHERE id = $1`,
        [
          workflowID
        ]
      );
    } else {
      await aggregratorFunc("Max. Leads Aggregration Limit Did Not Exceed!!", inProgressRecordID)
    }

  } catch (error) {
    console.error(error);
    await workflowLogToCloudWatchLogs("errors", {
      info: `Something went wrong in highIntentFunction`,
      error: {
        message: error?.message,
        stack: error?.stack?.split("\n"),
      },
    });
  }
};

export const loop = async (record, inProgressRecord) => {
  // console.log(`Looping for Record: ${record?.Name || `${record?.FirstName} ${record?.LastName}`}.......`);
  await workflowLogToCloudWatchLogs(
    'info',
    {
      recordName: record?.Name || `${record?.FirstName} ${record?.LastName}`,
      info: `Looping for Record: ${record?.Name || `${record?.FirstName} ${record?.LastName}`}.......`
    }
  );
  // Update relevant node in progress
  await connection.query(
    `UPDATE ${webhook_recordsTableName} 
    SET node_in_focus = node_in_focus || ARRAY['loop'],
      node_logs = jsonb_set(
      COALESCE(node_logs, '{}'::jsonb), 
      '{loop}', 
      $2
    )
    WHERE id = $1`,
    [inProgressRecord, {
      Name: record?.Name || `${record?.FirstName} ${record?.LastName}`,
      Record: record?.Website || record?.Email
    }]
  );
  await new Promise((resolve) => setTimeout(resolve, 5000));
}

const setVariable = async (user_email, set_variable) => {
  // console.log({
  //   user_email,
  //   set_variable,
  //   info: "Setting Variable........"
  // });
  await workflowLogToCloudWatchLogs(
    'info',
    {
      user_email,
      set_variable,
      info: "Setting Variable........"
    }
  );
  // Update relevant node in progress
  await connection.query(
    `UPDATE ${webhook_recordsTableName} 
    SET node_in_focus = node_in_focus || ARRAY['setVariable'],
      node_logs = jsonb_set(
      COALESCE(node_logs, '{}'::jsonb), 
      '{setVariable}', 
      $2
    )
    WHERE id = $1`,
    [inProgressRecordID, set_variable]
  );
  await new Promise((resolve) => setTimeout(resolve, 5000));
}

const getExclusionSchema = async (user_email) => {
  const domainRes = await connection.query(`
      SELECT ${users_table.organization_domain} FROM ${users_table.schemaTableName} WHERE ${users_table.email} = $1
    `, [user_email])

  if (domainRes?.rows?.length === 0 && !domainRes?.rows[0]?.organization_domain) return "";

  const domain = domainRes?.rows[0]?.organization_domain
  // console.log(domain)

  return `${domain?.split(".")[0]}_master`
}

const contactSearch = async (record, user_email, set_variable) => {
  try {
    // Update relevant node in progress
    await connection.query(
      `UPDATE ${webhook_recordsTableName} 
      SET node_in_focus = node_in_focus || ARRAY['oGraphContactSearch']
      WHERE id = $1`,
      [inProgressRecordID]
    );
    const job_function = [...new Set(set_variable?.blocks?.flatMap(block => block?.department))]
    const job_level = [...new Set(set_variable?.blocks?.flatMap(block => block?.level))]

    // console.log({
    //   job_function,
    //   job_level
    // })

    const exclusion_schema = await getExclusionSchema(user_email)

    // console.log({exclusion_schema})

    const payload = {
      "id": record?.Id,
      "company": record?.Name,
      "country": record?.BillingCountry,
      "website": record?.Website,
      job_function,
      job_level,
      exclusion_schema,
      "max_leads_count": set_variable?.max_leads_count
    }

    // console.log({payload})

    const config = {
      method: "POST",
      url: "https://api.icustomer.ai/v1/contact/leads-agent-backend",
      data: payload,
      headers: {
        accept: "application/json",
        "api-key": "y7RbL2xZ9uVgH3aFpK5qW8iU0sX1oJ6",
        "Content-Type": "application/json",
      },
      httpsAgent: agent
    };
    const response = await axios.request(config);
    // console.log({response: response?.data})

    await connection.query(
      `UPDATE ${webhook_recordsTableName} 
      SET node_logs = jsonb_set(
        COALESCE(node_logs, '{}'::jsonb), 
        '{oGraphContactSearch}', 
        $2
      )
      WHERE id = $1`,
      [inProgressRecordID, response?.data]
    );

    // Pushing in contact_list column
    const res = await connection.query(
      `UPDATE ${workflowsTableName} 
      SET contact_list = COALESCE(contact_list, '{}'::json[]) || $2::json[]
      WHERE id = $1 RETURNING contact_list`,
      [
        workflowID,
        response?.data?.contacts
      ]
    );

    if (!res && res?.rows?.length === 0) return [];

    const contacts = res?.rows[0]?.contact_list
    // console.log({contacts})
    return contacts
  } catch(error) {
    console.error(error);
    await workflowLogToCloudWatchLogs("errors", {
      info: `Something went wrong in contactSearch API`,
      error: {
        message: error?.message,
        stack: error?.stack?.split("\n"),
      },
    });
  }
}

const serviceConnectorPush = async (
  nodeInFocus,
  user_email,
  contact_list
) => {
  // console.log(`Push Data, node in focus = ${nodeInFocus}...........`);
  await workflowLogToCloudWatchLogs(
    'info',
    {
      info: `Push Data, node in focus = ${nodeInFocus}...........`
    }
  );

  const object = "lead"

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
    object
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

  const payload = {
    tableName,
    object,
    contact_list
  };

  const response = await insertIntoTempTable(payload);
  // console.log({response});

  if (!response) {
    console.log("Error Inserting into Temp Table");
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

  const responsePush = await sfPush(user_email, actualTableName);
  if (!responsePush) {
    await workflowLogToCloudWatchLogs(
      'info',
      {
        info: `SF Push has Failed!!!`
      }
    );
    return null;
  }
  // console.log({responsePush});
  await workflowLogToCloudWatchLogs(
    'info',
    {
      responsePush
    }
  );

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

  return true;
};

const createTempTable = async (email, object) => {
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

  const tableName = `webhook_response.${email}_${object}_${formattedTimestamp}`;
  const query = `
    CREATE TABLE ${tableName} (
      first_name TEXT,
      last_name TEXT,
      job_title TEXT,
      company TEXT,
      country TEXT,
      website TEXT
    )
  `;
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

const insertIntoTempTable = async (payload) => {
  const {
    tableName,
    object,
    contact_list
  } = payload;

  // console.log({
  //   contact_list
  // })

  await workflowLogToCloudWatchLogs(
    'info',
    {
      tableName,
      object,
      contact_list
    }
  );

  const columnNames = "first_name, last_name, job_title, company, country, website"
  // Prepare values for all rows in contact_list
  const values = contact_list?.flatMap(contact => [
    contact?.first_name || "FirstName",
    contact?.last_name || "LastName",
    contact?.job_title || null,
    contact?.company || "Company",
    contact?.country || null,
    contact?.website || null,
  ]);

  // Generate placeholders for all rows dynamically
  const placeholders = contact_list
    ?.map((_, rowIndex) => 
      `(${Array.from({ length: 6 }, (_, colIndex) => `$${rowIndex * 6 + colIndex + 1}`)?.join(", ")})`
    )
    ?.join(", ");

  const query = `
    INSERT INTO ${tableName}
    (${columnNames})
    VALUES
    ${placeholders}
  `;

  try {
    await executeQuery(query, values);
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

const sfPush = async (email, tableName) => {
  try {
    const fieldMap = {
      first_name: "FirstName",
      last_name: "LastName",
      job_title: "Title",
      company: "Company",
      country: "Country",
      website: "Website"
    }
    const url = "https://puthukmcheiyc3fo5d7ajjf7be0irmok.lambda-url.us-east-1.on.aws/salesforce-push";
    const config = {
      method: "POST",
      url,
      data: {
        user_email: email,
        salesforce_object: "lead",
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

const sendSlackAlert = async (nodeInProgress, slackMessage) => {
  // Update relevant node in progress
  await connection.query(
    `UPDATE ${webhook_recordsTableName} 
     SET node_in_focus = node_in_focus || ARRAY[$2]
     WHERE id = $1`,
    [inProgressRecordID, nodeInProgress]
  );

  // await new Promise(resolve => setTimeout(resolve, 10000))

  // const channelId = "C07UDLVECNA"
  const channelId = await getSlackStatus(orgID)
  // console.log({channelId})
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
    const formattedMessage = slackMessage
      ?.map(contact => `Name: ${contact?.Name}\nTitle: ${contact?.Title}\nCompany: ${contact?.Company}`)
      ?.join(`\n\n${'-'.repeat(30)}\n\n`); // Separate entries for readability

    const response = await slackApiRequest('chat.postMessage', {
      channel: channelId,
      text: `📋 *${slackMessage?.length} New Contacts Found*\n\n\`\`\`\n${formattedMessage}\n\`\`\``,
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

export const aggregratorFunc = async (message, inProgressRecord) => {
  // console.log({message});
  await workflowLogToCloudWatchLogs(
    'info',
    {
      info: message
    }
  );

  await connection.query(
    `UPDATE ${webhook_recordsTableName} 
    SET node_in_focus = node_in_focus || ARRAY['aggregrator'],
      node_logs = jsonb_set(
      COALESCE(node_logs, '{}'::jsonb), 
      '{aggregrator}', 
      to_jsonb($2::text)
    )
    WHERE id = $1`,
    [inProgressRecord, message]
  );

  await new Promise((resolve) => setTimeout(resolve, 5000));
}

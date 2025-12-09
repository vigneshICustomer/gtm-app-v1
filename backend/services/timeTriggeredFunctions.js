import workflowLogToCloudWatchLogs from "../cloudWatchForWorkflows.js";
import axios from "axios";
import https from "https";
import { aggregratorFunc, loop } from "./highIntentFunctions.js";
import { webhook_recordsTableName, workflowsTableName } from "../environments/environment.js";
import { connection } from "../connection/pg.js";
import { dropCreatedTable, getSlackStatus, stop } from "./championTrackingFunctions.js";
import { executeQuery } from "./promiseDBCalls.js";
import { slackApiRequest } from "../controllers/slack_controller.js";

const contactAndLeadEnrichMapping = {
  'person.firstName': "first_name",
  'person.lastName': "last_name",
  email: "contact_email",
  'person.linkedInUrl': "linkedin_url",
  'company.name': "account_name",
  job_title: "job_title",
  job_level: "job_level",
  job_function: "job_function"
}

const agent = new https.Agent({
  rejectUnauthorized: false,
});

let inProgressRecordID, orgID, workflowID

export const timeTriggeredFunctions = async (
  record,
  user_email,
  aggregrator,
  enrich_template,
  recordID,
  org_id,
  workflow_id
) => {
  try {
    // console.log("Inside timeTriggeredFunctions------------>")
    // console.log("aggregrator: ", aggregrator, "enrich_template: ", enrich_template, "record: ", record, "user_email: ", user_email, "recordID: ", recordID, "org_id: ", org_id)

    inProgressRecordID = recordID;
    orgID = org_id;
    workflowID = workflow_id;

    await loop(record, inProgressRecordID)

    if (!record?.Website && !record?.Email) {
      // console.log("No Website or Email Seen")
      return;
    }

    let res;
    if (record?.Website) {
      res = await validateEmailOrWebsite(record, "Website")
    } else {
      res = await validateEmailOrWebsite(record, "Email")
    }

    if (!res) {
      return;
    }

    const enrichedRecords = await oGraphEnrich(record, enrich_template)

    if (!enrichedRecords) {
      return;
    }

    // console.log({enrichedRecords})
    // console.log({records_length: enrichedRecords?.length})
    // console.log({aggregrator})
    if (enrichedRecords?.length >= aggregrator) {

      await aggregratorFunc("Max. Leads Aggregration Limit Exceeded!!", inProgressRecordID)

      // Update relevant node in progress
      await connection.query(
        `UPDATE ${webhook_recordsTableName} 
          SET node_in_focus = node_in_focus || ARRAY['serviceConnectorPush']
          WHERE id = $1`,
        [inProgressRecordID]
      );

      const sfPushStatus = await serviceConnectorPush(
        "serviceConnectorPush",
        user_email,
        enrichedRecords,
        record?.attributes?.type
      );

      // console.log({sfPushStatus})

      if (!sfPushStatus) {
        // console.log("Salesforce Push Failed..........");
        await workflowLogToCloudWatchLogs(
          'info',
          {
            info: `Salesforce Push Lead 3 Failed..........`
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
          [inProgressRecordID, "Pushed New Lead Data in Salesforce Failed!!"]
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

      await sendSlackAlert('alert', enrichedRecords)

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

const validateEmailOrWebsite = async (record, fieldType) => {
  // console.log({fieldType})
  const status = await validator(record, fieldType)
  let statusMsg
  if (["catch-all", "valid"].includes(status?.toLowerCase())) {
    statusMsg = "Valid"
  } else {
    statusMsg = "Invalid"
  }
  // console.log({statusMsg})
  await decisionMatchFound(statusMsg)

  if (statusMsg === "Invalid") {
    await stop(record?.[fieldType], inProgressRecordID)
    return null;
  }

  return true;
}

const validator = async (record, fieldToValidate) => {
  try {
    // Update relevant node in progress
    await connection.query(
      `UPDATE ${webhook_recordsTableName} 
      SET node_in_focus = node_in_focus || ARRAY['oGraphValidator']
      WHERE id = $1`,
      [inProgressRecordID]
    );
    if (fieldToValidate === "Website") {
      return await validate(
        fieldToValidate,
        "http://3.236.218.40:8004/domainValidation/single", 
        {
          input_website_name: record?.Website
        },
        {
          tokenHeaderKey: "token",
          tokenHeaderValue: "j23hDk5R8L9s7pG2W0qRt4EeF1ySvP"
        }
      )
    } else {
      return await validate(
        fieldToValidate,
        "https://api.icustomer.ai/v1/validation/email-validation", 
        {
          emails: [
            record?.Email
          ]
        },
        {
          tokenHeaderKey: "api-key",
          tokenHeaderValue: "y7RbL2xZ9uVgH3aFpK5qW8iU0sX1oJ6"
        }
      )
    }
  } catch (error) {
    console.error(error);
    await workflowLogToCloudWatchLogs("errors", {
      info: `Something went wrong in validator function`,
      error: {
        message: error?.message,
        stack: error?.stack?.split("\n"),
      },
    });
  }
}

const validate = async (fieldType, endpoint, payload, { tokenHeaderKey, tokenHeaderValue }) => {
  try {
    // console.log(`Inside ${fieldType} Validator`)
    const config = {
      method: "POST",
      url: endpoint,
      data: payload,
      headers: {
        accept: "application/json",
        [tokenHeaderKey]: tokenHeaderValue,
        "Content-Type": "application/json",
      },
      ...(fieldType !== "Website" && { httpsAgent: agent })
    };
    // console.log({config})
    const response = await axios.request(config);
    // console.log({response: response?.data})
    // Update relevant node in progress
    await connection.query(
      `UPDATE ${webhook_recordsTableName} 
      SET node_logs = jsonb_set(
            COALESCE(node_logs, '{}'::jsonb), 
            '{oGraphValidator}', 
            $2
          )
      WHERE id = $1`,
      [inProgressRecordID, fieldType === "Website" ? response?.data : response?.data?.[0]]
    )
    return fieldType === "Website" ? response?.data?.status : response?.data?.[0]?.status
  } catch (error) {
    console.error(error);
    await workflowLogToCloudWatchLogs("errors", {
      info: `Something went wrong in validate's API`,
      error: {
        message: error?.message,
        stack: error?.stack?.split("\n"),
      },
    });
  }
}

const decisionMatchFound = async (statusMsg) => {
  // Update relevant node's progress
  await connection.query(
    `UPDATE ${webhook_recordsTableName} 
    SET node_in_focus = node_in_focus || ARRAY['decisionMatchFound'],
      node_logs = jsonb_set(
      COALESCE(node_logs, '{}'::jsonb), 
      '{decisionMatchFound}', 
      to_jsonb($2::text)
    )
    WHERE id = $1`,
    [inProgressRecordID, statusMsg]
  );
  return await new Promise((resolve) => setTimeout(resolve, 5000))
}

export const getEnrichTemplateData = async (templateID) => {
  const response = await executeQuery(`
      SELECT * FROM dev.enrich_templates WHERE id = $1
    `, [templateID])

  // console.log({enrich_template_data: response?.rows})
  return response?.rows
}

const oGraphEnrich = async (record, enrich_template) => {
  try {
    // Update relevant node in progress
    await connection.query(
      `UPDATE ${webhook_recordsTableName} 
      SET node_in_focus = node_in_focus || ARRAY['oGraphEnrich']
      WHERE id = $1`,
      [inProgressRecordID]
    );
    const enrichTemplateData = await getEnrichTemplateData(enrich_template)
    if (!enrichTemplateData || enrichTemplateData?.length === 0) {
      // console.log("No Enrich Template Found")
      return;
    }
    // console.log({"oGraph: Enrich Template": enrichTemplateData?.[0]})
    const requiredFields = ["name", "owner", "destination", "mapped_fields"];
    const filteredData = enrichTemplateData?.[0]
      ? Object.fromEntries(
          Object.entries(enrichTemplateData?.[0])?.filter(([key]) =>
            requiredFields?.includes(key)
          )
        )
      : null;

    // console.log({mapped_fields: filteredData?.mapped_fields})
    let validObj
    if (record?.Email) {
      validObj = await emailEnrichment(record, filteredData?.mapped_fields)
    } else {
      validObj = await websiteEnrichment(record, filteredData?.mapped_fields)
    }

    // Update relevant node's logs
    await connection.query(
      `UPDATE ${webhook_recordsTableName} 
      SET node_logs = jsonb_set(
        COALESCE(node_logs, '{}'::jsonb), 
        '{oGraphEnrich}', 
        $2
      )
      WHERE id = $1`,
      [inProgressRecordID, validObj]
    );

    // console.log({record})

    const enrichedMappedFields = filteredData?.mapped_fields?.map(field => ({
      ...field,
      enriched_data: validObj[field?.name] || record?.[field?.sf_mapping],
      id: record?.Id
    }))

    // console.log({enrichedMappedFields})

    // Wrap the list into a single nested group
    // const groupedData = [enrichedMappedFields?.filter(({ enriched_data }) => enriched_data)]; // This is for not updating null values, should be a custom column in this case
    const groupedData = [enrichedMappedFields]; // Nested array

    // Convert the grouped array into a JSON string and wrap it in an array for json[]
    const serializedData = groupedData?.map(group => JSON.stringify(group));

    // Pushing in contact_list column
    const res = await connection.query(
      `UPDATE ${workflowsTableName} 
      SET contact_list = COALESCE(contact_list, '{}'::json[]) || $2::json[]
      WHERE id = $1 RETURNING contact_list`,
      [
        workflowID,
        serializedData
      ]
    );

    if (!res && res?.rows?.length === 0) return [];

    const contacts = res?.rows?.[0]?.contact_list
    // console.log({contacts})

    return contacts
  } catch (error) {
    console.error(error);
    await workflowLogToCloudWatchLogs("errors", {
      info: `Something went wrong in oGraphEnrich API`,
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
  contact_list,
  object
) => {
  // console.log(`Push Data, node in focus = ${nodeInFocus}...........`);
  await workflowLogToCloudWatchLogs(
    'info',
    {
      info: `Push Data, node in focus = ${nodeInFocus}...........`
    }
  );

  // console.log({object})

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
    contact_list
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

  const responsePush = await sfPush(user_email, actualTableName, contact_list, object);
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

const createTempTable = async (email, object, contact_list) => {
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

  const uniqueKeys = [...new Set(contact_list?.flat(2)?.map(field => field?.name))]
  const columnDefinitions = [...uniqueKeys?.map(key => `"${key}" TEXT`), '"id" TEXT']?.join(", ")
  const query = `
    CREATE TABLE ${tableName} (
      ${columnDefinitions}
    )
  `;
  // console.log({query})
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

  // Step 1: Dynamically generate column names
  const columnNames = ['id', ...contact_list?.[0]?.map(item => item?.name)]?.join(", ");

  // Step 2: Dynamically prepare values for all rows in contact_list
  const values = contact_list?.map(row => {
    return [
      row?.[0]?.id, // id from the first item of each row
      ...row?.map(item => item?.enriched_data || null) // insert `null` if enriched_data is missing
    ];
  });

  const flattenedValues = values?.flat()

  // Step 3: Dynamically generate placeholders for all rows
  let paramIndex = 1; // Start index for placeholders
  const placeholders = values
    ?.map(row => 
      `(${row?.map(() => `$${paramIndex++}`)?.join(", ")})`
    )
    ?.join(", ");


  // Step 4: Construct the INSERT query
  const query = `
    INSERT INTO ${tableName}
    (${columnNames})
    VALUES
    ${placeholders}
  `;

  try {
    await executeQuery(query, flattenedValues);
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

const sfPush = async (email, tableName, contact_list, object) => {
  // console.log({contact_list})
  const mapp = contact_list?.[0]?.map(field => ([
    field?.name,
    field?.sf_mapping
  ]))
  // console.log({mapp})
  try {
    const fieldMap = {
      id: "id",
      ...Object.fromEntries(
          contact_list?.[0]?.map(field => ([
            field?.name,
            field?.sf_mapping
          ]) || [])
      )
    }
    // console.log({fieldMap})
    const url = "https://puthukmcheiyc3fo5d7ajjf7be0irmok.lambda-url.us-east-1.on.aws/salesforce-update"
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
      ?.flat() // Flatten the array of arrays to work with individual records
      .reduce((acc, record) => {
        // Check if the record with this ID already exists
        const existingRecord = acc?.find(r => r?.id === record?.id);
        if (existingRecord) {
          // Add sf_mapping and enriched_data fields to the existing record
          existingRecord?.details?.push({ sf_mapping: record?.sf_mapping, enriched_data: record?.enriched_data });
        } else {
          // Create a new record entry with its details
          acc.push({ id: record?.id, details: [{ sf_mapping: record?.sf_mapping, enriched_data: record?.enriched_data }] });
        }
        return acc;
      }, [])
      ?.map((record, index) => {
        // Format the details for each record
        const recordDetails = record?.details
          .map(detail => `${detail?.sf_mapping}: ${detail?.enriched_data}`)
          .join(', '); // Join all the details with a comma

        return `Record ID: \`${record.id}\`\n${recordDetails}`; // Format the record with ID and its details
      })
      ?.join(`\n\n${'-'.repeat(30)}\n\n`); // Separate records with a divider

    const response = await slackApiRequest('chat.postMessage', {
      channel: channelId,
      text: `📋 *${slackMessage?.length || 0} Records Updated*\n\n\`\`\`\n${formattedMessage}\n\`\`\``,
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

const emailEnrichment = async (record, mapped_fields) => {
  // console.log({mapped_fields})
  try {
    const config = {
      method: "POST",
      url: "https://api.icustomer.ai/v1/contact/champion-tracking",
      data: {
        email: record?.Email,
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
      const emailEnrichResponse = response?.data
      // console.log({emailEnrichResponse})
      const validObj = {}
      mapped_fields?.forEach(({ name }) => {
        const responseKey = Object.keys(contactAndLeadEnrichMapping)?.find(key => (
          contactAndLeadEnrichMapping[key] === name
        ))
        // console.log({responseKey})
        if (responseKey && emailEnrichResponse?.[responseKey]) {
          validObj[name] = emailEnrichResponse?.[responseKey]
        }
      })
      // console.log({validObj})

      return validObj;
    } else {
      console.error("Error Finding Response for current Email");
      await workflowLogToCloudWatchLogs(
        'errors',
        {
          info: `Error Finding Response for ${record?.Email}`
        }
      );
    }
  } catch (error) {
    console.error(`Error using champion tracking API: ${error}`);
    await workflowLogToCloudWatchLogs(
      'errors',
      {
        info: `Error using email enrichment API`,
        error: {
          message: error?.message,
          stack: error?.stack?.split("\n")
        }
      }
    );
  }
}

const websiteEnrichment = async (record, mapped_fields) => {
  try {
    const payload = {
      "records": [
        {
          "account_name": record?.Name,
          "account_url": record?.Website
        }
      ],
      "update": true,
      "columns_to_drop": [],
      "account_fields_to_enrich": mapped_fields?.reduce((acc, field) => {
        acc[field?.name] = true;
        return acc; 
      }, {})
    }
    // console.log({payload})
    const config = {
      method: "POST",
      url: "https://api.icustomer.ai/v1/company/enrich",
      data: payload,
      headers: {
        accept: "application/json",
        "api-key": "y7RbL2xZ9uVgH3aFpK5qW8iU0sX1oJ6",
        "Content-Type": "application/json",
      },
      httpsAgent: agent
    };
    // console.log({config})
    const response = await axios.request(config);
    const enrichedObj = response?.data?.[0]
    // console.log({enrichedObj})
  
    // API gives name, url, country by default. Remove if not in mapped_fields
    const validKeys = new Set(mapped_fields?.map(field => field?.name))
    const validObj = Object.keys(enrichedObj)
                      ?.filter(key => validKeys?.has(key))
                      ?.reduce((acc, key) => {
                        acc[key] = enrichedObj[key];
                        return acc;
                      }, {})
  
    // console.log({validObj})
    return validObj
  } catch (error) {
    console.error(`Error using websiteEnrichment API: ${error}`);
    await workflowLogToCloudWatchLogs(
      'errors',
      {
        info: `Error using websiteEnrichment API`,
        error: {
          message: error?.message,
          stack: error?.stack?.split("\n")
        }
      }
    );
  }
}

import axios from "axios";
import { connection } from "../connection/pg.js";
import { championTrackingFunctions } from "./championTrackingFunctions.js";
import { highIntentFunctions } from "./highIntentFunctions.js";
import { webhook_recordsTableName, workflowsTableName } from "../environments/environment.js";
import { getEnrichTemplateData, timeTriggeredFunctions } from "./timeTriggeredFunctions.js";

const serviceConnectorPull = async (user_email, pull_query, workflowId, name, templateID) => {
  // console.log("Pulling Data from Workflow Query");
  let updatedQuery = pull_query

  if (name === "Time Triggered") {
    // console.log({pull_query})
    const extractedFieldsFromQuery = pull_query?.split("FROM")?.[0]?.replace("SELECT ", "")?.trim()
    const splittedQuery = extractedFieldsFromQuery?.split(",")?.map(field => field?.trim())
    // console.log({splittedQuery})

    const [{ mapped_fields }] = await getEnrichTemplateData(templateID)
    // console.log({mapped_fields})
    const fieldNames = mapped_fields?.map(field => field?.sf_mapping)
    // console.log({fieldNames})

    const combined = [...new Set([...(Array.isArray(splittedQuery) ? splittedQuery : []), ...(Array.isArray(fieldNames) ? fieldNames : [])])]
    // console.log({combined})

    updatedQuery = pull_query?.replace(extractedFieldsFromQuery, combined?.join(", "))
  }
  // console.log({updatedQuery})

  try {
    const config = {
      method: "POST",
      url: "https://puthukmcheiyc3fo5d7ajjf7be0irmok.lambda-url.us-east-1.on.aws/salesforce-query",
      params: {
        email: user_email,
        query: updatedQuery,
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
        // Records Exist
        // Insert in webhook_records table

        await Promise.all(
          records?.map(async record => {
            const key = (name === "High Intent" || (name === "Time Triggered" && pull_query?.includes("FROM Account"))) ? 'Website' : 'Email'
            const value = record?.[key]
            // console.log({key, value})
            await connection.query(
              `INSERT INTO ${webhook_recordsTableName} (data, workflow_id)
                SELECT $1, $2
                WHERE NOT EXISTS (
                  SELECT 1 
                  FROM ${webhook_recordsTableName} 
                  WHERE workflow_id = $2
                    AND data->>$3 = $4
                    AND status = 'processing'
                )`,
              [record, workflowId, key, value]
            );
          })
        );

      } else {
        // No Records Fetched
        console.log("No Records Fetched");
        return null;
      }
    }
  } catch (error) {
    console.error("Error in serviceConnectorPull:", error);
    return null;
  }
};

export async function processWorkflowRecords(workflow) {
  // Extract user_email early for error logging
  const user_email = workflow?.user_email;
  
  try {
    // Update workflow status to running
    await connection.query(
      `UPDATE ${workflowsTableName}
         SET current_status = 'running'
         WHERE id = $1`,
      [workflow.id]
    );

    // Salesforce Pull ----------------
    const { pull_query, name, enrich_template } = workflow;
    // console.log(user_email)
    // console.log(pull_query)
    await serviceConnectorPull(user_email, pull_query, workflow.id, name, enrich_template)
    // Salesforce Pull ----------------
  
    // Mimic Salesforce Pull ----------------
    // const json_data = [
    //   { email: "david@talkable.com" },
    //   { email: "ansh.kanwar@reltio.com" },
    // ]

    // await Promise.all(
    //   json_data.map(async jData => {
    //     const existingRecord = await connection.query(
    //       `SELECT 1 FROM webhook_response.webhook_records 
    //        WHERE data = $1 AND workflow_id = $2`,
    //       [jData, workflow.id]
    //     );
    
    //     if (existingRecord.rows.length === 0) {
    //       // Only insert if no record exists
    //       await connection.query(
    //         `INSERT INTO webhook_response.webhook_records (data, workflow_id)
    //           VALUES ($1, $2)`,
    //         [jData, workflow.id]
    //       );
    //     }
    //   })
    // );

    // Mimic Salesforce Pull ----------------

    // Modified query to get all unfinished records
    const { rows: records } = await connection.query(
      `WITH processing_check AS (
          SELECT EXISTS (
            SELECT 1 
            FROM ${webhook_recordsTableName}
            WHERE workflow_id = $2 
            AND status = 'processing'
          ) as has_processing_records
        )
        SELECT wr.* 
        FROM ${webhook_recordsTableName} wr, processing_check pc
        WHERE wr.created_at > $1 
        AND wr.status = 'pending'
        AND (
          wr.workflow_id IS NULL 
          OR (
            wr.workflow_id = $2
            AND NOT pc.has_processing_records
          )
        )
        ORDER BY wr.created_at ASC`,
      [workflow.workflow_starting_time, workflow.id]
    );

    console.log(
      `Found ${records.length} records to process for workflow ${workflow.id}`
    );

    let recordsProcessed = 0;

    for (const record of records) {
      try {
        // Check if record is stuck in processing state
        const isStuckRecord =
          record.status === "processing" &&
          new Date() - new Date(record.processed_at) > 5 * 60 * 1000; // 5 minutes threshold

        if (isStuckRecord) {
          // DO Nothing
        }

        console.log(
          `Processing record ${record.id} for workflow ${workflow.id} (Current Status: ${record.status})`
        );
        await processRecord(record, workflow);
        recordsProcessed++;
      } catch (error) {
        console.error(`Error processing record ${record.id}:`, error);
      }
    }

    // Update workflow completion
    await connection.query(
      `UPDATE ${workflowsTableName}
         SET last_execution_time = CURRENT_TIMESTAMP,
             current_status = 'completed'
         WHERE id = $1`,
      [workflow.id]
    );

    return recordsProcessed;
  } catch (error) {
    console.error("Error in processWorkflowRecords:", error);
    //   Handle workflow failure
    await connection.query(
      `UPDATE ${workflowsTableName}
       SET current_status = 'failed' 
       WHERE id = $1`,
      [workflow.id]
    );

    throw error;
  }
}

const parseJSON = async (jsonString) => {
  // Convert jsonString to JSON
  let finalJSON = null;

  if (jsonString) {
      // Replace escaped quotes with actual quotes
      const cleanedJsonString = jsonString?.replace(/""/g, '"'); // Convert "" to "

      // Parse the JSON string
      try {
          finalJSON = JSON.parse(cleanedJsonString);
          console.log("Successfully parsed JSON object of finalJSON");
          return finalJSON
      } catch (error) {
          console.error('Error parsing JSON:', error);
          return null;
      }
  } else {
      console.error('No JSON string found in workflow_data');
      return null;
  }
}

const handleWorkflowData = async (recordWorkflowData) => {
  // console.log({recordWorkflowData})
  // Parse the workflow_data string (remove parentheses and split by the comma) ===> eg: '(rohan@icustomer.ai,f,"{""Title"": ""old"", ""Salutation"": ""Ms.""}")'
  const [userEmail, org_id, name, fourthVal] = recordWorkflowData?.slice(1, -1).split(',');
  // console.log({userEmail})
  // console.log({org_id})
  // console.log({name})
  // console.log({fourthVal})

  // Use regex to extract the JSON-like string
  const match = recordWorkflowData?.match(/"({.*?})"/);
  const jsonString = match ? match[1] : null; // Extract the JSON string

  let finalJSON
  if (jsonString) {
    finalJSON = await parseJSON(jsonString)
  } else {
    finalJSON = recordWorkflowData?.slice(1, -1)?.split(',')?.at(-1)
  }
  // console.log({finalJSON})

  if (name?.slice(1, -1) === "Time Triggered") {
    return [userEmail, org_id, name, finalJSON, fourthVal]
  } else if (name?.slice(1, -1) === "High Intent") {
    // console.log("aggregrator", fourthVal)
    return [userEmail, org_id, name, finalJSON, fourthVal]
  } else {
    // console.log("createNewAccount", fourthVal)
    // Handle boolean values correctly (convert 't'/'f' to true/false)
    // const createNewAccountBool = fourthVal === 't';
    // console.log("createNewAccountBool", createNewAccountBool)
    return [userEmail, org_id, name, finalJSON, fourthVal === 't']
  }
}

async function processRecord(record, workflow) {
    let processingStartTime;
    try {
      processingStartTime = new Date();
  
      // Update record to processing state with timestamp
      const recordData = await connection.query(
        `
        UPDATE ${webhook_recordsTableName} wr
        SET 
            status = 'processing', 
            workflow_id = $1,
            processing_attempts = (
              SELECT COUNT(*)
              FROM ${webhook_recordsTableName} wr2
              WHERE wr2.workflow_id = $1
                AND wr2.data->>${(workflow?.name === 'High Intent' || (workflow?.name === 'Time Triggered' && workflow?.pull_query?.includes("FROM Account"))) ? "'Website'" : "'Email'"} = wr.data->>${(workflow?.name === 'High Intent' || (workflow?.name === 'Time Triggered' && workflow?.pull_query?.includes("FROM Account"))) ? "'Website'" : "'Email'"}
                AND wr2.status != 'pending'
            ) + 1,
            processed_at = CURRENT_TIMESTAMP
        WHERE id = $2
        RETURNING 
            wr.data, (
                SELECT row(
                    w.user_email,
                    w.org_id,
                    w.name,
                    ${(workflow?.name === 'High Intent' || workflow?.name === 'Time Triggered') ? 'w.aggregrator' : 'w.create_new_account'},
                    ${workflow?.name === 'Time Triggered' ? "w.enrich_template" : workflow?.name === 'High Intent' ? 'w.set_variable' : 'w.tag_old_lead'}
                )
                FROM ${workflowsTableName} w
                WHERE w.id = $1
            ) as workflow_data
        `,
        [workflow?.id, record?.id]
      );      

      // Actual processing logic here
      if (recordData?.rows?.length > 0 && recordData?.rows[0]?.data && recordData?.rows[0]?.workflow_data) {
        console.log("Record for Processing:", recordData?.rows[0]);
        const [userEmail, org_id, name, finalJSON, fourthVal] = await handleWorkflowData(recordData?.rows[0]?.workflow_data)
        // Legacy call for champion tracking function
        // await championTrackingFunctions(recordData?.rows[0]?.data, userEmail, createNewAccountBool, tagOldLead, record.id, org_id)

        console.log(`Processing record ${record.id} for workflow ${workflow.id}`);
        if (name?.slice(1, -1) === "Time Triggered") {
          // console.log(name, "->", "aggregrator: ", fourthVal, "enrich_template: ", finalJSON)
          await timeTriggeredFunctions(recordData?.rows[0]?.data, userEmail, fourthVal, finalJSON, record?.id, org_id, workflow?.id)
        } else if (name?.slice(1, -1) === "High Intent") {
          // console.log(name, "->", "aggregrator: ", fourthVal, "set_variable: ", finalJSON)
          await highIntentFunctions(recordData?.rows[0]?.data, userEmail, fourthVal, finalJSON, record?.id, org_id, workflow?.id)
        } else {
          // console.log(name, "->", "createNewAccountBool: ", fourthVal, "tagOldLead: ", finalJSON)
          await championTrackingFunctions(recordData?.rows[0]?.data, userEmail, fourthVal, finalJSON, record?.id, org_id)
        }

        console.log(`Completed Processing record ${record.id} for workflow ${workflow.id}`);
      }
  

      // Update to completed state
      await connection.query(
        `UPDATE ${webhook_recordsTableName} 
         SET status = 'completed', 
             processed_at = CURRENT_TIMESTAMP 
         WHERE id = $1`,
        [record.id]
      );
  
      return true;
    } catch (error) {
      // Update to failed state
      await connection.query(
        `UPDATE ${webhook_recordsTableName} 
         SET status = 'failed', 
             error_message = $2,
             processed_at = CURRENT_TIMESTAMP
         WHERE id = $1`,
        [record.id, error.message]
      );
  
      throw error;
    }
  }
  
  // Add utility function to recover stuck records
  export async function recoverStuckRecords() {
    try {
      // Find records stuck in processing state for more than 5 minutes
      const { rows: stuckRecords } = await connection.query(`
        UPDATE ${webhook_recordsTableName}
        SET status = 'pending',
            error_message = 'Record recovered from stuck processing state'
        WHERE status = 'processing'
        AND processed_at < NOW() - INTERVAL '5 minutes'
        RETURNING id, workflow_id
      `);
  
      return stuckRecords?.length;
    } catch (error) {
      console.error('Error recovering stuck records:', error);
      throw error;
    }
  }

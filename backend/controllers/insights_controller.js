import { chat_v4__feedback_table, chat_v4_table, fleads_table, reports_table } from "../environments/tableConfig.js";
import express from "express";
import { connection } from "../connection/pg.js";
import axios from "axios";
import { transporter } from "./controller.js";
import fs from 'fs/promises'; // Using the promise-based version of fs
import Handlebars from 'handlebars';
import { emailImgLink } from "../environments/environment.js";
const router = express.Router();

export const saveFreshReport = async (req, res) => {
  const { base64Img, query_id, user_id, postgres_query, description, name, session_id } = req.body;

  try {
    // Check if query_id exists
    const checkQuery = `SELECT ${reports_table.query_id} FROM ${reports_table.schemaTableName} WHERE ${reports_table.query_id} = $1`;
    const checkResult = await connection.query(checkQuery, [query_id]);

    if (checkResult.rows.length === 0) {
      // If query_id does not exist, insert the new report
      const insertQuery = `INSERT INTO ${reports_table.schemaTableName} (${reports_table.chart_data}, ${reports_table.chart_type}, ${reports_table.user_id}, ${reports_table.query_id}, ${reports_table.sql_query}, ${reports_table.description}, ${reports_table.name}, ${reports_table.session_id}) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`;
      let chartType = 'plotly'
      if (base64Img) {
        chartType = base64Img.includes('layout') ? 'plotly' : 'python'
      }
      const insertValues = [base64Img, chartType, user_id, query_id, postgres_query, description, name, session_id];

      const insertResult = await connection.query(insertQuery, insertValues);
      res.send({ status: 'success', data: insertResult.rows });
    } else {
      // If query_id exists, ignore
      res.send({ status: 'ignored', message: 'query_id already exists' });
    }
  } catch (error) {
    console.error('Error saving report:', error);
    res.send({ message: 'Error saving report' });
  }
};

export const updateInsightTable = async (req, res) => {
  const { accumulated_changes, query_id } = req.body;

  try {
    const tableName = `insighttables.new_table_${query_id.replace(/-/g, '_')}`;
    console.log("Table_name => ", tableName);

    let results = [];

    for (const change of accumulated_changes) {
      const { prop, oldValue, newValue, seq_id, row } = change;
      const isUpdateNeeded = await connection.query(`SELECT EXISTS (SELECT 1 FROM ${tableName} WHERE s_no=${Number(row) + 1}) AS exists;`);
      const updateNeeded = isUpdateNeeded.rows[0].exists;
      if (!updateNeeded) {
        // Insert operation
        const insertQuery = `INSERT INTO ${tableName} (${prop}) VALUES ('${newValue}') RETURNING *;`
        const insertResult = await connection.query(insertQuery);
        results.push(insertResult.rows[0]);
      } else {
        // Update operation
        const updateQuery = `UPDATE ${tableName} SET ${prop} = '${newValue}' WHERE s_no = ${Number(row) + 1} RETURNING *;`;
        const updateResult = await connection.query(updateQuery);
        results.push(updateResult.rows[0]);
      }
    }

    res.status(201).send({ data: results, message: "Updated successfully" });

  } catch (error) {
    console.error('Error updating table:', error);
    res.status(500).send({ message: 'Error updating table' });
  }
};

export const updateDataforSpreadsheet = async (req, res) => {
  const { query_id, tableData } = req.body;

  try {
    const tableName = `insighttables.new_table_${query_id.replace(/-/g, '_')}`;
    
    // Start a transaction
    await connection.query('BEGIN');

    // Check if the table exists
    const checkTableQuery = `
      SELECT to_regclass($1) IS NOT NULL AS table_exists;
    `;
    const { rows: [{ table_exists }] } = await connection.query(checkTableQuery, [tableName]);

    // If the table exists, drop it
    if (table_exists) {
      await connection.query(`DROP TABLE IF EXISTS ${tableName};`);
    }

    // Create the new table with dynamic columns
    const columns = Object.keys(tableData[0]).filter(col => col !== 's_no');
    const createTableQuery = `CREATE TABLE ${tableName} (s_no SERIAL PRIMARY KEY, ${columns.map(col => `"${col}" TEXT`).join(', ')});`;
    await connection.query(createTableQuery);

    // Insert the new data
    const insertQuery = `INSERT INTO ${tableName} (${columns.map(col => `"${col}"`).join(', ')}) VALUES ${tableData.map((_, index) => `(${columns.map((_, idx) => `$${index * columns.length + 1 + idx}`).join(', ')})`).join(', ')}`;
    const values = tableData.flatMap(row => columns.map(col => row[col]));
    await connection.query(insertQuery, values);

    // Commit the transaction
    await connection.query('COMMIT');

    res.status(200).json({ status: 'success', message: 'Table updated successfully' });
  } catch (error) {
    // Rollback the transaction in case of error
    await connection.query('ROLLBACK');
    console.error('Error updating spreadsheet data:', error);
    res.status(500).json({ status: 'error', message: 'Error updating spreadsheet data' });
  }
};

export const saveToDashboard = async (req, res) => {
  const { query_id } = req.body;

  try {
    const insertQuery = `UPDATE ${reports_table.schemaTableName} SET ${reports_table.saved_to_dashboard} = true WHERE ${reports_table.query_id} = $1`;
    const insertValues = [query_id];

    const insertResult = await connection.query(insertQuery, insertValues);
    res.send({ status: 'success' });

  } catch (error) {
    console.error('Error saving to dashboard:', error);
    res.send({ message: 'Error saving to dashboard' });
  }
};

export const deleteReport = async (req, res) => {
  const { query_id_list } = req.body;

  if (!Array.isArray(query_id_list) || query_id_list.length === 0) {
    return res.status(400).send({ message: 'Invalid or empty query_id_list' });
  }

  try {
    const updateQuery = `UPDATE ${reports_table.schemaTableName} 
                         SET ${reports_table.is_deleted} = true 
                         WHERE ${reports_table.query_id} = ANY($1::uuid[])`;

    const updateValues = [query_id_list];

    const updateResult = await connection.query(updateQuery, updateValues);
    res.send({ status: 'success', updatedRows: updateResult.rowCount });

  } catch (error) {
    console.error('Error updating reports:', error);
    res.status(500).send({ message: 'Error updating reports' });
  }
};

export const getDashboardData = async (req, res) => {
  const { user_id, session_id } = req.body;

  try {
    const query = `
  SELECT *
  FROM ${reports_table.schemaTableName} 
  WHERE ${reports_table.user_id} = $1 
    AND ${reports_table.saved_to_dashboard} = true AND ${reports_table.session_id} = $2;
`;
    const value = [user_id, session_id];

    const result = await connection.query(query, value);
    res.send({ status: 'success', result: result.rows });

  } catch (error) {
    console.error('Error getting for dashboard:', error);
    res.send({ message: 'Error getting for dashboard' });
  }
};

export const removeChartFromDashboard = async (req, res) => {
  const { user_id, session_id, report_id } = req.body;
  console.log(req.body)

  try {
    const query = `
  UPDATE ${reports_table.schemaTableName} 
  SET ${reports_table.saved_to_dashboard} = false
  WHERE ${reports_table.user_id} = $1 
    AND ${reports_table.session_id} = $2
    AND ${reports_table.report_id} = ANY($3::uuid[]);
`;
    const value = [user_id, session_id, report_id];

    const result = await connection.query(query, value);
    res.send({ status: 'success', result: result.rows });

  } catch (error) {
    console.error('Error getting for dashboard:', error);
    res.send({ message: 'Error getting for dashboard' });
  }
};

export const saveFilters = async (req, res) => {
  try {
    const { queryId, filterName, filters } = req.body;
    const tableName = `new_table_${queryId.replace(/-/g, '_')}`;
    
    // Assuming filters is a JSON object
    const query = `INSERT INTO dev.smart_filters (table_name, filter_name, filter_data) VALUES ($1, $2, $3) RETURNING *;`;
    const insertValues = [tableName, filterName, filters]

    await connection.query(query, insertValues);

    res.status(200).json({ message: 'Filters saved successfully' });
    
  } catch (error) {
    console.error('Error saving filters:', error);
    res.status(500).json({ error: 'An error occurred while saving filters' });
  }
};

export const fetchFilters = async (req, res) => {
  let {tableName} = req.body;
  tableName = `new_table_${tableName.replace(/-/g, '_')}`;

  try {
    const query = `SELECT filter_name, filter_data from dev.smart_filters WHERE table_name=$1 ORDER BY created_at DESC`
  
    const result = await connection.query(query, [tableName])
    res.send({ status: 'success', result: result.rows });
  } catch (error) {
    console.error('Error getting for dashboard:', error);
    res.send({ message: 'Error getting saved Filters' });
  }
}

export const displayTable = async (req, res) => {
  const { tableName, columns = ['*'], conditions = [], orderBy, limit } = req.body;

  try {
    // Input validation
    if (!tableName || typeof tableName !== 'string') {
      return res.status(400).json({ 
        status: 'error', 
        message: 'Invalid table name' 
      });
    }

    // Validate table name against allowed tables to prevent injection
    const allowedTables = ['insighttables.new_table_', 'dev.smart_filters']; // Add your allowed table prefixes
    const isValidTable = allowedTables.some(prefix => tableName.startsWith(prefix));
    if (!isValidTable) {
      console.error(`Invalid table name: ${tableName}`);
      return res.status(403).json({ 
        status: 'error', 
        message: 'Access to this table is not allowed' 
      });
    }

    // Validate columns
    const validColumns = Array.isArray(columns) && columns.every(col => 
      typeof col === 'string' && /^[a-zA-Z0-9_]+$/.test(col)
    );
    if (!validColumns && columns.length > 0 && columns[0] !== '*') {
      return res.status(400).json({ 
        status: 'error', 
        message: 'Invalid column names' 
      });
    }

    // Build parameterized query
    let queryParams = [];
    let queryStr = `SELECT ${columns.join(', ')} FROM ${tableName}`;

    // Add WHERE conditions if any
    if (conditions.length > 0) {
      const validConditions = conditions.every(cond => 
        typeof cond.column === 'string' && 
        /^[a-zA-Z0-9_]+$/.test(cond.column) &&
        ['=', '>', '<', '>=', '<=', 'LIKE', 'IN'].includes(cond.operator)
      );

      if (!validConditions) {
        return res.status(400).json({ 
          status: 'error', 
          message: 'Invalid conditions' 
        });
      }

      const whereConditions = conditions.map((cond, index) => {
        queryParams.push(cond.value);
        return `${cond.column} ${cond.operator} $${index + 1}`;
      });

      queryStr += ` WHERE ${whereConditions.join(' AND ')}`;
    }

    // Add ORDER BY if specified
    if (orderBy) {
      if (typeof orderBy.column === 'string' && /^[a-zA-Z0-9_]+$/.test(orderBy.column)) {
        const direction = orderBy.direction === 'DESC' ? 'DESC' : 'ASC';
        queryStr += ` ORDER BY ${orderBy.column} ${direction}`;
      }
    }

    // Add LIMIT if specified
    if (limit && Number.isInteger(limit) && limit > 0) {
      queryStr += ` LIMIT $${queryParams.length + 1}`;
      queryParams.push(limit);
    }

    // Execute parameterized query
    const result = await connection.query(queryStr, queryParams);

    if (result.rows.length > 0) {
      const data = result.rows.map(row => {
        const rowData = {};
        Object.keys(row).forEach(key => {
          rowData[key] = row[key];
        });
        return rowData;
      });
      res.json({ status: 'success', data: data });
    } else {
      res.json({ status: 'success', data: [] });
    }
  } catch (error) {
    console.error('Error displaying table:', error);
    res.status(500).json({ 
      status: 'error', 
      message: 'Error displaying table',
      error: error.message 
    });
  }
};

export const getQueryReport = async (req, res) => {
  const { query_id } = req.body;

  try {
    const query = `
  SELECT * 
  FROM ${reports_table.schemaTableName} 
  WHERE ${reports_table.query_id} = $1 
`;
    const value = [query_id];

    const result = await connection.query(query, value);
    res.send({ status: 'success', result: result.rows[0] });

  } catch (error) {
    console.error('Error getting for dashboard:', error);
    res.send({ message: 'Error getting for dashboard' });
  }
};

export const getReport = async (req, res) => {
  const { session_id, user_id } = req.body;

  try {
    const query = `
      SELECT * 
      FROM ${reports_table.schemaTableName} 
      WHERE ${reports_table.session_id} = $1 AND ${reports_table.user_id} =$2 AND ${reports_table.is_deleted} = $3 AND ${reports_table.query_id} IS NOT NULL 
      ORDER BY ${reports_table.created_date} DESC
    `;
    const values = [session_id, user_id, false];

    const result = await connection.query(query, values);
    res.send({ status: 'success', result: result.rows });

  } catch (error) {
    console.error('Error getting for dashboard:', error);
    res.send({ message: 'Error getting for dashboard' });
  }
};
export const updateChartName = async (req, res) => {
  const {
    chartName,
    query_id,
    session_id,
  } = req.body;

  if (!session_id) {
    return res.status(400).send({ message: 'session_id is required' });
  }

  try {
    // Check if the query_id exists in the reports_table
    const checkQueryIdExistsQuery = `
      SELECT COUNT(*) AS count
      FROM ${reports_table.schemaTableName}
      WHERE ${reports_table.query_id} = $1;
    `;
    const checkQueryIdExistsValues = [query_id];
    const queryIdExistsResult = await connection.query(checkQueryIdExistsQuery, checkQueryIdExistsValues);

    const queryIdExists = parseInt(queryIdExistsResult.rows[0].count, 10) > 0;

    if (queryIdExists) {
      // Update the existing record
      const updateReportsTableQuery = `
        UPDATE ${reports_table.schemaTableName}
        SET name = $1
        WHERE ${reports_table.query_id} = $2;
      `;

      const updateReportsTableValues = [
        chartName,
        query_id
      ];

      await connection.query(updateReportsTableQuery, updateReportsTableValues);
    } 

    const fetchChatArrayQuery = `
      SELECT chat_array
      FROM ${chat_v4_table.schemaTableName}
      WHERE ${chat_v4_table.session_id} = $1
    `;
    const fetchChatArrayValues = [session_id];
    const fetchChatArrayResult = await connection.query(fetchChatArrayQuery, fetchChatArrayValues);

    if (fetchChatArrayResult.rows.length === 0) {
      return res.status(404).send({ status: "error", message: "Session not found" });
    }

    let chatArray = fetchChatArrayResult.rows[0].chat_array;
    if (!chatArray) {
      return res.status(404).send({
        status: "error",
        message: "chatArray is null or undefined"
      });
    }

    const queryIndex = chatArray.findIndex((item) => item.query_id === query_id);
    if (queryIndex === -1) {
      return res.status(404).send({
        status: "error",
        message: "Query ID not found in chat array"
      });
    }

    chatArray[queryIndex] = {
      ...chatArray[queryIndex],
      chartTitle: chartName,
    };

    const updateChatArrayQuery = `
      UPDATE ${chat_v4_table.schemaTableName}
      SET chat_array = $1
      WHERE ${chat_v4_table.session_id} = $2
    `;
    const updateChatArrayValues = [chatArray, session_id];
    await connection.query(updateChatArrayQuery, updateChatArrayValues);

    res.send({ status: "success", message: "Chart name updated successfully" });
  } catch (error) {
    console.error("Error updating chart:", error);
    res.status(500).send({ message: "Error updating chart" });
  }
};
export const updateChartType = async (req, res) => {
  const {
    chartName,
    x_axis,
    y_axis,
    value,
    grids,
    color,
    type,
    query_id,
    data,
    session_id,
  } = req.body;

  if (!session_id) {
    return res.status(400).send({ message: 'session_id is required' });
  }

  try {
    // Check if the query_id exists in the reports_table
    const checkQueryIdExistsQuery = `
      SELECT COUNT(*) AS count
      FROM ${reports_table.schemaTableName}
      WHERE ${reports_table.query_id} = $1;
    `;
    const checkQueryIdExistsValues = [query_id];
    const queryIdExistsResult = await connection.query(checkQueryIdExistsQuery, checkQueryIdExistsValues);

    const queryIdExists = parseInt(queryIdExistsResult.rows[0].count, 10) > 0;

    if (queryIdExists) {
      // Update the existing record
      const updateReportsTableQuery = `
        UPDATE ${reports_table.schemaTableName}
        SET name = $1,
            x_axis = $2,
            y_axis = $3,
            show_values = $4,
            show_grid = $5,
            chart_color = $6,
            chart_data = $7,
            chart_type = $8
        WHERE ${reports_table.query_id} = $9;
      `;

      const updateReportsTableValues = [
        chartName,
        x_axis,
        y_axis,
        value,
        grids,
        color,
        data,
        type,
        query_id
      ];

      await connection.query(updateReportsTableQuery, updateReportsTableValues);
    } else {
      // Insert a new record if query_id does not exist
      const insertReportsTableQuery = `
        INSERT INTO ${reports_table.schemaTableName} 
        (name, x_axis, y_axis, show_values, show_grid, chart_color, chart_data, chart_type, query_id, session_id)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10);
      `;

      const insertReportsTableValues = [
        chartName,
        x_axis,
        y_axis,
        value,
        grids,
        color,
        data,
        type,
        query_id,
        session_id
      ];

      await connection.query(insertReportsTableQuery, insertReportsTableValues);
    }

    const fetchChatArrayQuery = `
      SELECT chat_array
      FROM ${chat_v4_table.schemaTableName}
      WHERE ${chat_v4_table.session_id} = $1
    `;
    const fetchChatArrayValues = [session_id];
    const fetchChatArrayResult = await connection.query(fetchChatArrayQuery, fetchChatArrayValues);

    if (fetchChatArrayResult.rows.length === 0) {
      return res.status(404).send({ status: "error", message: "Session not found" });
    }

    let chatArray = fetchChatArrayResult.rows[0].chat_array;
    if (!chatArray) {
      return res.status(404).send({
        status: "error",
        message: "chatArray is null or undefined"
      });
    }

    const queryIndex = chatArray.findIndex((item) => item.query_id === query_id);
    if (queryIndex === -1) {
      return res.status(404).send({
        status: "error",
        message: "Query ID not found in chat array"
      });
    }

    chatArray[queryIndex] = {
      ...chatArray[queryIndex],
      chart_type: type,
      x_Axis: x_axis,
      y_Axis: y_axis,
      chartTitle: chartName,
      showValues: value,
      showGrid: grids,
      color: color,
      pythonCode: data
    };

    const updateChatArrayQuery = `
      UPDATE ${chat_v4_table.schemaTableName}
      SET chat_array = $1
      WHERE ${chat_v4_table.session_id} = $2
    `;
    const updateChatArrayValues = [chatArray, session_id];
    await connection.query(updateChatArrayQuery, updateChatArrayValues);

    res.send({ status: "success", message: "Chart type updated successfully" });
  } catch (error) {
    console.error("Error updating chart:", error);
    res.status(500).send({ message: "Error updating chart" });
  }
};

export const getColumns = async (req, res) => {
  const { schema_name, tableName } = req.body
  var data = {
    schema_name: schema_name,
    table_name: tableName ?? ""
  }
  try {
    const config = {
      method: 'POST',
      // url: 'https://vnkydux67yubond24hwrts44vu0cqovw.lambda-url.us-east-1.on.aws/object-columns',
      url: 'http://3.236.218.40:8012/object-columns',
      data: data,
      headers: {
        'accept': 'application/json',
        'token': 'Vr7pXhLbR6wA3yZuQ2eF',
        'Content-Type': 'application/json'
      },
    };

    const response = await axios.request(config);

    const responseData = response.data;

    res.status(200).json(responseData);
  } catch (error) {
    console.log(error, "++++++++++++++++");
    res.send({ status: 'error', error: error, message: 'Server down, please try after sometime' });
  }
};

async function addColumnsAndInsertData(destinationTable, sourceQuery, columnsToInsertObj) {
  try {
    // Using Object.values() to get an array of the object's values, then flattening them into a single array
    const columnsToInsert = Object.values(columnsToInsertObj).flat();

    // Start a transaction
    await connection.query('BEGIN');

    // Step 1: Create a temp table with new columns
    const tempMergeTable = `dev.merge_temp_${Date.now()}`; // Dynamic temp table name
    const createTempMergeQuery = `
      CREATE TABLE ${tempMergeTable} AS 
      (${sourceQuery});  -- Use the provided source query
    `;
    await connection.query(createTempMergeQuery);

    // Step 2: Create a temp table from the destination table (insighttables.temp_...)
    const tempDestinationTable = `insighttables.temp_table_${destinationTable.split('new_table_').pop()}`; // Generating temp table dynamically
    const createTempDestinationQuery = `
      CREATE TABLE ${tempDestinationTable} AS 
      (SELECT * FROM ${destinationTable});
    `;
    await connection.query(createTempDestinationQuery);

    // Step 3: Drop the original destination table
    const dropDestinationTableQuery = `DROP TABLE ${destinationTable};`;
    await connection.query(dropDestinationTableQuery);

    // Step 4: Create the new destination table with the selected columns (joining the temp tables)
    const newColumns = columnsToInsert.map(column => `t.${column}`).join(', '); // Dynamically insert the new columns

    const createNewDestinationQuery = `
      CREATE TABLE ${destinationTable} AS 
      (SELECT c.*, ${newColumns} 
      FROM ${tempDestinationTable} AS c 
      JOIN ${tempMergeTable} AS t ON c.id = t.id);
    `;
    await connection.query(createNewDestinationQuery);

    // Step 5: Drop the temporary tables
    const dropTempTablesQuery = `
      DROP TABLE ${tempDestinationTable}; 
      DROP TABLE ${tempMergeTable};
    `;
    await connection.query(dropTempTablesQuery);

    // Commit transaction
    await connection.query('COMMIT');

    console.log(`Columns successfully added and data merged into ${destinationTable}`);
  } catch (error) {
    // Rollback in case of error
    await connection.query('ROLLBACK');
    console.error('Error while adding columns and merging data:', error);
    throw error;
  }
}

export const addColumns = async (req, res) => {
  const { columns, master_schema_name, chat_table } = req.body
  const updatedColumns = Object.entries(columns).reduce((acc, [table, cols]) => {
    acc[table] = ['id', ...cols];
    return acc;
  }, {});

  var data = {
    input_columns: {
      columns: updatedColumns
    },
    input_master_schema: master_schema_name,
    input_chat_table: chat_table.includes('.') ? chat_table.split('.')[1] : chat_table,
    input_chat_table_schema: "insighttables"
  }
  try {
    const config = {
      method: 'POST',
      url: 'http://3.236.218.40:8012/chat-table',
      data: data,
      headers: {
        'accept': 'application/json',
        'token': 'Vr7pXhLbR6wA3yZuQ2eF',
        'Content-Type': 'application/json'
      },
    };

    const response = await axios.request(config);

    const responseData = response.data;

    if (responseData) {
      await addColumnsAndInsertData(chat_table, responseData, columns)
    }

    res.status(200).json(responseData);
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: 'error', error: error, message: 'Server down, please try after sometime' });
  }
};

export const liveTable = async (req, res) => {
  const { organisation_id, agent_id } = req.body;

  try {
    const query = `
  SELECT * FROM ${fleads_table.schemaTableName} 
  WHERE tenantid = $1 
    AND agent_id = $2;
`;
    const value = [organisation_id, agent_id];

    const result = await connection.query(query, value);

    if (result.rows.length > 0) {
      // Map rows to key-value pairs format
      const data = result.rows.map(row => {
        const rowData = {};
        Object.keys(row).forEach(key => {
          rowData[key] = row[key];
        });
        return rowData;
      });

      res.json({ status: 'success', data: data });
    } else {
      res.json({ status: 'success', data: [] });
    }
  } catch (error) {
    console.error('Error displaying table:', error);
    res.status(500).json({ status: 'error', message: 'Error displaying table' });
  }
};
export const getCredits = async (req, res) => {
  const { organisation_id } = req.body;

  try {
    const query = `
      SELECT COUNT(*) AS record_count 
      FROM ${fleads_table.schemaTableName} 
      WHERE tenantid = $1;
    `;
    const values = [organisation_id];

    const result = await connection.query(query, values);
    const count = result.rows[0].record_count;

    res.status(200).json({ status: 'success', credits: count });
  } catch (error) {
    console.error('Error getting record count:', error);
    res.status(500).json({ status: 'error', message: 'Error getting record count' });
  }
};

export const enrichColumns = async (req, res) => {
  const { records, account_fields_to_enrich, people_fields_to_enrich, entity_type, query_id } = req.body;
  const tableName = `insighttables.new_table_${query_id.replace(/-/g, '_')}`;
  const excludedKeys = ['session_id', 'user_email', 'query_id'];

  //slect * from table_name where s_no in ("1", "2")
  /**
   * enrichment que table > 
   * jobId, sql_table(recoreds sql),total records count,  batch count , complted batches , status ,
   * 
   * 001,select * from table_name where s_no in ("1", "2"), 500, 50, 0, processing
   */

  try {
    let responseData;

    if (entity_type === 'account') {
      // Transform account_fields_to_enrich into an object
      let accountFields = {};
      account_fields_to_enrich.forEach(field => {
        accountFields[field] = true;
      });

      const data = {
        records: records,
        update: true,
        columns_to_drop: [],
        account_fields_to_enrich: accountFields
      };

      const config = {
        method: 'POST',
        url: 'http://3.236.218.40:8012/v1/company/enrich',
        data: data,
        headers: {
          accept: 'application/json',
          'api-key': req.apiKey,
          'Content-Type': 'application/json'
        }
      };

      const response = await axios.request(config);
      responseData = response.data;
    } else if (entity_type === 'people') {
      // Transform records for people enrichment
      const contacts = records.map(record => ({
        first_name: record.first_name || "",
        last_name: record.last_name || "",
        company_name: record.company_name || "",
        company_website: record.company_website || "",
        email: record.email || "",
        linkedin_url: record.linkedin_url || "",
        s_no: record.s_no // Keep s_no for database updates
      }));

      const config = {
        method: 'POST',
        url: 'http://3.236.218.40:8012/v2.1/contact/enrich',
        data: { contacts },
        headers: {
          accept: 'application/json',
          'api-key': req.apiKey,
          'Content-Type': 'application/json'
        }
      };

      const findLastCompany = (posHistory) => {
        if (!posHistory || posHistory.length === 0) {
          return {
            last_company: '',
            last_title: ''
          };
        }
      
        // Sort positions by end date (most recent first)
        const sortedPositions = [...posHistory].sort((a, b) => {
          // If either position has null end date, handle accordingly
          if (!a.startEndDate.end) return -1;  // a is current position
          if (!b.startEndDate.end) return 1;   // b is current position
          
          // Compare by year first
          if (a.startEndDate.end.year !== b.startEndDate.end.year) {
            return b.startEndDate.end.year - a.startEndDate.end.year;
          }
          // If same year, compare by month
          return b.startEndDate.end.month - a.startEndDate.end.month;
        });
      
        // Return second position (the one before most recent)
        if (sortedPositions.length > 1) {
          const lastCompany = sortedPositions[1];
          return {
            last_company: lastCompany.companyName,
            last_title: lastCompany.title
          };
        }
      
        return {
          last_company: '',
          last_title: ''
        };
      };

      const getSkills = (skills) => {
        // Handle null, undefined, and non-array inputs
        if (!Array.isArray(skills)) {
          return '';
        }
      
        // Filter out any null/undefined/empty values from the array
        const validSkills = skills.filter(skill => skill && typeof skill === 'string' && skill.trim() !== '');
      
        // Handle empty array after filtering
        if (validSkills.length === 0) {
          return '';
        }
      
        // Use slice instead of splice to avoid mutating the original array
        // Also trim each skill to remove extra whitespace
        return validSkills
          .slice(0, 5)
          .map(skill => skill.trim())
          .join(', ');
      };

      const getLanguages = (languages) => {
        // Handle null, undefined, and non-array inputs
        if (!Array.isArray(languages)) {
          return '';
        }
      
        // Filter out any null/undefined/empty values from the array
        const validLanguages = languages.filter(language => language && typeof language === 'string' && language.trim() !== '');
      
        // Handle empty array after filtering
        if (validLanguages.length === 0) {
          return '';
        }
      
        // Use slice instead of splice to avoid mutating the original array
        // Also trim each language to remove extra whitespace
        return validLanguages
          .map(skill => skill.trim())
          .join(', ');
      };

      const getCertificates = (certificates) => {
        // Handle null, undefined, and non-array inputs
        if (!Array.isArray(certificates)) {
          return '';
        }
      
        // Filter out any null/undefined/empty values from the array
        const validCertificates = certificates.filter(certificate => certificate && typeof certificate === 'string' && certificate.trim() !== '');
      
        // Handle empty array after filtering
        if (validCertificates.length === 0) {
          return '';
        }
      
        // Use slice instead of splice to avoid mutating the original array
        // Also trim each certificate to remove extra whitespace
        return validCertificates
          .slice(0, 5)
          .map(skill => skill.trim())
          .join(', ');
      };

      const response = await axios.request(config);
      // Transform the response to match our expected format
      responseData = response.data.map((item, index) => {
        const { input } = item[0];
        let output = item[1]?.output;
        let {last_company, last_title} = findLastCompany(output?.positions?.positionHistory)
        // Create a mapping of field names to their values
        const fieldMapping = {
          first_name: output?.firstName || input.first_name,
          last_name: output?.lastName || input.last_name,
          job_title: output?.job_title || output?.headline,
          location: output?.location,
          description: output?.description,
          linkedin_url: output?.linkedInUrl,
          company_name: output?.company || input.company,
          present_company_since: output?.tenure?.start?.month && output?.tenure?.start?.year ? `${output?.tenure?.start?.month}/${output?.tenure?.start?.year}`: '',
          last_company: last_company,
          last_title: last_title,
          followerCount: output?.followerCount,
          skills: getSkills(output?.skills),
          language: getLanguages(output?.language),
          certificate: getCertificates(output?.certifications?.certificationHistory.map(x => x?.name))
        };

        // Only include fields that were requested in people_fields_to_enrich
        const enrichedData = { s_no: contacts[index].s_no };
        people_fields_to_enrich.forEach(field => {
          if (field in fieldMapping) {
            enrichedData[field] = fieldMapping[field];
          }
        });

        return enrichedData;
      });
    } else {
      throw new Error('Invalid entity type');
    }

      // Check and add new columns only for requested fields
      const firstRecord = responseData[0];
      const { s_no, ...rest } = firstRecord;
      const columnsToCheck = Object.keys(rest).filter(key => !excludedKeys.includes(key));

      for (const column of columnsToCheck) {
        const checkColumnQuery = `
          SELECT column_name 
          FROM information_schema.columns 
          WHERE table_name = $1 AND column_name = $2
        `;
        const columnExists = await connection.query(checkColumnQuery, [tableName.split('.')[1], column]);

        if (columnExists.rows.length === 0) {
          try {
            const addColumnQuery = `ALTER TABLE ${tableName} ADD COLUMN ${column} VARCHAR`;
            await connection.query(addColumnQuery);
          } catch (alterError) {
            console.warn(`Error adding column "${column}":`, alterError.message);
          }
        }
      }

      // Update records
      await connection.query('BEGIN');

      for (const record of responseData) {
        const { s_no, ...rest } = record;
        const fieldsToUpdate = Object.entries(rest).filter(([column]) => !excludedKeys.includes(column));

        for (const [column, value] of fieldsToUpdate) {
          const updateQuery = `UPDATE ${tableName} SET ${column} = $1 WHERE s_no = $2`;
          await connection.query(updateQuery, [value, s_no]);
        }
      }

      await connection.query('COMMIT');
   

    res.status(200).json({ status: 'success', data: responseData });
  } catch (error) {
    await connection.query('ROLLBACK');
    console.error(error);
    res.status(500).json({ 
      status: 'error', 
      error: error.message, 
      message: 'Server down, please try after sometime' 
    });
  }
};

export const bulkEnrich = async (req, res) => {
  try {
    let { responseData } = req.body;

    // If responseData is a string, parse it to JSON
    if (typeof responseData === 'string') {
      try {
        console.log(responseData, "This is responseData");

        responseData = JSON.parse(responseData);
      } catch (parseError) {
        console.log(parseError, "error")
        return res.status(400).json({
          status: 'error',
          message: 'Invalid JSON format for responseData',
        });
      }
    }

    // Check if responseData is an array
    if (!Array.isArray(responseData)) {
      return res.status(400).json({
        status: 'error',
        message: 'responseData should be an array',
      });
    }

    // Define the required keys
    const requiredKeys = ['session_id', 'user_email', 'query_id'];

    // Check if all records in responseData contain the required keys
    const hasRequiredKeys = responseData.every(record =>
      requiredKeys.every(key => key in record)
    );

    if (!hasRequiredKeys) {
      return res.status(400).json({
        status: 'error',
        message: 'Missing required keys: session_id, user_email, query_id in responseData',
      });
    }

    const { session_id, user_email, query_id } = responseData[0];
    const tableName = `insighttables.new_table_${query_id.replace(/-/g, '_')}`;

    // Proceed if responseData length is greater than 50
    if (responseData.length > 50) {
      console.log("Processing more than 50 records...");

      try {
        console.log(responseData, "------------------------");

        const firstRecord = responseData[0];
        const { s_no, ...rest } = firstRecord;

        const columnsToCheck = Object.keys(rest).filter(key => !requiredKeys.includes(key));

        for (const column of columnsToCheck) {
          const checkColumnQuery = `
            SELECT column_name 
            FROM information_schema.columns 
            WHERE table_name = $1 AND column_name = $2
          `;
          const columnExists = await connection.query(checkColumnQuery, [tableName, column]);

          if (columnExists.rows.length === 0) {
            try {
              const addColumnQuery = `ALTER TABLE ${tableName} ADD COLUMN ${column} VARCHAR`;
              await connection.query(addColumnQuery);
            } catch (alterError) {
              console.warn(`Error adding column "${column}":`, alterError.message);
            }
          }
        }

        await connection.query('BEGIN');

        for (const record of responseData) {
          const { s_no, ...rest } = record;

          const fieldsToUpdate = Object.entries(rest).filter(([column]) => !requiredKeys.includes(column));

          for (const [column, value] of fieldsToUpdate) {
            const updateQuery = `UPDATE ${tableName} SET ${column} = $1 WHERE s_no = $2`;
            console.log(updateQuery, "561");

            await connection.query(updateQuery, [value, s_no]);
          }
        }

        let columnsNumber = 0;

        {
          const {session_id, user_email, query_id, s_no, ...others} = firstRecord;
          columnNamesToBeEntriched = Object.keys(others).length
        }

        await connection.query('COMMIT');
        res.status(200).json({ status: 'success', data: responseData });
        sendEnrichEmail(user_email, session_id, columnsNumber, responseData.length);
      } catch (error) {
        await connection.query('ROLLBACK');
        console.error(error);
        res.status(500).json({ status: 'error', error: error.message, message: 'Server down, please try after sometime' });
      }
    }
    else {
      return res.status(400).json({
        status: 'error',
        message: 'Please send more than 50 records',
      });
    }
  } catch (err) {
    console.error("Unexpected error:", err);
    res.status(500).json({
      status: 'error',
      message: 'An unexpected error occurred',
      error: err.message,
    });
  }
};

export const validate = async (req, res) => {
  const { records, query_id } = req.body;

  // Construct the table name based on query_id
  const tableName = `insighttables.new_table_${query_id.replace(/-/g, '_')}`;

  const data = {
    records: records
  };
  const apiKey = req.apiKey
  try {
    const config = {
      method: 'POST',
      url: 'http://3.236.218.40:8012/v1/formula/account-records-qc',
      data: data,
      headers: {
        accept: 'application/json',
        'api-key': apiKey,
        'Content-Type': 'application/json'
      }
    };

    const response = await axios.request(config);
    const responseData = response.data;
    console.log(responseData, "------------------------");
      const excludedKeys = ['session_id', 'user_email', 'query_id'];

      // Check column existence only once using the first record's keys
      const firstRecord = responseData[0];
      const { s_no, ...rest } = firstRecord; // Extract keys without s_no

      // Filter out the excluded keys
      const columnsToCheck = Object.keys(rest).filter(key => !excludedKeys.includes(key));

      for (const column of columnsToCheck) {
        const checkColumnQuery = `
          SELECT column_name 
          FROM information_schema.columns 
          WHERE table_name = $1 AND column_name = $2
        `;
        const columnExists = await connection.query(checkColumnQuery, [tableName, column]);

        if (columnExists.rows.length === 0) {
          try {
            const addColumnQuery = `ALTER TABLE ${tableName} ADD COLUMN ${column} VARCHAR`;
            await connection.query(addColumnQuery);
          } catch (alterError) {
            // Log the error and continue; this might happen if multiple requests try to add the same column simultaneously
            console.warn(`Error adding column "${column}":`, alterError.message);
          }
        }
      }

      // Now start a transaction to update the table with the new values
      await connection.query('BEGIN');

      for (const record of responseData) {
        const { s_no, ...rest } = record;

        const fieldsToUpdate = Object.entries(rest).filter(([column]) => !excludedKeys.includes(column));

        for (const [column, value] of fieldsToUpdate) {
          const updateQuery = `UPDATE ${tableName} SET ${column} = $1 WHERE s_no = $2`;
          console.log(updateQuery, "561");
          const updateQueryRes = await connection.query(updateQuery, [value, s_no]);
        }
      }

      await connection.query('COMMIT');
    res.status(200).json({ status: 'success', data: responseData });
    // sendEnrichEmail('rohan@icustomer.ai', session_id)
  } catch (error) {
    await connection.query('ROLLBACK');
    console.error(error);
    res.status(500).json({ status: 'error', error: error.message, message: 'Server down, please try after sometime' });
  }
};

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
export async function generateEnrichmentTemplate(receiverEmails, session_id, columnsNumber, dataRows) {
  const userName = formatNameFromEmail(receiverEmails);
  try {
    const templateSource = await fs.readFile('emailTemplates/enrichmentTemplate.hbs', 'utf8');
    const template = Handlebars.compile(templateSource);
    const emailContent = template({
      userName: userName,
      logoUrl: emailImgLink,
      app: `https://app.gtmcopilot.com/assistant?session_id=${session_id}`,
      columnsNumber: columnsNumber,
      dataRows: dataRows
    });

    return emailContent;
  } catch (error) {
    console.error('Error reading or compiling email template:', error);
    throw error;
  }
}
async function sendEnrichEmail(receiverEmails, session_id, columnsNumber, dataRows) {
  const fromEmail = 'noreply@gtmcopilot.com';
  const toEmail = receiverEmails;
  var mailData = {};
  const enrichTemplate = await generateEnrichmentTemplate(receiverEmails, session_id, columnsNumber, dataRows);
  var mailData = {
    from: fromEmail,
    to: toEmail,
    bcc: ["jiten@icustomer.ai", "rohan@icustomer.ai", "david@icustomer.ai"],
    subject: "We've enriched your data!",
    text: "Hey, your enriched data is ready, please have a look in below link.",
    html: enrichTemplate
  }
  console.log('newMailData built successfully', mailData);
  console.log('sending email')
  return sendEmail(mailData);
}
export async function generateSignalsTemplate(receiverEmails) {
  const userName = formatNameFromEmail(receiverEmails);
  try {
    const templateSource = await fs.readFile('emailTemplates/signalsTemplate.hbs', 'utf8');
    const template = Handlebars.compile(templateSource);
    const emailContent = template({
      userName: userName,
      logoUrl: emailImgLink,
      app: `https://app.gtmcopilot.com/audiences`,
    });

    return emailContent;
  } catch (error) {
    console.error('Error reading or compiling email template:', error);
    throw error;
  }
}
async function sendSignalsEmail(receiverEmails) {
  const fromEmail = 'noreply@gtmcopilot.com';
  const toEmail = receiverEmails;
  var mailData = {};
  const enrichTemplate = await generateSignalsTemplate(receiverEmails);
  var mailData = {
    from: fromEmail,
    to: toEmail,
    bcc: ["jiten@icustomer.ai", "rohan@icustomer.ai", "david@icustomer.ai"],
    subject: "Signals Update!",
    text: "Hey, your signals are ready for the audience, please have a look in below link.",
    html: enrichTemplate
  }
  console.log('newMailData built successfully', mailData);
  console.log('sending email')
  return sendEmail(mailData);
}

export const cleanAndNormalizeData = async (req, res) => {
  const { data, mappings, entity, query_id } = req.body;
  const tableName = `insighttables.new_table_${query_id.replace(/-/g, '_')}`;

  try {
    if (entity === 'account') {
      // Prepare data for account name standardization
      const accountNameRequests = data.map((row, index) => ({
        index_num: index,
        input_account_name: row[mappings['Account Name']]
      }));

      // Process both account names and websites
      const results = [];
      
      // Call account name standardization API
      const accountResponse = await axios.request({
        method: 'POST',
        url: 'http://3.236.218.40:8004/accountStandardization/accountNames',
        headers: {
          'accept': 'application/json',
          'token': 'j23hDk5R8L9s7pG2W0qRt4EeF1ySvP',
          'Content-Type': 'application/json'
        },
        data: accountNameRequests
      });
      
      // Process websites if Website field is mapped
      let websiteResults = [];
      if (mappings['Website']) {
        try {
          const websiteRequests = data.map((row, index) => ({
            index_num: index,
            input_website_name: row[mappings['Website']]
          }));

          const websiteResponse = await axios.request({
            method: 'POST',
            url: 'http://3.236.218.40:8004/websiteValidator/websites',
            headers: {
              'accept': 'application/json',
              'token': 'j23hDk5R8L9s7pG2W0qRt4EeF1ySvP',
              'Content-Type': 'application/json'
            },
            data: websiteRequests
          });
          websiteResults = websiteResponse.data;
        } catch (error) {
          console.error('Error processing websites:', error);
          // If bulk API fails, create error results for all websites
          websiteResults = data.map((row, index) => ({
            index_num: index,
            input_website_name: row[mappings['Website']],
            output_website_name: row[mappings['Website']],
            output_website_validator_status: 'Error',
            output_website_validator_comments: error.message
          }));
        }
      }

      // Start transaction to update the table
      await connection.query('BEGIN');

      // Update account names and websites in the table
      for (const result of accountResponse.data) {
        const updateFields = [];
        const updateValues = [];
        let valueIndex = 1;

        // Add account name fields
        updateFields.push(`${mappings['Account Name']} = $${valueIndex}`);
        updateValues.push(result.output_account_name);
        valueIndex++;

        // updateFields.push(`account_standardization_status = $${valueIndex}`);
        // updateValues.push(result.output_account_name_standardiser_status);
        // valueIndex++;

        // updateFields.push(`account_standardization_comments = $${valueIndex}`);
        // updateValues.push(result.output_account_name_standardiser_comments);
        // valueIndex++;

        // Add website fields if present
        const websiteResult = websiteResults.find(w => w.index_num === result.index_num);
        if (websiteResult) {
          updateFields.push(`${mappings['Website']} = $${valueIndex}`);
          updateValues.push(websiteResult.output_website_name);
          valueIndex++;

        //   updateFields.push(`website_standardization_status = $${valueIndex}`);
        //   updateValues.push(websiteResult.output_website_validator_status);
        //   valueIndex++;

        //   updateFields.push(`website_standardization_comments = $${valueIndex}`);
        //   updateValues.push(websiteResult.output_website_validator_comments);
        //   valueIndex++;
        }

        // Add s_no to values
        updateValues.push(result.index_num + 1); // s_no is 1-based

        const updateQuery = `
          UPDATE ${tableName} 
          SET ${updateFields.join(', ')}
          WHERE s_no = $${valueIndex}
        `;
        
        await connection.query(updateQuery, updateValues);

        // Add to results for display
        results.push({
          ...result,
          ...(websiteResult || {})
        });
      }

      await connection.query('COMMIT');
      
      res.status(200).json({ 
        status: 'success', 
        data: results,
        message: 'Data cleaned and normalized successfully'
      });
    } else {
      res.status(400).json({ 
        status: 'error', 
        message: 'Unsupported entity type' 
      });
    }
  } catch (error) {
    await connection.query('ROLLBACK');
    console.error('Error in clean and normalize:', error);
    res.status(500).json({ 
      status: 'error', 
      message: 'Error processing clean and normalize request',
      error: error.message 
    });
  }
};

export const signalEmailAPI = async (req, res) => {
  const { receiverEmails } = req.body;
  try {
      sendSignalsEmail(receiverEmails)
      res.json({ status: 'success', data: data });
  } catch (error) {
    console.error('Error Sending Signals Email', error);
    res.status(500).json({ status: 'error', message: 'Error sending email' });
  }
};
// Needs Revisit!
// Helper functions for cleaning
const cleanName = (name) => {
  if (!name) return '';
  
  // Trim whitespace and convert to string
  name = String(name).trim();
  
  // If name is all special characters, return empty string
  if (!/[a-zA-Z]/.test(name)) return '';
  
  // Remove numbers and special characters
  name = name.replace(/[^a-zA-Z\s-]/g, '');
  
  // Remove multiple consecutive letters (more than 2)
  name = name.replace(/([a-zA-Z])\1{2,}/g, '$1$1');
  
  // Remove extra spaces
  name = name.replace(/\s+/g, ' ');
  
  // Capitalize first letter of each word
  name = name.toLowerCase().replace(/(?:^|\s|-)\S/g, x => x.toUpperCase());
  
  // Final trim in case of leading/trailing spaces
  name = name.trim();
  
  return name || '';
};

const cleanEmail = (email) => {
  if (!email) return '';
  
  // Trim whitespace and convert to string
  email = String(email).trim();
  
  // Remove special characters from start and end
  email = email.replace(/^[^a-zA-Z0-9]+|[^a-zA-Z0-9]+$/g, '');
  
  // Split on @ to handle local and domain parts separately
  let parts = email.split('@');
  
  if (parts.length < 2) {
    return ''; // Invalid email without @
  }
  
  // For multiple @, take everything before the last @ as local part
  // and everything after as domain part
  const domainPart = parts.pop(); // Get the last part (domain)
  const localPart = parts.join(''); // Join all remaining parts
  
  // Clean local part: allow alphanumeric, dots, underscores, hyphens
  let cleanedLocalPart = localPart.replace(/[^\w.-]/g, '')
    // Remove consecutive dots
    .replace(/\.{2,}/g, '.')
    // Remove dots at start/end
    .replace(/^\.+|\.+$/g, '');
  
  // Clean domain part: allow alphanumeric, dots, hyphens
  let cleanedDomainPart = domainPart.replace(/[^\w.-]/g, '')
    // Remove consecutive dots
    .replace(/\.{2,}/g, '.')
    // Remove dots at start/end
    .replace(/^\.+|\.+$/g, '');
  
  // Validate domain has at least one dot and valid TLD
  const domainParts = cleanedDomainPart.split('.');
  if (domainParts.length < 2 || !domainParts[domainParts.length - 1]) {
    return '';
  }
  
  // Reconstruct email only if both parts are valid
  if (cleanedLocalPart && cleanedDomainPart) {
    const cleanedEmail = `${cleanedLocalPart}@${cleanedDomainPart}`;
    
    // Final validation: check basic email format
    const emailRegex = /^[a-zA-Z0-9](?:[a-zA-Z0-9._-]*[a-zA-Z0-9])?@[a-zA-Z0-9](?:[a-zA-Z0-9.-]*[a-zA-Z0-9])?$/;
    return emailRegex.test(cleanedEmail) ? cleanedEmail : '';
  }
  
  return '';
};

export const peopleCleanAndNormalizeData = async (req, res) => {
  const { data, mappings, query_id } = req.body;
  const tableName = `insighttables.new_table_${query_id.replace(/-/g, '_')}`;

  try {
    const results = [];
    await connection.query('BEGIN');

    try {
      // Process each record
      for (let i = 0; i < data.length; i++) {
        const row = data[i];
        const updateFields = [];
        const updateValues = [];
        let valueIndex = 1;
        const result = { index_num: i };

        // Clean first name if mapped
        if (mappings['First Name']) {
          const originalFirstName = row[mappings['First Name']];
          const cleanedFirstName = cleanName(originalFirstName);
          
          updateFields.push(`${mappings['First Name']} = $${valueIndex}`);
          updateValues.push(cleanedFirstName);
          valueIndex++;

          result.input_first_name = originalFirstName;
          result.output_first_name = cleanedFirstName;
        }

        // Clean last name if mapped
        if (mappings['Last Name']) {
          const originalLastName = row[mappings['Last Name']];
          const cleanedLastName = cleanName(originalLastName);
          
          updateFields.push(`${mappings['Last Name']} = $${valueIndex}`);
          updateValues.push(cleanedLastName);
          valueIndex++;

          result.input_last_name = originalLastName;
          result.output_last_name = cleanedLastName;
        }

        // Clean email if mapped
        if (mappings['Email']) {
          const originalEmail = row[mappings['Email']];
          const cleanedEmail = cleanEmail(originalEmail);
          
          updateFields.push(`${mappings['Email']} = $${valueIndex}`);
          updateValues.push(cleanedEmail);
          valueIndex++;

          result.input_email = originalEmail;
          result.output_email = cleanedEmail;
        }

        // Add s_no to values for the WHERE clause
        updateValues.push(i + 1); // s_no is 1-based

        if (updateFields.length > 0) {
          const updateQuery = `
            UPDATE ${tableName} 
            SET ${updateFields.join(', ')}
            WHERE s_no = $${valueIndex}
          `;
          await connection.query(updateQuery, updateValues);
        }

        results.push(result);
      }

      await connection.query('COMMIT');
      
      res.status(200).json({ 
        status: 'success', 
        data: results,
        message: 'Data cleaned successfully'
      });
    } catch (error) {
      await connection.query('ROLLBACK');
      throw error;
    }
  } catch (error) {
    console.error('Error in people clean and normalize:', error);
    res.status(500).json({ 
      status: 'error', 
      message: 'Error processing clean request',
      error: error.message 
    });
  }
};

export const getRemainingCredits = async (req, res) => {
  const { user_id } = req.body;

  if (!user_id) {
    return res.status(400).json({
      status: "error",
      message: "user_id is required",
    });
  }

  try {
    const query = `
      SELECT remaining_credits 
      FROM copilot_api.user_auth 
      WHERE user_id = $1
    `;
    const values = [user_id];

    const result = await connection.query(query, values);

    if (result.rows.length > 0) {
      res.status(200).json({
        status: "success",
        credits: result.rows[0].remaining_credits,
      });
    } else {
      res.status(404).json({
        status: "error",
        message: "User not found",
      });
    }
  } catch (error) {
    console.error("Error fetching remaining credits:", error);
    res.status(500).json({
      status: "error",
      message: "Failed to fetch remaining credits",
      error: error.message,
    });
  }
};

export default router;

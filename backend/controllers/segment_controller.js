import { connection } from '../connection/pg.js';
import { isValidSelectQuery } from '../utils/helpers.js';

export const getTechStackValues = async (req, res) => {
  try {
    const { table_id } = req.body;
    
    if (!table_id) {
      return res.status(400).json({
        error: 'Bad Request',
        details: 'table_id is required'
      });
    }

    // Build table name with correct format
    const table_name = "audience_data_" + table_id.replaceAll('-', '_');

    // Query to extract unique tech stack values from the text JSON
    const query = `
      SELECT DISTINCT value
      FROM audience_data.${table_name} t,
      jsonb_array_elements_text(CAST(t.technographic::json->'technographic' AS jsonb)) as value
      WHERE t.technographic IS NOT NULL
      ORDER BY value
    `;

    const result = await connection.query(query);
    const values = result.rows.map(row => row.value);

    res.json({ values });
  } catch (error) {
    console.error('Error in getTechStackValues:', error);
    res.status(500).json({
      error: 'Internal server error',
      details: error.message
    });
  }
};

export const getColumnFilterValues = async (req, res) => {
  try {
    const { table_id, field, page = 1, pageSize = 100, search = '' } = req.body;
    
    if (!table_id || !field) {
      return res.status(400).json({
        error: 'Bad Request',
        details: 'table_id and field are required'
      });
    }

    // Build table name with correct format
    const table_name = "audience_data_" + table_id.replaceAll('-', '_');

    // If it's technographic or signals field, use optimized query with pagination
    if (field === 'technographic' || field === 'signal_score' || field === 'relevance_signals_signals') {
      // Build query based on field type
      const query = field === 'technographic' 
        ? `
          WITH signal_values AS (
            SELECT DISTINCT value
            FROM audience_data.${table_name} t,
            jsonb_array_elements_text(CAST(technographic::json->'technographic' AS jsonb)) as value
            WHERE technographic IS NOT NULL
              AND ($1 = '' OR value ILIKE $2)
          ),
          total_count AS (
            SELECT COUNT(*) as count FROM signal_values
          ),
          paginated_values AS (
            SELECT value
            FROM signal_values
            ORDER BY value
            LIMIT $3 OFFSET $4
          )
          SELECT 
            (SELECT count FROM total_count) as total_count,
            ARRAY_AGG(value ORDER BY value) as values
          FROM paginated_values;
        `
        : `
          WITH signal_values AS (
            SELECT DISTINCT value
            FROM audience_data.${table_name} t,
            jsonb_array_elements_text(${field}::jsonb) as value
            WHERE ${field} IS NOT NULL
              AND ($1 = '' OR value ILIKE $2)
          ),
        total_count AS (
          SELECT COUNT(*) as count FROM signal_values
        ),
        paginated_values AS (
          SELECT value
          FROM signal_values
          ORDER BY value
          LIMIT $3 OFFSET $4
        )
        SELECT 
          (SELECT count FROM total_count) as total_count,
          ARRAY_AGG(value ORDER BY value) as values
        FROM paginated_values;
      `;

      const offset = (page - 1) * pageSize;
      const searchPattern = `%${search}%`;

      const result = await connection.query(query, [search, searchPattern, pageSize, offset]);

      const totalCount = parseInt(result.rows[0].total_count);
      const values = result.rows[0].values || [];

      return res.json({
        values,
        pagination: {
          page,
          pageSize,
          totalCount,
          totalPages: Math.ceil(totalCount / pageSize),
          hasMore: offset + values.length < totalCount
        }
      });
    }

    // For other fields, use regular query
    const query = `
      SELECT DISTINCT ${field} as value
      FROM audience_data.${table_name}
      WHERE ${field} IS NOT NULL
      ORDER BY ${field}
    `;

    const result = await connection.query(query);
    const values = result.rows.map(row => row.value);

    res.json({ values });
  } catch (error) {
    console.error('Error in getColumnFilterValues:', error);
    res.status(500).json({
      error: 'Internal server error',
      details: error.message
    });
  }
};

export const getSegmentGridData = async (req, res) => {
  try {
    console.log('AG Grid Server Request:', req.body);

    const { startRow = 0, endRow = 100, filterModel = {}, sortModel = [], table_id } = req.body;
    
    if (!table_id) {
      console.error('No table_id provided in request');
      return res.status(400).json({
        error: 'Bad Request',
        details: 'table_id is required'
      });
    }

    // Build table name with correct format
    const table_name = "audience_data_" + table_id.replaceAll('-', '_');
    
    // Log request details
    console.log('Processing AG Grid request:', {
      table_name,
      pagination: { startRow, endRow },
      filters: Object.keys(filterModel).map(key => ({
        field: key,
        ...filterModel[key]
      })),
      sorting: sortModel
    });
    
    // Build the base query with schema
    let query = `SELECT * FROM audience_data.${table_name} WHERE 1=1`;

    // Verify table exists
    try {
      await connection.query(
        'SELECT EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema = $1 AND table_name = $2)',
        ['audience_data', table_name]
      );
    } catch (error) {
      console.error('Table verification error:', error);
      return res.status(404).json({
        error: 'Not Found',
        details: `Table ${table_name} does not exist in schema audience_data`
      });
    }
    const values = [];
    let paramIndex = 1;

    // Apply filters
    if (Object.keys(filterModel).length > 0) {
      Object.entries(filterModel).forEach(([field, filter]) => {        
        if (!filter) return;

        // Get filter type from the column definition
        const filterType = filter.filterType || (field === 'overall_fit' ? 'number' : 'set');
        
        console.log('Processing filter:', { field, filterType, filter });

        // Handle different filter types
        switch (filterType) {
          case 'set':
            if (!filter.values || !Array.isArray(filter.values) || filter.values.length === 0) break;
            
            // For set filters, we use case-insensitive comparison
            // Also handle values that might contain quotes by using ILIKE
            query += ` AND LOWER(${field}::text) = ANY(ARRAY[${filter.values.map((_, i) => `LOWER($${paramIndex + i})`).join(', ')}])`;
            values.push(...filter.values.map(v => v.replace(/^"(.*)"$/, '$1'))); // Remove surrounding quotes if present
            paramIndex += filter.values.length;
            break;

          case 'number':
            switch (filter.type) {
              case 'equals':
                if (filter.filter == null) break;
                query += ` AND ${field}::numeric = $${paramIndex}::numeric`;
                values.push(filter.filter);
                paramIndex++;
                break;
              case 'greaterThan':
                if (filter.filter == null) break;
                query += ` AND ${field}::numeric > $${paramIndex}::numeric`;
                values.push(filter.filter);
                paramIndex++;
                break;
              case 'lessThan':
                if (filter.filter == null) break;
                query += ` AND ${field}::numeric < $${paramIndex}::numeric`;
                values.push(filter.filter);
                paramIndex++;
                break;
              case 'inRange':
                if (filter.filter != null) {
                  query += ` AND ${field}::numeric >= $${paramIndex}::numeric`;
                  values.push(filter.filter);
                  paramIndex++;
                }
                if (filter.filterTo != null) {
                  query += ` AND ${field}::numeric <= $${paramIndex}::numeric`;
                  values.push(filter.filterTo);
                  paramIndex++;
                }
                break;
            }
            break;

          case 'tech':
            if (filter.values?.length > 0) {
              // Use array containment to check if all selected values are in the technographic array
              const techValues = filter.values.map(v => v.replace(/^"(.*)"$/, '$1')); // Remove surrounding quotes if present
              query += ` AND (
                SELECT array_agg(value)
                FROM jsonb_array_elements_text(CAST(technographic::json->'technographic' AS jsonb)) AS value
              ) @> $${paramIndex}::text[]`;
              values.push(techValues);
              paramIndex++;
              console.log('Tech filter:', { techValues, query });
            }
            break;

          case 'signals':
            if (filter.values?.length > 0) {
              // Use jsonb containment operator for efficient array matching
              const signalValues = filter.values.map(v => v.replace(/^"(.*)"$/, '$1')); // Remove surrounding quotes if present
              query += ` AND ${field}::jsonb @> $${paramIndex}::jsonb`;
              values.push(JSON.stringify(signalValues));
              paramIndex++;
              console.log('Signals filter:', { field, signalValues, query });
            }
            break;

          default:
            console.warn('Unsupported filter type:', filterType);
        }
      });
    }

    // Apply sorting with NULLS LAST
    if (sortModel.length > 0) {
      console.log('Applying sort:', sortModel);
      query += ' ORDER BY';
      sortModel.forEach((sort, index) => {
        const direction = sort.sort.toUpperCase();
        query += ` ${sort.colId} ${direction} NULLS ${direction === 'DESC' ? 'LAST' : 'FIRST'}`;
        if (index < sortModel.length - 1) query += ',';
      });
    } else {
      // Default sorting to ensure consistent results
      query += ' ORDER BY account_name ASC NULLS LAST';
    }

    // Execute count query and data query in parallel
    const [countResult, dataResult] = await Promise.all([
      // Get total count
      connection.query(`SELECT COUNT(*) FROM (${query}) AS filtered_count`, values),
      
      // Get paginated data
      connection.query(
        `${query} LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`,
        [...values, endRow - startRow, startRow]
      )
    ]);

    const totalCount = parseInt(countResult.rows[0].count);
    const rows = dataResult.rows;

    // Log query results
    console.log('Query Results:', {
      query,
      values,
      totalCount,
      returnedRows: rows.length,
      firstRow: rows[0],
      timing: {
        startRow,
        endRow,
        hasMore: rows.length === (endRow - startRow)
      }
    });

    // Format and send response
    const response = {
      rows,                                        // Row data
      lastRow: totalCount,      // Last row index for current block
      totalCount,                                  // Total available records
      pageSize: endRow - startRow,                // Current page size
      currentPage: Math.floor(startRow / (endRow - startRow)) + 1  // Current page number
    };

    res.json(response);
  } catch (error) {
    console.error('Error in getSegmentGridData:', {
      error: error.message,
      stack: error.stack,
      code: error.code
    });

    // Handle specific PostgreSQL errors
    if (error.code === '42P01') {
      return res.status(404).json({
        error: 'Not Found',
        details: 'Table does not exist'
      });
    } else if (error.code === '42703') {
      return res.status(400).json({
        error: 'Bad Request',
        details: 'Invalid column name in filter or sort'
      });
    }

    res.status(500).json({
      error: 'Internal server error',
      details: error.message,
      code: error.code
    });
  }
};

export const getSegmentFilerCriteria = async (req, res) => {
  const { payload: sqlQuery, table_slug, organisation, page = 1, limit = 20 } = req.body;
  if(!sqlQuery ){
      return res.status(400).json({error: "Payload is required"});
  }
  if(!isValidSelectQuery(sqlQuery)){
      return res.status(400).json({error: "Invalid SQL Query format."});
  }

  try {   
      // Modify the query to include pagination
      const offset = (page - 1) * limit;
      // const paginatedQuery = `${sqlQuery.replace(';', '')} LIMIT ${limit} OFFSET ${offset};`;
      // const countQuery = `SELECT COUNT(*) FROM (${sqlQuery.replace(';', '')}) as total;`;

      // // Execute both queries in parallel
      // const [results, countResult] = await Promise.all([
      //     connection.query(paginatedQuery),
      //     connection.query(countQuery)
      // ]);

      // const totalCount = parseInt(countResult.rows[0].count);

      const combinedQuery = `
          WITH filtered_data AS (
              ${sqlQuery.replace(';', '')}
          )
          SELECT 
              (SELECT COUNT(*) FROM filtered_data) AS total_count,
              * 
          FROM filtered_data
          LIMIT ${limit} OFFSET ${offset};
      `;
      // TAG: Customer Data Query
      const result = await connection.query(combinedQuery);
      let isResultEmpty = false
    
          // This is BigQueryResult
          isResultEmpty = result[0].length === 0
   

      // Handle case where no results are found
      if (isResultEmpty) {
          return res.status(200).json({
          
              results: [],
              pagination: {
                  total: 0,
                  totalPages: 0,
                  currentPage: page,
                  hasMore: false
              }
              ,message : "No data exist in the database or check the query correctly."
          });
      }

      // Safely access total_count with fallback
      const totalCount = result[0][0]?.total_count
      const totalPages = Math.ceil(totalCount / limit);

      res.status(200).json({ 
          query: sqlQuery, 
          results:result[0],
          pagination: {
              total: totalCount,
              totalPages,
              currentPage: page,
              hasMore: page < totalPages
          }
      });
  } catch (error) {
      console.error("Error executing query:", error);
      res.status(400).json({ error: error.message });
  }
};

// CONTROLLER
export async function saveSegmentData(req, res) {
  try {
      const segmentId = await createSegmentFromSqlQuery(req.body);
      res.status(200).json({ 
          message: 'Segment data processed successfully',
          segmentId
      });
  } catch (error) {
      console.error('Error processing segment data:', error);
      res.status(500).json({ 
          message: 'Failed to process segment data',
          error: error.message 
      });
  }
}

export const saveUserFilter = async (req, res) => {
  const { name, filter_data, tenant_id, user_email, model_id } = req.body;
  
  try {
      // First check if a filter with this name already exists for this user
      const checkQuery = {
          text: `SELECT COUNT(*) 
                 FROM dev.user_filters 
                 WHERE tenant_id = $1 
                 AND user_email = $2 
                 AND name = $3
                 AND model_id = $4 
                 AND is_deleted IS NULL`,
          values: [tenant_id, user_email, name, model_id]
      };
      
      const existingFilter = await connection.query(checkQuery);
      
      if (existingFilter.rows[0].count > 0) {
          return res.status(400).json({ 
              error: 'A filter with this name already exists' 
          });
      }

      const query = {
          text: `INSERT INTO dev.user_filters 
                 (name, filter_data, tenant_id, user_email, model_id)
                 VALUES ($1, $2, $3, $4, $5)
                 RETURNING *`,
          values: [name, filter_data, tenant_id, user_email, model_id]
      };
      
      const result = await connection.query(query);
      res.status(200).json(result.rows[0]);
  } catch (error) {
      console.error('Error saving user filter:', error);
      res.status(500).json({ error: 'Failed to save filter' });
  }
};

export const getUserFilters = async (req, res) => {
  const { tenant_id, user_email, model_id } = req.query;
  
  try {
      const query = {
          text: `SELECT * FROM dev.user_filters 
                 WHERE tenant_id = $1 
                 AND user_email = $2
                 AND model_id = $3 
                 AND is_deleted IS NULL 
                 ORDER BY created_at DESC`,
          values: [tenant_id, user_email, model_id]
      };
      
      const result = await connection.query(query);
      res.status(200).json(result.rows);
  } catch (error) {
      console.error('Error fetching user filters:', error);
      res.status(500).json({ error: 'Failed to fetch filters' });
  }
};

export const deleteUserFilter = async (req, res) => {
  const { filter_id } = req.params;
  const { user_email } = req.query; // Add user_email to verify ownership
  
  try {
      const query = {
          text: `UPDATE dev.user_filters 
                 SET is_deleted = CURRENT_TIMESTAMP 
                 WHERE id = $1 
                 AND user_email = $2
                 AND is_deleted IS NULL
                 RETURNING *`,
          values: [filter_id, user_email]
      };
      
      const result = await connection.query(query);
      
      if (result.rows.length === 0) {
          return res.status(404).json({ 
              error: 'Filter not found or you do not have permission to delete it' 
          });
      }
      
      res.status(200).json(result.rows[0]);
  } catch (error) {
      console.error('Error deleting user filter:', error);
      res.status(500).json({ error: 'Failed to delete filter' });
  }
};

// SERVICE
async function createSegmentFromSqlQuery(requestData) {
  let client;
  
  try {
      client = connection; // Using a connection pool
      
      // Input validation
      const requiredFields = ['tenentId', 'segmentName', 'folderName', 'audience', 'audience_id', 'size', 'owner', 'status', 'sqlQueryForSegmentFilters'];
      const missingFields = requiredFields.filter(field => !requestData[field]);
      
      if (missingFields.length > 0) {
          throw new Error(`Missing required fields: ${missingFields.join(', ')}`);
      }

      const {
          tenentId, segmentName, folderName, audience, audience_id,
          size, destination, owner, status,
          parent_folder_id, modelId, sqlQueryForSegmentFilters: sqlQuery
      } = requestData;

      // Extract and validate the SQL query
      let query = sqlQuery;
      
      // If query is encoded/encrypted, decode it
      // if (typeof sqlQuery === 'object' && sqlQuery.encoding === 'base64') {
      //     query = Buffer.from(sqlQuery.data, 'base64').toString('utf-8');
      // } else if (typeof sqlQuery === 'object' && sqlQuery.encryption === 'aes') {
      //     query = decryptQuery(sqlQuery.data, sqlQuery.iv);
      // }
      
      // Basic SQL injection protection - ensure it's only a SELECT statement
      if (query.trim() !== "" && !query.trim().toUpperCase().startsWith('SELECT ')) {
        throw new Error('Invalid SQL query. Only SELECT statements are allowed.');
      }

      await client.query('BEGIN');

      // First insert the segment metadata
      const insertQuery = {
          text: `INSERT INTO dev.segments_v4 
                 (tenent_id, name, folder_name, audience, audience_id, size, status, destination, owner, parent_folder_id, model_id, segment_data_query) 
                 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12) 
                 RETURNING id`,
          values: [tenentId, segmentName, folderName, audience, audience_id, size, status, destination, owner, parent_folder_id, modelId, query]
      };

      const result = await client.query(insertQuery);
      const segmentId = result.rows[0].id;
      
      
      await client.query(`
          UPDATE dev.segments_v4
          SET status = 'completed'
          WHERE id = $1
      `, [segmentId]);

      await client.query('COMMIT');
      
      console.log(`Segment ${segmentId} created successfully from SQL query`);
      
  } catch (error) {
      if (client) {
          try {
              await client.query('ROLLBACK');
              
              // If we have a segment ID, update its status to 'failed'
              if (error.segmentId) {
                  await client.query(`
                      UPDATE dev.segments_v4
                      SET status = 'failed',
                          error_message = $2
                      WHERE id = $1
                  `, [error.segmentId, error.message.substring(0, 255)]);
              }
          } catch (rollbackError) {
              console.error('Error during rollback:', rollbackError);
          }
      }
      
      console.error('Error processing segment from SQL query:', error);
      throw error;
  } 
}

// Decrypt function if using encrypted queries
function decryptQuery(encryptedContent, iv) {
  const crypto = require('crypto');
  const algorithm = 'aes-256-ctr';
  const secretKey = process.env.SQL_ENCRYPTION_KEY; // Get from environment variables
  
  const decipher = crypto.createDecipheriv(
      algorithm, 
      secretKey, 
      Buffer.from(iv, 'hex')
  );
  
  const decrypted = Buffer.concat([
      decipher.update(Buffer.from(encryptedContent, 'hex')),
      decipher.final()
  ]);
  
  return decrypted.toString();
}

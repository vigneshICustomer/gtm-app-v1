import { connection } from "../connection/pg.js";
import axios from "axios";
import { buildQuery } from "../tenant-config/queryUtil.js";

// Helper function to extract table info from SQL query
const extractTableInfo = (query) => {
    const cleanQuery = query.trim();
      
        const match = cleanQuery.toLowerCase().match(/from\s+([\w-]+)\.([\w-]+)\.([\w-]+)/i);
        if (!match) {
            throw new Error("Could not extract table information from query");
        }
        
        return {
            project: match[1],    // reltio-edw
            schema: match[2],     // icustomer
            table: match[3]       // unified_account
        };
  
};

export const getModelsBySourceTable = async (req, res) => {
    const { source_table } = req.params;
    const { organisation_id: tenant_id } = req.user;

    if (!source_table) {
        return res.status(400).json({
            success: false,
            error: "Source table is required"
        });
    }

    try {
        const query = `
            SELECT 
                id,
                name,
                description,
                created_at,
                updated_at,
                tenant_id,
                primary_key,
                created_by as "createdBy",
                sql_query,
                source_table
            FROM dev.models 
            WHERE status = 'active' 
            AND tenant_id = $1
            AND source_table = $2
            ORDER BY created_at DESC
        `;

        const result = await connection.query(query, [tenant_id, source_table]);

        res.status(200).json({
            success: true,
            data: result.rows
        });

    } catch (error) {
        console.error("Error fetching models by source table:", error);
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
};

export const getModels = async (req, res) => {
    const { page = 1, pageSize = 10, search = '',  type='not_all' } = req.query;
    const {organisation_id:tenant_id} = req.user
    const offset = (page - 1) * pageSize;

    try {
        // Get total count for pagination
        const countQuery = `
            SELECT COUNT(*) 
            FROM dev.models 
            WHERE status = 'active'
            AND tenant_id =  $${search ? 2 : 1}
            ${search ? "AND name ILIKE $1" : ""}
        `;
        const countParams = search ? [`%${search}%`, tenant_id] : [tenant_id];
        const totalCount = await connection.query(countQuery, countParams);
        // Get paginated models
        const modelsQuery = `
            SELECT 
                id,
                name as model,
                description,
                created_at,
                updated_at,
                tenant_id,
                primary_key,
                created_by as "createdBy",
                sql_query as query,
                source_table,
                primary_field,
                secondary_field
            FROM dev.models 
            WHERE status = 'active' 
            AND tenant_id =  $${search ? 4 : 3}
            ${search ? "AND name ILIKE $1" : ""}
            ORDER BY created_at DESC
            LIMIT $${search ? 2 : 1} 
            OFFSET $${search ? 3 : 2}
        `;

        const allModelsQuery = `
            SELECT 
                id,
                name as model,
                description,
                created_at,
                updated_at,
                tenant_id,
                primary_key,
                created_by as "createdBy",
                sql_query as query,
                source_table,
                primary_field,
                secondary_field
            FROM dev.models 
            WHERE status = 'active' 
            AND tenant_id =  $1
            ORDER BY created_at DESC
        `;
        
        const queryParams = search 
            ? [`%${search}%`, pageSize, offset, tenant_id]
            : [pageSize, offset, tenant_id];

        let result;
        const allModels = type === "all"
        if(allModels) {
            result = await connection.query(allModelsQuery, [tenant_id]);
        } else {
            result = await connection.query(modelsQuery, queryParams);
        }
        console.log({allModels});
        res.status(200).json({
            success: true,
            data: result.rows,
            pagination: {
                total: parseInt(totalCount.rows[0].count),
                current: parseInt(page),
                pageSize: parseInt(pageSize)
            }
        });

    } catch (error) {
        console.error("Error fetching models:", error);
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
};

export const getSources = async (req, res) => {
    const { organization_domain } = req.user;

    try {
        let result;

        const query = buildQuery(organization_domain, "SELECT * FROM `{{projectId}}.{{schema}}.INFORMATION_SCHEMA.TABLES`")
       
        result = await connection.query(query);
    


        res.status(200).json({
            success: true,
            data: result.rows || result,
        });
    } catch (error) {
        console.error("Error fetching sources:", error);
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
}

export const updateModelQuery = async (req, res) => {
    const { id, query, primaryKey } = req.body;

    if (!id || !query || !primaryKey) {
        return res.status(400).json({
            success: false,
            error: "Missing required fields"
        });
    }

    try {
        // First validate the query by executing it
        try {
            await connection.query(query);
        } catch (queryError) {
            return res.status(400).json({
                success: false,
                error: "Invalid SQL query: " + queryError.message
            });
        }

        // If query is valid, proceed with update
        await connection.query('BEGIN');

        // Update the model
        const updateQuery = `
            UPDATE dev.models 
            SET 
                sql_query = $1,
                primary_key = $2,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = $3 AND status = 'active'
            RETURNING id;
        `;

        const result = await connection.query(updateQuery, [
            query,
            primaryKey,
            id
        ]);

        if (result.rows.length === 0) {
            throw new Error('Model not found or inactive');
        }

        await connection.query('COMMIT');

        res.status(200).json({
            success: true,
            message: 'Model updated successfully'
        });

    } catch (error) {
        await connection.query('ROLLBACK');
        console.error("Error updating model:", error);
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
};

export const updateModelPicklistValues = async (req, res) => {
    const { id, picklist_values } = req.body;

    // Validate the request body
    if (!id || !picklist_values) {
        return res.status(400).json({ error: "Missing required fields: 'id' or 'picklist_values'" });
    }

    const updateQuery = `
        UPDATE dev.models 
        SET 
            picklist_values = $1,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = $2 AND status = 'active'
        RETURNING id, picklist_values;
    `;

    try {
        // Execute the query
        const response = await connection.query(updateQuery, [picklist_values, id]);

        // Check if the update was successful
        if (response.rows.length === 0) {
            return res.status(404).json({ error: "Model not found or not active" });
        }

        // Return the updated model
        return res.status(200).json({
            message: "Model picklist values updated successfully",
            data: response.rows[0],
        });
    } catch (error) {
        console.error("Error updating model picklist values:", error);
        return res.status(500).json({
            error: "An error occurred while updating the model. Please try again later.",
        });
    }
};

export const createModel = async (req, res) => {
    const { name, description, primaryKey, sqlQuery, created_by } = req.body;
    const { organisation_id: tenant_id } = req.user;

    if (!name || !primaryKey || !sqlQuery || !created_by) {
        return res.status(400).json({
            success: false,
            error: "Missing required fields"
        });
    }

    try {
        // Start a transaction
        await connection.query('BEGIN');

        // Insert into models table
        const insertQuery = `
            INSERT INTO dev.models (
                name,
                description,
                primary_key,
                sql_query,
                tenant_id,
                created_at,
                updated_at,
                status,
                created_by
            ) VALUES ($1, $2, $3, $4, $5, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 'active', $6)
            RETURNING id;
        `;

        const result = await connection.query(insertQuery, [
            name,
            description,
            primaryKey,
            sqlQuery,
            tenant_id,
            created_by
        ]);

        const modelId = result.rows[0].id;

        await connection.query('COMMIT');

        res.status(200).json({
            success: true,
            modelId: modelId,
            message: 'Model created successfully'
        });

    } catch (error) {
        await connection.query('ROLLBACK');
        console.error("Error creating model:", error);
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
};

export const getTableColumns = async (req, res) => {
    const { query } = req.body;
    const { organization_domain } = req.user;

    if (!query) {
        return res.status(400).json({
            success: false,
            error: "Query is required"
        });
    }

    try {
        // Extract schema and table name from the query
        const tableInfo = extractTableInfo(query, organization_domain);

        let result;
        const columnsQuery = buildQuery(
            organization_domain,
            `SELECT * FROM \`{{projectId}}.{{schema}}.INFORMATION_SCHEMA.COLUMNS\` WHERE table_name='${tableInfo.table}'`);


            result = await connection.query(columnsQuery ,[tableInfo.schema, tableInfo.table]);
     

        if (!result.rows?.length && !result?.length) {
            return res.status(404).json({
                success: false,
                error: `No columns found for table ${tableInfo.schema}.${tableInfo.table}`
            });
        }
             result.map(col => ({
                name: col.column_name,
                type: col.data_type,
                maxLength: null,
                defaultValue: null,
                isNullable: col.is_nullable === 'YES'
            }))
        

        res.status(200).json({
            success: true,
            schema: tableInfo.schema,
            table: tableInfo.table,
            columns
        });

    } catch (error) {
        console.error("Error fetching table columns:", error);
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
};

export const getPickListFromModelData = async (req, res) => {
    const {project, schema, table, field} = req.body

    try {
        // Handle field names and table names that might contain hyphens
        // If the field already has quotes, use it as is
        const quotedField = field.startsWith('"') && field.endsWith('"') 
            ? field 
            : field.includes('-') ? `"${field}"` : field;
            
        // Quote schema and table if they contain hyphens
        const quotedSchema = schema.includes('-') ? `"${schema}"` : schema;
        const quotedTable = table.includes('-') ? `"${table}"` : table;
        
        const tableString = project 
            ? [project, quotedSchema, quotedTable].join('.')
            : [quotedSchema, quotedTable].join('.');

        const sqlQuery = `SELECT DISTINCT ${quotedField} FROM ${tableString}`;
        
        console.log('Executing SQL query:', sqlQuery);
        
        const result = await connection.query(sqlQuery);

        let data = []
        if(project) {
            // Handle for Response from Big Query Connection
            if(result[0].length){
                data = result[0].map(x => x[field]).filter(x => x)
            }
        } else {
            // Handle for Response from Posstgres Connection
            if(result?.rows.length){
                data = result?.rows.map(x => x[field]).filter(x => x)
            }
        }

        res.status(200).json({
            success: true,
            data
        });
    } catch (error) {
        console.error("Error fetching picklist values:", error);
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
}

export const getModelColumns = async (req, res) => {
    const { id } = req.query; //this is modle id.
    const { organization_domain } = req.user;

    if(!id) {
        return res.status(400).json({
            success: false,
            error: "ID is required"
        });
    }

    try {
        // Fetch the model
        const modelResponse = await connection.query('SELECT * FROM dev.models WHERE id=$1', [id]);
        if (!modelResponse.rows || modelResponse.rows.length === 0) {
            return res.status(404).json({
                success: false,
                error: "Model not found"
            });
        }

        const model = modelResponse?.rows[0]     
        // Extract table and schema info from the query
        const tableInfo = extractTableInfo(model.sql_query, organization_domain);

        // Add LIMIT 1 to the query to get just one row for field names
        let queryWithLimit = model.sql_query.trim();
        if (!queryWithLimit.toLowerCase().includes('limit')) {
            queryWithLimit += ' LIMIT 1';
        }

        // Execute the query to get field information
        const result = await connection.query(queryWithLimit);
        const fields =  result[2]?.schema?.fields?.map(field => ({
                col_name: field.name,
                col_type: field.type}))
          
        // Get column descriptions
        let columnDescriptions = [];
        
           const columnsQuery = buildQuery(organization_domain, `SELECT * FROM \`{{projectId}}.{{schema}}.INFORMATION_SCHEMA.COLUMNS\` WHERE table_name='${tableInfo.table}'` )     

            const descResult = await connection.query(columnsQuery);
            columnDescriptions = descResult.map(col => ({
                column: col.column_name,
                data_type: col.data_type,
                description: col.description || null
            }));
       

        // Create a map of column descriptions
        const columnDescMap = {};
        columnDescriptions.forEach(desc => {
            columnDescMap[desc.column] = {
                data_type: desc.data_type,
                description: desc.description
            };
        });

        // Merge field information with descriptions
        const enrichedFields = fields.map(field => ({
            col_name: field.col_name,
            col_type: columnDescMap[field.col_name]?.data_type || field.col_type,
            description: columnDescMap[field.col_name]?.description || null
        }));

        res.status(200).json({
            success: true,
            columns: enrichedFields
        });

    } catch (error) {
        console.error("Error fetching model columns:", error);
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
}

export const checkPicklistEligibility = async (req, res) => {
    const { sqlQuery } = req.body;
    const response = await connection.query(sqlQuery);
    console.log(response);
    res.status(200).json({
        success: true,
        data: response.rows?.[0] || response[0]
    });
}

export const getQueryColumns = async (req, res) => {
    try {
        const { sqlQuery } = req.query;
        const { organization_domain } = req.user;

        if(!sqlQuery){
            return res.status(400).json({
                success: false,
                error: "SQL query is required"
            });
        }

        // Extract table and schema info from the query
        const tableInfo = extractTableInfo(sqlQuery, organization_domain);

        // Add LIMIT 1 to the query to get just one row for field names
        let queryWithLimit = sqlQuery.trim();
        if (!queryWithLimit.toLowerCase().includes('limit')) {
            queryWithLimit += ' LIMIT 1';
        }

        // Execute the query to get field information
        const result = await connection.query(queryWithLimit);
        const fields = result[2]?.schema?.fields?.map(field => ({
                col_name: field.name,
                col_type: field.type}))
         

        // Get column descriptions
        let columnDescriptions = [];

        const columnsQuery = buildQuery(
            organization_domain,`SELECT * FROM \`{{projectId}}.{{schema}}.INFORMATION_SCHEMA.COLUMNS\` WHERE table_name='${tableInfo.table}'`);
        
            const descResult = await connection.query(columnsQuery);
            columnDescriptions = descResult.map(col => ({
                column: col.column_name,
                data_type: col.data_type,
                description: col.description || null
            }));
    

        // Create a map of column descriptions
        const columnDescMap = {};
        columnDescriptions.forEach(desc => {
            columnDescMap[desc.column] = {
                data_type: desc.data_type,
                description: desc.description
            };
        });

        // Merge field information with descriptions
        const enrichedFields = fields.map(field => ({
            col_name: field.col_name,
            col_type: columnDescMap[field.col_name]?.data_type || field.col_type,
            description: columnDescMap[field.col_name]?.description || null
        }));

        res.status(200).json({
            success: true,
            columns: enrichedFields
        });

    } catch (error) {
        console.error("Error fetching model columns:", error);
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
}

export const previewModelwithSqlQuery = async (req, res) => {
    const { query } = req.body;
    const { organization_domain } = req.user;

    if (!query) {
        return res.status(400).json({
            success: false,
            error: "Query is required"
        });
    }

    // Validate that the query starts with SELECT
    const trimmedQuery = query.trim().toUpperCase();
    if (!trimmedQuery.startsWith('SELECT')) {
        return res.status(403).json({
            success: false,
            error: "Only SELECT queries are allowed"
        });
    }

    // Additional validation to prevent SQL injection and ensure only SELECT
    const forbiddenKeywords = [
        'INSERT',
        'UPDATE',
        'DELETE',
        'DROP',
        'TRUNCATE',
        'ALTER',
        'CREATE',
        'REPLACE',
        'MERGE',
        'UPSERT',
        'COPY',
        'GRANT',
        'REVOKE',
        'SET'
    ];

    // Check for forbidden keywords in the query
    const containsForbiddenKeywords = forbiddenKeywords.some(keyword => 
        new RegExp(`\\b${keyword}\\b`, 'i').test(query)
    );

    if (containsForbiddenKeywords) {
        return res.status(403).json({
            success: false,
            error: "Query contains forbidden operations"
        });
    }

    try {
        const result = await connection.query(query);
        
        // Handle different response formats based on organization
        const response = {
            success: true,
            rows: organization_domain === 'zillasecurity.com' || organization_domain === 'reltio.com' || organization_domain === 'whoozbuying.com' ? result[0] : result.rows,
            rowCount: organization_domain === 'zillasecurity.com' || organization_domain === 'reltio.com' || organization_domain === 'whoozbuying.com' ? result[0].length : result.rowCount,
            fields: organization_domain === 'zillasecurity.com' || organization_domain === 'reltio.com' || organization_domain === 'whoozbuying.com' ? result[2]?.schema?.fields : result.fields
        };

        res.status(200).json(response);
    } catch (error) {
        console.error("Error executing query:", error);
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
};

export const getModelInfo = async (req, res) => {
    const {id} = req.body;

    if (!id) {
        return res.status(400).json({
            success: false,
            error: "Id is required"
        });
    }

    try {
        const response = await connection.query('SELECT * FROM dev.models WHERE id=$1', [id])
        const modelData = response.rows[0]
        return res.status(200).json({
            success: true,
            data: modelData
        })
    } catch (error) {
        console.error(error)
        res.status(400).json({
            success: false,
            error: error.message
        })   
    }
}

export const fetchModels = async (request, response) => {
    try {
        // Input validation
        const { id } = request.body;
        if (!id || typeof id !== 'string') {
            return response.status(400).json({
                success: false,
                error: "Valid ID is required"
            });
        }

        // Fetch model with parameterized query
        let modelResult;
        try {
            modelResult = await connection.query(
                'SELECT * FROM dev.models WHERE id = $1',
                [id]
            );
        } catch (dbError) {
            console.error('Database error fetching model:', dbError);
            return response.status(500).json({
                success: false,
                error: "Failed to fetch model details"
            });
        }

        // Check if model exists
        if (!modelResult.rows || modelResult.rows.length === 0) {
            return response.status(404).json({
                success: false,
                error: "Model not found"
            });
        }

        const model = modelResult.rows[0];
        
        // Validate SQL query
        if (!model.sql_query || typeof model.sql_query !== 'string') {
            return response.status(400).json({
                success: false,
                error: "Invalid SQL query in model"
            });
        }

        // Execute the model's query
        try {
            const results = await connection.query(model.sql_query);
            
            if (results.rows && results.rows.length > 0) {
                response.status(200).json({
                    status: "success",
                    data: results
                })
            } else {
                return response.status(404).json({
                    success: false,
                    error: "No data found for the model"
                });
            }
        } catch (queryError) {
            console.error('Error executing model query:', queryError);
            return response.status(500).json({
                success: false,
                error: "Failed to execute model query",
                details: process.env.NODE_ENV === 'development' ? queryError.message : undefined
            });
        }
    } catch (error) {
        console.error('Unexpected error in fetchModels:', error);
        return response.status(500).json({
            success: false,
            error: "Internal server error",
            details: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

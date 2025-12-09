import express from "express";
import { connection } from "../connection/pg.js";
import { buildQuery } from "../tenant-config/queryUtil.js";

const router = express.Router();

export const fetchCatalog = async (request, response) => {
    try {
        const { organization_domain } = request.user;

        // Validate if user object exists in request
        if (!request.user) {
            return response.status(401).json({
                status: "error",
                message: "User not authenticated"
            });
        }
            const query =  buildQuery(organization_domain, "SELECT * FROM `{{projectId}}.{{schema}}.INFORMATION_SCHEMA.TABLES`" )
            try {
                const results = await new Promise((resolve, reject) => {
                    connection.query(query, (error, results) => {
                        if (error) reject(error);
                        else resolve(results);
                    });
                });

                if (results && results.length > 0) {
                    return response.status(200).json({
                        status: "success",
                        data: results
                    });
                } else {
                    return response.status(404).json({
                        status: "error",
                        message: "No model data found"
                    });
                }
            } catch (dbError) {
                console.error('Database error:', dbError);
                return response.status(500).json({
                    status: "error",
                    message: "Database operation failed"
                });
            }
      
    } catch (error) {
        console.error('Controller error:', error);
        return response.status(500).json({
            status: "error",
            message: "Internal server error"
        });
    }
};

export const fetchCatalogColumns = async (request, response) => {
    try {
        const { organization_domain } = request.user;
        const {table_name} = request.body

        // Validate if user object exists in request
        if (!request.user) {
            return response.status(401).json({
                status: "error",
                message: "User not authenticated"
            });
        }

   
          
        const query = buildQuery(organization_domain, `SELECT * FROM \`{{projectId}}.{{schema}}.INFORMATION_SCHEMA.COLUMNS\` WHERE table_name='${table_name}'`);            
            try {
                const results = await new Promise((resolve, reject) => {
                    connection.query(query, (error, results) => {
                        if (error) reject(error);
                        else resolve(results);
                    });
                });

                if (results && results.length > 0) {
                    return response.status(200).json({
                        status: "success",
                        data: results
                    });
                } else {
                    return response.status(404).json({
                        status: "error",
                        message: "No model data found"
                    });
                }
            } catch (dbError) {
                console.error('Database error:', dbError);
                return response.status(500).json({
                    status: "error",
                    message: "Database operation failed"
                });
            }
    
    } catch (error) {
        console.error('Controller error:', error);
        return response.status(500).json({
            status: "error",
            message: "Internal server error"
        });
    }
};
export default router;

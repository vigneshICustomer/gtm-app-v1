import { connection } from "../connection/pg.js";

// Helper function to validate relationship type
const validateRelationshipType = (type) => {
    const validTypes = ['one_to_one', 'one_to_many', 'many_to_one'];
    return validTypes.includes(type);
};

// Helper function to validate alias format
const validateAliasFormat = (alias) => {
    const aliasRegex = /^[a-zA-Z][a-zA-Z0-9_]*$/;
    return aliasRegex.test(alias);
};

// Get relationships for a model
export const getModelRelationships = async (req, res) => {
    const { model_id } = req.query;

    if (!model_id) {
        return res.status(400).json({
            success: false,
            error: "Model ID is required"
        });
    }

    try {
        // First verify the model exists
        const modelCheck = await connection.query(
            'SELECT id FROM dev.models WHERE id = $1 AND status = $2',
            [model_id, 'active']
        );

        if (modelCheck.rows.length === 0) {
            return res.status(404).json({
                success: false,
                error: "Model not found or inactive"
            });
        }

        const query = `
            SELECT 
                r.*,
                sm.name as source_model_name,
                tm.name as target_model_name
            FROM dev.model_relationships r
            JOIN dev.models sm ON r.source_model_id = sm.id
            JOIN dev.models tm ON r.target_model_id = tm.id
            WHERE r.source_model_id = $1 
            AND r.status = 'active'
            ORDER BY r.created_at DESC
        `;

        const result = await connection.query(query, [model_id]);

        res.status(200).json({
            success: true,
            data: result.rows
        });
    } catch (error) {
        console.error("Error fetching model relationships:", error);
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
};

// Create a new relationship
export const createModelRelationship = async (req, res) => {
    const { 
        source_model_id,
        target_model_id,
        source_column,
        target_column,
        relationship_type,
        alias,
        description
    } = req.body;

    // Validate required fields
    if (!source_model_id || !target_model_id || !source_column || !target_column || !relationship_type || !alias) {
        return res.status(400).json({
            success: false,
            error: "Missing required fields"
        });
    }

    // Validate relationship type
    if (!validateRelationshipType(relationship_type)) {
        return res.status(400).json({
            success: false,
            error: "Invalid relationship type. Must be one of: one_to_one, one_to_many, many_to_one"
        });
    }

    // Validate alias format
    if (!validateAliasFormat(alias)) {
        return res.status(400).json({
            success: false,
            error: "Invalid alias format. Must start with a letter and contain only letters, numbers, and underscores"
        });
    }

    try {
        await connection.query('BEGIN');

        // Check if both models exist and are active
        const modelsQuery = `
            SELECT id FROM dev.models 
            WHERE id IN ($1, $2) AND status = 'active'
        `;
        const modelsResult = await connection.query(modelsQuery, [source_model_id, target_model_id]);
        
        if (modelsResult.rows.length !== 2) {
            throw new Error('One or both models not found or inactive');
        }

        // Check for duplicate relationship
        const duplicateQuery = `
            SELECT id FROM dev.model_relationships
            WHERE source_model_id = $1 
            AND target_model_id = $2
            AND source_column = $3
            AND target_column = $4
            AND status = 'active'
        `;
        const duplicateResult = await connection.query(duplicateQuery, [
            source_model_id,
            target_model_id,
            source_column,
            target_column
        ]);

        if (duplicateResult.rows.length > 0) {
            throw new Error('A relationship with these columns already exists');
        }

        // Check for duplicate alias
        const aliasQuery = `
            SELECT id FROM dev.model_relationships
            WHERE source_model_id = $1 
            AND alias = $2
            AND status = 'active'
        `;
        const aliasResult = await connection.query(aliasQuery, [source_model_id, alias]);

        if (aliasResult.rows.length > 0) {
            throw new Error('This alias is already in use for this model');
        }

        // Insert the relationship
        const insertQuery = `
            INSERT INTO dev.model_relationships (
                source_model_id,
                target_model_id,
                source_column,
                target_column,
                relationship_type,
                alias,
                description,
                status
            ) VALUES ($1, $2, $3, $4, $5, $6, $7, 'active')
            RETURNING id;
        `;

        const result = await connection.query(insertQuery, [
            source_model_id,
            target_model_id,
            source_column,
            target_column,
            relationship_type,
            alias,
            description
        ]);

        await connection.query('COMMIT');

        res.status(200).json({
            success: true,
            relationshipId: result.rows[0].id,
            message: 'Relationship created successfully'
        });
    } catch (error) {
        await connection.query('ROLLBACK');
        console.error("Error creating relationship:", error);
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
};

// Delete a relationship (soft delete)
export const deleteModelRelationship = async (req, res) => {
    const { id } = req.params;

    if (!id) {
        return res.status(400).json({
            success: false,
            error: "Relationship ID is required"
        });
    }

    try {
        await connection.query('BEGIN');

        // Check if relationship exists and is active
        const checkQuery = `
            SELECT r.*, sm.name as source_model_name
            FROM dev.model_relationships r
            JOIN dev.models sm ON r.source_model_id = sm.id
            WHERE r.id = $1 AND r.status = 'active'
        `;
        const checkResult = await connection.query(checkQuery, [id]);

        if (checkResult.rows.length === 0) {
            throw new Error('Relationship not found or already deleted');
        }

        const deleteQuery = `
            UPDATE dev.model_relationships 
            SET 
                status = 'deleted',
                updated_at = CURRENT_TIMESTAMP
            WHERE id = $1 AND status = 'active'
            RETURNING id;
        `;

        await connection.query(deleteQuery, [id]);
        await connection.query('COMMIT');

        res.status(200).json({
            success: true,
            message: `Relationship for ${checkResult.rows[0].source_model_name} deleted successfully`
        });
    } catch (error) {
        await connection.query('ROLLBACK');
        console.error("Error deleting relationship:", error);
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
};

export default {
    getModelRelationships,
    createModelRelationship,
    deleteModelRelationship
};

import { plans_table } from "../environments/tableConfig.js";

const getPlanRecordById = `SELECT * FROM ${plans_table.schemaTableName} where plan_id=$1`;

const getPlanRecordWithResources = `
            SELECT
            p.plan_id,
            p.plan_name,
            p.price,
            p.is_recurring,
            p.benefits,
            p.credits,
            p.is_freemium,
            p.created_at,
            p.updated_at,
            COALESCE(
                json_agg(
                    jsonb_build_object(
                        'resource_id', r.resource_id,
                        'resource_name', r.resource_name,
                        'resource_description', r.resource_description,
                        'created_at', r.created_at,
                        'updated_at', r.updated_at
                    )
                ) FILTER (WHERE r.resource_id IS NOT NULL), '[]'
                ) AS resources
                FROM
                    dev.plans p
                LEFT JOIN
                    dev.plan_resources pr ON p.plan_id = pr.plan_id
                LEFT JOIN
                    dev.resources r ON pr.resource_id = r.resource_id
                GROUP BY
                    p.plan_id
                WHERE p.plan_id = $1;
`;

export const PLAN_QUERY = {
  getPlanRecordById,
  getPlanRecordWithResources,
};

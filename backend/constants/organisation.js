import { organisation_table } from "../environments/tableConfig.js";

const create = `INSERT INTO ${organisation_table.schemaTableName} (${organisation_table.organisation_name}, ${organisation_table.plan_id})
           VALUES ($1, $2) RETURNING *`;

export const ORGANISATON_QUERY = {
  create,
};

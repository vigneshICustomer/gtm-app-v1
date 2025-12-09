// queryUtils.js
import { getTenantDbConfig } from'./tenantConfig.js'

/**
 * Replace template placeholders in a query with tenant-specific project and schema
 * @param {string} tenantDomain - The domain of the tenant
 * @param {string} queryTemplate - SQL query with {{projectId}} and {{schema}} placeholders
 * @returns {string|null} - The final query with replaced values or null if tenant not found
 */
function buildQuery(tenantDomain, queryTemplate) {
  const config = getTenantDbConfig(tenantDomain);
  if (!config) return null;
  
  return queryTemplate
    .replace(/{{projectId}}/g, config.projectId)
    .replace(/{{schema}}/g, config.schema);
}

export  {  
  buildQuery
};
// tenantConfig.js
// Configuration file for tenant database connections

const tenantConfigurations = {
    'zillasecurity.com': {
      projectId: 'zilla-data-project',
      schema: 'zUDM'
    },
    'reltio.com': {
      projectId: 'reltio-edw',
      schema: 'icustomer'
    },
    'whoozbuying.com': {
      projectId: 'whoozbuying-data',
      schema: 'customer_data'
    }
    ,
    'icustomer.ai': {
      projectId: 'icustomer-warahouse',
      schema: 'tenant_icustomer'
    }
    
  };
  
  /**
   * Get tenant database configuration by domain
   * @param {string} tenantDomain - The domain of the tenant
   * @returns {Object|null} - Tenant configuration or null if not found
   */
  function getTenantDbConfig(tenantDomain) {
    return tenantConfigurations[tenantDomain] || null;
  }
  
  export {
    getTenantDbConfig
  };
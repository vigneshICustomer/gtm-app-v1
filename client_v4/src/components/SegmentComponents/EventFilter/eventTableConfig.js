export const tableConfig = {
  baseTable: {
    name: 'dev.b2c_account_data',
    sourceKey: 'account_id'
  },
  eventTables: {
    product: {
      "Product Purchased": {
        tableName: "dev.b2c_transaction_data",
        targetKey: "customer_id",
        joinType: "INNER", // Changed from LEFT to INNER for event conditions
        fields: {
          transaction_id: { type: 'string' },
          date: { type: 'date' },
          product: { 
            type: 'text_array',
            operator: 'contains'
          },
          total_items: { type: 'number' },
          total_cost: { type: 'number' },
          payment_method: { 
            type: 'string',
            values: ['Credit Card', 'Cash', 'Mobile Payment']
          },
          store_type: { 
            type: 'string',
            values: ['Warehouse Club', 'Specialty Store', 'Department Store']
          },
          discount_applied: { type: 'boolean' },
          season: { 
            type: 'string',
            values: ['Winter', 'Spring', 'Summer', 'Fall']
          },
          promotion: { 
            type: 'string',
            values: ['None', 'BOGO (Buy One Get One)']
          }
        }
      }
    }
  }
};

/**
 * Helper function to generate SQL condition for a field based on its type
 * @param {string} field - Field name
 * @param {any} value - Field value
 * @param {Object} fieldConfig - Field configuration
 * @returns {string} SQL condition
 */
const generateFieldCondition = (field, value, fieldConfig) => {
  switch (fieldConfig.type) {
    case 'text_array':
      // Handle text field containing array format ['value1', 'value2']
      // Use string operations since it's stored as text
      return `position('${value}' in ${field}) > 0`;
    case 'date':
      if (typeof value === 'object' && value.start && value.end) {
        return `TO_DATE(${field}, 'MM/DD/YYYY') BETWEEN '${value.start}' AND '${value.end}'`;
      }
      return `TO_DATE(${field}, 'MM/DD/YYYY') = '${value}'`;
    case 'boolean':
      return `${field} = ${value}`;
    case 'number':
      return `${field} = ${value}`;
    default:
      // For fields like payment_method, ensure proper capitalization and normalize spaces
      if (field.endsWith('payment_method')) {
        // First normalize spaces by replacing multiple spaces with single space and trim
        const normalizedValue = value.replace(/\s+/g, ' ').trim();
        // Then apply capitalization
        const formattedValue = normalizedValue.replace(/\b\w+\b/g, word => 
          word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
        );
        return `${field} = '${formattedValue}'`;
      }
      // For other string fields, normalize spaces
      if (fieldConfig.type === 'string') {
        const normalizedValue = value.replace(/\s+/g, ' ').trim();
        return `${field} = '${normalizedValue}'`;
      }
      return `${field} = '${value}'`;
  }
};

/**
 * Helper function to generate the JOIN clause for an event filter
 * @param {string} eventCategory - Category of the event (product, cart, website)
 * @param {string} eventName - Name of the event
 * @param {Object} conditions - Filter conditions for the event
 * @param {string} baseAlias - Alias for the base table (passed from DefineAudience.jsx)
 * @returns {string} The JOIN clause for the SQL query
 */
export const generateJoinClause = (eventCategory, eventName, conditions, baseAlias) => {
  const eventTable = tableConfig.eventTables[eventCategory]?.[eventName];
  
  if (!eventTable) return '';

  // Generate conditions SQL based on field types
  const conditionsSQL = Object.entries(conditions)
    .map(([field, value]) => {
      const fieldConfig = eventTable.fields[field];
      if (!fieldConfig) return null;
      return generateFieldCondition(`event_0.${field}`, value, fieldConfig);
    })
    .filter(Boolean)
    .join(' AND ');

  const whereClause = conditionsSQL ? `WHERE ${conditionsSQL}` : '';

  // Use INNER JOIN to ensure only matching rows are included
  return `
    INNER JOIN (
      SELECT DISTINCT
        ${eventTable.targetKey}
      FROM 
        ${eventTable.tableName} AS event_0
      ${whereClause}
    ) AS ${eventName.toLowerCase().replace(/ /g, '_')}_events
    ON 
      ${eventName.toLowerCase().replace(/ /g, '_')}_events.${eventTable.targetKey} = ${baseAlias}.${tableConfig.baseTable.sourceKey}
  `;
};

/**
 * Helper function to check if a table configuration exists for an event
 * @param {string} eventCategory - Category of the event
 * @param {string} eventName - Name of the event
 * @returns {boolean} Whether the table configuration exists
 */
export const hasTableConfig = (eventCategory, eventName) => {
  return Boolean(tableConfig.eventTables[eventCategory]?.[eventName]);
};

/**
 * Helper function to get field configuration for an event
 * @param {string} eventCategory - Category of the event
 * @param {string} eventName - Name of the event
 * @param {string} field - Field name
 * @returns {Object|null} Field configuration if it exists
 */
export const getFieldConfig = (eventCategory, eventName, field) => {
  return tableConfig.eventTables[eventCategory]?.[eventName]?.fields[field] || null;
};

/**
 * Helper function to get all available fields for an event
 * @param {string} eventCategory - Category of the event
 * @param {string} eventName - Name of the event
 * @returns {Object|null} Object containing all field configurations
 */
export const getAvailableFields = (eventCategory, eventName) => {
  return tableConfig.eventTables[eventCategory]?.[eventName]?.fields || null;
};

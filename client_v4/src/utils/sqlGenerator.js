/**
 * SQL Generator Utility
 * 
 * This utility provides functions to generate SQL queries for the audience definition feature.
 * It extracts complex SQL generation logic from components to improve maintainability.
 */

import { getSchemaName } from "../helpers/utilFunctions";

/**
 * Generates a SQL query based on query groups, joins, and other parameters
 * 
 * @param {Array} queryGroups - The query groups containing rules and conditions
 * @param {Array} activeJoins - Active joins for relationship filters
 * @param {Object} selectedObject - The selected audience object
 * @param {Array} relationships - Available relationships data
 * @param {string} jwtToken - JWT token for authentication
 * @param {Function} getModelDetails - Function to fetch model details
 * @param {Function} generateJoinClause - Function to generate join clause for events
 * @param {Function} hasTableConfig - Function to check if table config exists
 * @returns {Promise<string>} The generated SQL query
 */
export const generateSqlQuery = async (
  queryGroups,
  activeJoins,
  selectedObject,
  relationships,
  jwtToken,
  getModelDetails,
  generateJoinClause,
  hasTableConfig
) => {
  // For simple property filters (no joins)
  const schema = ["5e500a2d-f5b4-40ed-b516-80231ad76557", "d8c47473-2e94-4066-bc55-3e450e8ce517"].includes(selectedObject.key)
    ? 'dev'
    : getSchemaName(jwtToken);

  // Define base alias for the query
  const baseAlias = 'sa';
  
  // Use the model's query as a subquery for the base table with alias
  const baseQuery = selectedObject.query
    ? `(${selectedObject.query}) as ${baseAlias}`
    : `${schema}.${selectedObject.key} as ${baseAlias}`;

  try {
    // Build join clauses using relationships from state
    const relationshipJoinClauses = await Promise.all(
      activeJoins.filter(join => join.targetTable).map(async join => {
        // Find matching relationship
        const relationship = relationships.find(
          r =>
            r.target_model_id === join.targetTable &&
            r.source_column === join.sourceColumn &&
            r.target_column === join.targetColumn
        );

        if (!relationship) {
          console.error('No matching relationship found for join:', {
            join,
            availableRelationships: relationships
          });
          throw new Error(`No matching relationship found for ${join.targetTable}`);
        }

        // Get target model query
        const resp = await getModelDetails({ id: relationship.target_model_id });
        let targetQuery;
        if (resp.status === 200) {
          targetQuery = resp?.data?.data?.sql_query;
        }

        if (!targetQuery) {
          console.error('No query found for target model:', {
            join,
            relationship,
            resp
          });
          throw new Error(`No query found for target model ${join.targetTable}`);
        }

        // Use the target query as a subquery with the relationship alias
        const joinTableQuery = `(${targetQuery}) as ${relationship.alias}`;

        // Build the JOIN clause with proper aliases
        return `LEFT JOIN ${joinTableQuery} ON ${baseAlias}.${relationship.source_column} = ${relationship.alias}.${relationship.target_column}`;
      })
    );

    // Extract event conditions if they exist
    const eventGroups = queryGroups.filter(group => group.isEventGroup);
    const eventJoins = eventGroups.map(group => {
      const eventCondition = group.conditions?.[0];
      if (!eventCondition) return null;

      // Check if we have table configuration for this event
      if (!hasTableConfig(eventCondition.eventType, eventCondition.event)) {
        console.warn(`No table configuration found for event: ${eventCondition.event}`);
        return null;
      }

      // Convert properties to conditions object
      const conditions = {};

      // Add property conditions
      eventCondition.properties?.forEach(prop => {
        if (prop.value) {
          conditions[prop.field] = prop.value;
        }
      });

      // Add time window if present
      if (eventCondition.timeWindow) {
        conditions.date = {
          start: eventCondition.timeWindow[0].format('YYYY-MM-DD'),
          end: eventCondition.timeWindow[1].format('YYYY-MM-DD')
        };
      }

      // Generate JOIN clause using our configuration
      return generateJoinClause(
        eventCondition.eventType,
        eventCondition.event,
        conditions,
        baseAlias
      );
    }).filter(Boolean);

    // Generate WHERE clause from query groups
    const whereClause = generateWhereClause(queryGroups, baseAlias);

    // Combine all join clauses
    const allJoinClauses = [...relationshipJoinClauses, ...eventJoins];

    // Build the final query with all joins before the WHERE clause
    const query = `
      SELECT ${baseAlias}.*
      FROM ${baseQuery}
      ${allJoinClauses.join('\n')}
      ${whereClause ? `WHERE ${whereClause}` : ''}
    `;

    console.log('Generated SQL:', {
      type: 'Join Query',
      baseTable: baseQuery,
      joins: allJoinClauses,
      whereClause,
      fullQuery: query
    });

    return query;
  } catch (error) {
    console.error('Error building SQL with joins:', error);
    throw new Error(`Failed to build SQL query: ${error.message}`);
  }
};

/**
 * Generates a WHERE clause from query groups
 * 
 * @param {Array} queryGroups - The query groups containing rules and conditions
 * @param {string} baseAlias - The base table alias
 * @returns {string} The generated WHERE clause
 */
const generateWhereClause = (queryGroups, baseAlias = 'sa') => {
  if (!queryGroups || queryGroups.length === 0) {
    return '';
  }

  // Process each group and join with OR (since they're top-level groups)
  const groupClauses = queryGroups
    .map(group => processGroup(group, baseAlias))
    .filter(Boolean);

  if (groupClauses.length === 0) {
    return '';
  }

  return groupClauses.join(' OR ');
};

/**
 * Process a single query group to generate its SQL condition
 * 
 * @param {Object} group - The query group to process
 * @param {string} baseAlias - The base table alias
 * @returns {string} The generated SQL condition for this group
 */
const processGroup = (group, baseAlias) => {
  // Skip empty groups
  if (!group.rules || group.rules.length === 0) {
    return null;
  }

  // Process rules in this group
  const ruleClauses = group.rules
    .map(rule => processRule(rule, baseAlias, group))
    .filter(Boolean);

  // Process nested groups
  const nestedGroupClauses = group.groups && group.groups.length > 0
    ? group.groups
        .map(nestedGroup => processGroup(nestedGroup, baseAlias))
        .filter(Boolean)
    : [];

  // Combine rules and nested groups
  const allClauses = [...ruleClauses, ...nestedGroupClauses];

  if (allClauses.length === 0) {
    return null;
  }

  // Join clauses with the group's condition (AND/OR)
  const joinOperator = group.condition.toUpperCase();
  const joinedClauses = allClauses.join(` ${joinOperator} `);

  // Wrap in parentheses for proper precedence
  return `(${joinedClauses})`;
};

/**
 * Process a single rule to generate its SQL condition
 * 
 * @param {Object} rule - The rule to process
 * @param {string} baseAlias - The base table alias
 * @param {Object} group - The parent group
 * @returns {string} The generated SQL condition for this rule
 */
const processRule = (rule, baseAlias, group) => {
  // Skip incomplete rules
  if (!rule.field || !rule.operator) {
    return null;
  }

  // Handle special case for segment rules
  if (rule.type === 'segment') {
    return processSegmentRule(rule);
  }

  // Handle special case for event rules
  if (rule.isEventProperty) {
    return processEventRule(rule, group);
  }

  // Handle relationship fields (containing dots)
  if (rule.field.includes('.')) {
    const [alias, field] = rule.field.split('.');
    return formatCondition(`${alias}.${field}`, rule.operator, rule.value);
  }

  // Regular field
  return formatCondition(`${baseAlias}.${rule.field}`, rule.operator, rule.value);
};

/**
 * Process a segment rule to generate its SQL condition
 * 
 * @param {Object} rule - The segment rule to process
 * @returns {string} The generated SQL condition for this segment rule
 */
const processSegmentRule = (rule) => {
  if (rule.operator === 'included_in' && rule.value) {
    return `id IN (${rule.value})`;
  } else if (rule.operator === 'not_included_in' && rule.value) {
    return `id NOT IN (${rule.value})`;
  }
  return null;
};

/**
 * Process an event rule to generate its SQL condition
 * 
 * @param {Object} rule - The event rule to process
 * @param {Object} group - The parent group
 * @returns {string} The generated SQL condition for this event rule
 */
const processEventRule = (rule, group) => {
  // Event rules are handled through JOINs, so we don't need to add them to WHERE
  // unless they have specific conditions
  if (group.isEventGroup) {
    // For event count rules, we might need a condition
    if (rule.field === 'event_count' && rule.operator === 'greaterthan') {
      return `event_count > ${rule.value}`;
    }
  }
  return null;
};

/**
 * Format a SQL condition based on operator and value
 * 
 * @param {string} field - The field name
 * @param {string} operator - The operator (equal, notequal, etc.)
 * @param {string} value - The value to compare against
 * @returns {string} The formatted SQL condition
 */
const formatCondition = (field, operator, value) => {
  if (!value && operator !== 'is_null' && operator !== 'is_not_null') {
    return null;
  }

  switch (operator) {
    case 'equal':
      return `${field} = '${value}'`;
    case 'notequal':
      return `${field} != '${value}'`;
    case 'greaterthan':
      return `${field} > ${value}`;
    case 'lessthan':
      return `${field} < ${value}`;
    case 'contains':
      return `${field} LIKE '%${value}%'`;
    case 'in':
      const inValues = value.split(',').map(v => `'${v.trim()}'`).join(', ');
      return `${field} IN (${inValues})`;
    case 'notin':
      const notInValues = value.split(',').map(v => `'${v.trim()}'`).join(', ');
      return `${field} NOT IN (${notInValues})`;
    case 'is_null':
      return `${field} IS NULL`;
    case 'is_not_null':
      return `${field} IS NOT NULL`;
    default:
      return `${field} = '${value}'`;
  }
};

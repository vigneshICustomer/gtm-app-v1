// Convert a rule to a query condition
const ruleToCondition = (rule) => {
  if (!rule.field || !rule.operator) return null;

  // Special handling for "has_records" operator
  if (rule.operator === 'has_records') {
    const [relationTable] = rule.field.split('.');
    return `EXISTS (
      SELECT 1 
      FROM ${relationTable}
      WHERE ${relationTable}.account_id = Account.id
      GROUP BY ${relationTable}.account_id
      HAVING COUNT(*) > 1
    )`;
  }

  const value = rule.value?.trim();
  if (value === undefined || value === '') return null;

  // Handle different operators
  switch (rule.operator) {
    case 'equal':
      return `${rule.field} = '${value}'`;
    case 'notequal':
      return `${rule.field} != '${value}'`;
    case 'contains':
      return `${rule.field} LIKE '%${value}%'`;
    case 'in':
      const inValues = value.split(',').map(v => `'${v.trim()}'`).join(', ');
      return `${rule.field} IN (${inValues})`;
    case 'notin':
      const notInValues = value.split(',').map(v => `'${v.trim()}'`).join(', ');
      return `${rule.field} NOT IN (${notInValues})`;
    case 'greaterthan':
      return `${rule.field} > ${value}`;
    case 'lessthan':
      return `${rule.field} < ${value}`;
    default:
      return null;
  }
};

// Check if a rule is valid
const isValidRule = (rule) => {
  if (!rule.field || !rule.operator) return false;
  if (rule.operator === 'has_records') return true;
  return rule.value?.trim() !== undefined && rule.value?.trim() !== '';
};

// Check if a rule is a relation rule
const isRelationRule = (rule) => {
  return rule.field && rule.field.includes('.');
};

// Check if a rule uses has_records operator
const isHasRecordsRule = (rule) => {
  return rule.operator === 'has_records';
};

// Check if a group has valid relation rules
const hasValidRelationRules = (group) => {
  if (!group?.rules?.length) return false;
  return group.rules.some(rule => 
    isValidRule(rule) && isRelationRule(rule)
  );
};

// Generate query for a group
const generateGroupQuery = (group) => {
  // Skip empty groups
  if (!group || !group.rules || group.rules.length === 0) return null;

  // Filter out invalid rules and generate conditions
  const conditions = group.rules
    .filter(isValidRule)
    .map(rule => ruleToCondition(rule))
    .filter(condition => condition !== null);

  // Skip if no valid conditions
  if (conditions.length === 0) return null;

  // If there's only one condition, don't wrap in parentheses
  if (conditions.length === 1) {
    return conditions[0];
  }

  // Wrap multiple conditions in parentheses with the group's operator
  return `(${conditions.join(` ${group.condition.toUpperCase()} `)})`;
};

// Determine join type based on rules
const getJoinType = (rules, targetTable) => {
  // Check if any rule for this table uses has_records operator
  const hasRecordsForTable = rules.some(rule => 
    rule.field?.split('.')[0] === targetTable && 
    rule.operator === 'has_records'
  );

  return hasRecordsForTable ? 'INNER JOIN' : 'LEFT JOIN';
};

// Generate the complete WHERE clause
export const generateWhereClause = (rulesObject) => {
  // Handle the case where we receive the complete rules object
  const groups = rulesObject.cleanedGroups || rulesObject;
  const joins = rulesObject.joins || [];
  
  if (!groups || !Array.isArray(groups) || groups.length === 0) return '';

  // Separate relation and property groups
  const relationGroup = groups.find(g => g.isRelationship);
  const propertyGroup = groups.find(g => g.isPropertyGroup);

  const queries = [];

  // Generate query for property group
  if (propertyGroup && propertyGroup.rules?.length > 0) {
    const propertyQuery = generateGroupQuery(propertyGroup);
    if (propertyQuery) {
      queries.push(propertyQuery);
    }
  }

  // Check if relation group has valid rules
  const hasRelationRules = hasValidRelationRules(relationGroup);

  // Generate query for relation group only if it has valid rules
  if (hasRelationRules) {
    const relationQuery = generateGroupQuery(relationGroup);
    if (relationQuery) {
      queries.push(relationQuery);
    }
  }

  if (queries.length === 0) return '';

  // Only include joins if there are valid relation rules and joins provided
  const shouldIncludeJoins = hasRelationRules && joins && joins.length > 0;
  const joinClauses = shouldIncludeJoins
    ? joins.map(join => {
        // Determine join type based on rules
        const joinType = getJoinType(relationGroup.rules, join.targetTable);
        return `${joinType} ${join.targetTable} ON ${join.targetTable}.${join.targetKey} = ${join.sourceTable}.${join.sourceKey}`;
      })
    : [];

  const whereClause = `WHERE ${queries.join(' AND ')}`;
  
  // Return query with joins only if there are valid relation rules
  return shouldIncludeJoins
    ? `${joinClauses.join(' ')} ${whereClause}`
    : whereClause;
};

// Example usage:
/*
const rulesObject = {
  cleanedGroups: [
    {
      id: 'properties-group',
      condition: 'and',
      rules: [
        { field: 'Account.Name', operator: 'contains', value: 'Tech' }
      ],
      isPropertyGroup: true
    },
    {
      id: 'relations-group',
      condition: 'and',
      rules: [
        { field: 'Contact.Email', operator: 'has_records' }
      ],
      isRelationship: true
    }
  ],
  joins: [
    {
      sourceTable: 'Account',
      sourceKey: 'id',
      targetTable: 'Contact',
      targetKey: 'account_id'
    }
  ]
};

// With has_records operator:
INNER JOIN Contact ON Contact.account_id = Account.id
WHERE Account.Name LIKE '%Tech%' AND EXISTS (
  SELECT 1 
  FROM Contact 
  WHERE Contact.account_id = Account.id
  GROUP BY Contact.account_id
  HAVING COUNT(*) > 1
)

// With regular relation filter:
LEFT JOIN Contact ON Contact.account_id = Account.id
WHERE Account.Name LIKE '%Tech%' AND Contact.Email LIKE '%gmail%'

// Without relation filters:
WHERE Account.Name LIKE '%Tech%'
*/

# Custom Query Builder Documentation

## Overview
The Custom Query Builder is a React-based component that allows users to build complex SQL queries through a user-friendly interface. It supports filtering Salesforce data with both property and relation-based filters.

## Component Architecture

### 1. Component Hierarchy
```
AudienceQueryBuilder
├── CustomQueryBuilder (Properties)
│   ├── RuleGroup
│   │   └── RuleComponent
└── CustomQueryBuilder (Relations)
    ├── RuleGroup
    │   └── RuleComponent
```

### 2. Component Responsibilities

#### AudienceQueryBuilder
- Main container component
- Manages state for both property and relation filters
- Handles column data formatting
- Processes joins for relation filters
- Provides filtered columns to child components

#### CustomQueryBuilder
- Renders filter groups
- Manages group-level operations
- Handles rule additions and deletions
- Generates SQL queries

#### RuleGroup
- Renders group header with AND/OR conditions
- Manages rules within the group
- Handles group-level operations
- Provides visual hierarchy with vertical lines

#### RuleComponent
- Renders individual filter rules
- Handles field selection
- Manages operators and values
- Provides field-specific input types

## State Management

### 1. Group State Structure
```javascript
const [groups, setGroups] = useState([
  {
    id: 'relations-group',
    condition: 'and',
    rules: [],
    isRelationship: true,
    label: 'Relations Filter'
  },
  {
    id: 'properties-group',
    condition: 'and',
    rules: [],
    isPropertyGroup: true,
    label: 'Properties Filter'
  }
]);
```

### 2. State Update Flow
```javascript
// When adding a rule
handleAddRule = (groupId) => {
  setGroups(prevGroups => {
    const newGroups = prevGroups.map(group => {
      if (group.id === groupId) {
        return {
          ...group,
          rules: [...group.rules, newRule]
        };
      }
      return group;
    });
    return newGroups;
  });
};

// When deleting a rule
handleDeleteRule = (groupId, ruleIndex) => {
  setGroups(prevGroups => {
    const newGroups = prevGroups.map(group => {
      if (group.id === groupId) {
        return {
          ...group,
          rules: group.rules.filter((_, idx) => idx !== ruleIndex)
        };
      }
      return group;
    });
    return newGroups;
  });
};
```

### 3. Filter Deletion Workflow
1. User initiates rule deletion
2. Rule is removed from group's rules array
3. Group is checked for remaining rules
4. If group is relation group and has no rules:
   - All joins for that relation are removed
   - Query is regenerated without the joins
5. State is updated and UI reflects changes

## Data Flow

### 1. Initial Setup
```javascript
// Column Configuration
const formattedColumnsData = [
  {
    field: 'Account.Name',        // Field identifier
    label: 'Account Name',        // Display label
    type: 'string',              // Data type
    joinInfo: {                  // Relation information
      sourceTable: 'Account',
      sourceKey: 'id',
      targetTable: 'Contact',
      targetKey: 'account_id'
    }
  }
];

// Group Structure
const groups = [
  {
    id: 'properties-group',
    condition: 'and',
    rules: [],
    isPropertyGroup: true
  },
  {
    id: 'relations-group',
    condition: 'and',
    rules: [],
    isRelationship: true
  }
];
```

### 2. Rule Structure
```javascript
const rule = {
  field: 'Account.Name',     // Field identifier
  operator: 'contains',      // Operation type
  value: 'Tech',            // Filter value
  type: 'string'            // Data type
};
```

### 3. Generated Query Structure
```sql
-- With relation filters
SELECT DISTINCT account.*
FROM salesforce_account account
LEFT JOIN salesforce_contact contact ON contact.account_id = account.id
WHERE account.name LIKE '%Tech%'
  AND contact.email LIKE '%gmail%'

-- Without relation filters
SELECT DISTINCT account.*
FROM salesforce_account account
WHERE account.name LIKE '%Tech%'
```

## Configuration Guide

### 1. Model Configuration
```javascript
// Define your models with relationships
const models = {
  Account: {
    table: 'salesforce_account',
    primaryKey: 'id',
    fields: ['name', 'type', 'industry'],
    relationships: {
      contacts: {
        model: 'Contact',
        type: 'hasMany',
        foreignKey: 'account_id'
      },
      opportunities: {
        model: 'Opportunity',
        type: 'hasMany',
        foreignKey: 'account_id'
      }
    }
  },
  Contact: {
    table: 'salesforce_contact',
    primaryKey: 'id',
    fields: ['email', 'phone'],
    relationships: {
      account: {
        model: 'Account',
        type: 'belongsTo',
        foreignKey: 'account_id'
      }
    }
  }
};
```

### 2. Column Configuration
```javascript
// Convert models to column configuration
const generateColumns = (models) => {
  const columns = [];
  
  Object.entries(models).forEach(([modelName, model]) => {
    // Add fields
    model.fields.forEach(field => {
      columns.push({
        field: `${modelName}.${field}`,
        label: `${modelName} ${field}`,
        type: getFieldType(field),
        joinInfo: null
      });
    });

    // Add relationship fields
    Object.entries(model.relationships).forEach(([relationName, relation]) => {
      columns.push({
        field: `${relation.model}.${relationName}`,
        label: `${relation.model} ${relationName}`,
        type: 'relation',
        joinInfo: {
          sourceTable: model.table,
          sourceKey: model.primaryKey,
          targetTable: models[relation.model].table,
          targetKey: relation.foreignKey
        }
      });
    });
  });

  return columns;
};
```

### 3. Usage Example
```javascript
// Initialize the query builder
const AudienceFilterExample = () => {
  const columns = generateColumns(models);

  const handleRuleChange = (rules) => {
    // rules.groups - Contains all filter groups
    // rules.joins - Contains necessary joins
    // rules.cleanedGroups - Contains processed groups
    
    // Generate and execute query
    const query = generateWhereClause(rules);
    executeQuery(query);
  };

  return (
    <AudienceQueryBuilder
      formattedColumnsData={columns}
      handleRuleChange={handleRuleChange}
    />
  );
};
```

## Query Generation Process

1. **Rule Processing**
   - Validate rules (field, operator, value)
   - Convert rules to SQL conditions
   - Group conditions by their operators (AND/OR)

2. **Join Generation**
   - Identify required joins from relation filters
   - Determine join type based on operator:
     * Use INNER JOIN for 'has_records' operator
     * Use LEFT JOIN for other operators
   - Remove joins when relation filters are removed

3. **Join Type Selection**
```javascript
// Determine join type based on rules
const getJoinType = (rules, targetTable) => {
  // Check if any rule for this table uses has_records operator
  const hasRecordsForTable = rules.some(rule => 
    rule.field?.split('.')[0] === targetTable && 
    rule.operator === 'has_records'
  );

  return hasRecordsForTable ? 'INNER JOIN' : 'LEFT JOIN';
};
```

4. **Query Examples**
```sql
-- With has_records operator
INNER JOIN Contact ON Contact.account_id = Account.id
WHERE Account.Name LIKE '%Tech%' 
  AND EXISTS (
    SELECT 1 
    FROM Contact 
    WHERE Contact.account_id = Account.id
    GROUP BY Contact.account_id
    HAVING COUNT(*) > 1
  )

-- With regular relation filter
LEFT JOIN Contact ON Contact.account_id = Account.id
WHERE Account.Name LIKE '%Tech%' 
  AND Contact.Email LIKE '%gmail%'

-- Without relation filters
WHERE Account.Name LIKE '%Tech%'
```

[Previous content remains the same until Common Issues section]

## Common Issues and Solutions

### 1. Join Type Selection
When using the 'has_records' operator:
- INNER JOIN is automatically selected for that relation
- This ensures only records with related records are included
- More efficient than LEFT JOIN for existence checks

```javascript
// Example rule with has_records operator
const rule = {
  field: 'Contact.Email',
  operator: 'has_records'
};

// Generated query will use INNER JOIN
INNER JOIN Contact ON Contact.account_id = Account.id
WHERE EXISTS (
  SELECT 1 
  FROM Contact 
  WHERE Contact.account_id = Account.id
  GROUP BY Contact.account_id
  HAVING COUNT(*) > 1
)
```

### 2. Multiple Relations
When dealing with multiple relations:
- Each relation can have its own join type
- Join types are determined independently
- Based on the operators used for each relation

```javascript
// Example with multiple relations
const rules = [
  {
    field: 'Contact.Email',
    operator: 'has_records'
  },
  {
    field: 'Opportunity.Amount',
    operator: 'greaterthan',
    value: '1000'
  }
];

// Generated query
INNER JOIN Contact ON Contact.account_id = Account.id
LEFT JOIN Opportunity ON Opportunity.account_id = Account.id
WHERE EXISTS (
  SELECT 1 
  FROM Contact 
  WHERE Contact.account_id = Account.id
  GROUP BY Contact.account_id
  HAVING COUNT(*) > 1
)
AND Opportunity.Amount > 1000
```

## Special Operators

### 1. Has Records Operator
The 'has_records' operator is a special operator used for relation filters that checks for the existence of multiple related records. When this operator is used:

1. **Join Type**
   - Automatically uses INNER JOIN instead of LEFT JOIN
   - This ensures only records with related records are included
   - More performant than using LEFT JOIN with EXISTS

2. **Implementation**
```javascript
// Rule definition
{
  field: 'Contact.Email',
  operator: 'has_records'
}

// Join type selection
const getJoinType = (rules, targetTable) => {
  const hasRecordsForTable = rules.some(rule => 
    rule.field?.split('.')[0] === targetTable && 
    rule.operator === 'has_records'
  );
  return hasRecordsForTable ? 'INNER JOIN' : 'LEFT JOIN';
};
```

3. **Generated Query**
```sql
-- Before: Using LEFT JOIN
LEFT JOIN Contact ON Contact.account_id = Account.id
WHERE EXISTS (
  SELECT 1 
  FROM Contact 
  WHERE Contact.account_id = Account.id
  GROUP BY Contact.account_id
  HAVING COUNT(*) > 1
)

-- After: Using INNER JOIN
INNER JOIN Contact ON Contact.account_id = Account.id
WHERE EXISTS (
  SELECT 1 
  FROM Contact 
  WHERE Contact.account_id = Account.id
  GROUP BY Contact.account_id
  HAVING COUNT(*) > 1
)
```

4. **Benefits**
   - More efficient query execution
   - Clearer intent in the generated SQL
   - Better index utilization
   - Reduced memory usage during query execution

5. **Use Cases**
   - Finding accounts with multiple contacts
   - Identifying customers with multiple orders
   - Filtering for records with multiple related entries

[Rest of the previous content remains the same]

// Test cases for query generation
const { generateWhereClause } = require('./queryUtils');

// Test Case 1: Only Property Filter
const testCase1 = {
  cleanedGroups: [
    {
      id: 'properties-group',
      condition: 'and',
      rules: [
        { field: 'Account.Name', operator: 'contains', value: 'Tech' }
      ],
      isPropertyGroup: true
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

// Test Case 2: Regular Relation Filter (should use LEFT JOIN)
const testCase2 = {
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
        { field: 'Contact.Email', operator: 'contains', value: 'gmail' }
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

// Test Case 3: Has Records Operator (should use INNER JOIN)
const testCase3 = {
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

// Test Case 4: Mixed Joins (should use INNER JOIN for Contact, LEFT JOIN for Opportunity)
const testCase4 = {
  cleanedGroups: [
    {
      id: 'relations-group',
      condition: 'and',
      rules: [
        { field: 'Contact.Email', operator: 'has_records' },
        { field: 'Opportunity.Amount', operator: 'greaterthan', value: '1000' }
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
    },
    {
      sourceTable: 'Account',
      sourceKey: 'id',
      targetTable: 'Opportunity',
      targetKey: 'account_id'
    }
  ]
};

console.log('Test Case 1 (Only Property Filter):');
console.log(generateWhereClause(testCase1));

console.log('\nTest Case 2 (Regular Relation Filter - LEFT JOIN):');
console.log(generateWhereClause(testCase2));

console.log('\nTest Case 3 (Has Records Operator - INNER JOIN):');
console.log(generateWhereClause(testCase3));

console.log('\nTest Case 4 (Mixed Joins):');
console.log(generateWhereClause(testCase4));

// Option 1: Static field mapping
export const staticFieldMapping = {
  // Salesforce API field to rule field mapping
  'Industry': 'account_industry',
  'Type': 'account_type',
  'Name': 'account_name',
  'Phone': 'account_phone',
  'Website': 'account_url',
  'BillingStreet': 'account_addressstreet',
  'BillingCity': 'account_addresscity',
  'BillingState': 'account_addressstate',
  'BillingPostalCode': 'account_addresszip',
  'BillingCountry': 'account_country',
  'Salutation': 'lead.salutation',
  'GeocodeAccuracy': 'lead.geocodeaccuracy',
  'LeadSource': 'lead.leadsource',
  'Status': 'lead.status',
  'StageName': 'opp.stagename'
};

// Option 2: Semantic mapping function
export const semanticFieldMapping = (apiField, ruleField) => {
  // Remove common prefixes/suffixes and convert to lowercase
  const normalizeField = (field) => {
    return field
      .toLowerCase()
      .replace(/^account_/, '')
      .replace(/_/g, '')
      .replace(/address/, '')
      .replace(/billing/, '');
  };

  // Calculate similarity score between two strings
  const calculateSimilarity = (str1, str2) => {
    const set1 = new Set(str1.split(''));
    const set2 = new Set(str2.split(''));
    const intersection = new Set([...set1].filter(x => set2.has(x)));
    const union = new Set([...set1, ...set2]);
    return intersection.size / union.size;
  };

  const normalizedApiField = normalizeField(apiField);
  const normalizedRuleField = normalizeField(ruleField);

  // Return true if fields are semantically similar (similarity > 0.5)
  return calculateSimilarity(normalizedApiField, normalizedRuleField) > 0.9;
};

// Helper function to find matching field using either strategy
export const findMatchingField = (apiField, ruleField, useSemanticMapping = false) => {
  if (useSemanticMapping) {
    return semanticFieldMapping(apiField, ruleField);
  }
  return staticFieldMapping[apiField] === ruleField;
};

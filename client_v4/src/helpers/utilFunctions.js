import { Checkbox, DatePicker, Input, InputNumber, Select } from 'antd';
import { jwtDecode } from 'jwt-decode';
import { useRecoilValue } from 'recoil';
import { loginToken } from '../store/atoms/AuthUserAtoms.js';

const { TextArea } = Input

export const getFieldComponent = (componentName) => {
  switch (componentName) {
    case 'Input':
      return Input;
    case 'TextArea':
      return TextArea;
    case 'Checkbox':
      return Checkbox;
    case 'Select':
      return Select;
    case 'DatePicker':
      return DatePicker;
    case 'InputNumber':
      return InputNumber;
    default:
      return Input; // Fallback
  }
};

export const getSchemaName = (userToken) => {
  // const jwtToken = useRecoilValue(loginToken)
    const orgParam = new URLSearchParams(window.location.search).get('org');
        let organization = jwtDecode(userToken)?.organization_domain;
        if (orgParam) {
            const [password, orgName] = orgParam.split(' ');
            const domainPassword = import.meta.env.VITE_DOMAIN_PASSWORD;
            if (password === domainPassword) {
                organization = orgName + ".com";
            }
        }
        let schema_name;
        if (organization === "talkable.com") {
            schema_name = "talkable_master";
        } else if (organization === 'zillasecurity.com') {
            schema_name = "zillasecurity_master";
        } else if(organization.includes('icustomer') || organization.includes('pentest')) {
          schema_name = 'icustomer_master'
        } else if(organization.includes('reltio')) {
          schema_name = 'icustomer'
        }
        else {
            schema_name = "zillasecurity_master";
        }

        return schema_name
}

export const getUserName = (user_details) => {
  // const jwtToken = useRecoilValue(loginToken)

  const token = user_details
  console.log({token})
    let decodedToken
    token ? decodedToken = jwtDecode(token) : decodedToken = null
    if (decodedToken.name.includes('|')) {
      return decodedToken.name.split('|')[0]
    }
    else {
      return decodedToken.name
    }
}

export const getTenantId = (login_token) => {

  const tenantId = jwtDecode(login_token).organisation_id
  console.log("util function ", tenantId)
  if(tenantId){
    return tenantId
  } else {
    return null
  }
}

export function csvToHierarchicalObject(csvData) {
  // Helper function to generate unique IDs
  let idCounter = 0;
  const generateId = () => (++idCounter).toString().padStart(2, '0');

  // Helper function to parse CSV lines, handling quoted fields
  function parseCSVLine(line) {
    const result = [];
    let start = 0;
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      if (line[i] === '"') {
        inQuotes = !inQuotes;
      } else if (line[i] === ',' && !inQuotes) {
        result.push(line.slice(start, i).trim().replace(/^"|"$/g, ''));
        start = i + 1;
      }
    }
    result.push(line.slice(start).trim().replace(/^"|"$/g, ''));
    return result;
  }

  // Parse CSV data
  const lines = csvData.trim().split('\n');
  const headers = parseCSVLine(lines[0]);
  const data = lines.slice(1).map(parseCSVLine);

  // Create hierarchical structure
  const hierarchicalData = [];
  const entityMap = new Map();

  data.forEach((row) => {
    let currentObj = null;
    let parentObj = null;

    for (let i = 0; i < headers.length - 1; i++) {
      const category = row[i];
      if (category) {
        if (i === 0) {
          // Entity level
          if (!entityMap.has(category)) {
            const entityObj = {
              id: generateId(),
              name: category,
              expanded: true,
              subChild: [],
            };
            entityMap.set(category, entityObj);
            hierarchicalData.push(entityObj);
          }
          currentObj = entityMap.get(category);
        } else {
          // Subcategory levels
          let subCategoryObj = parentObj.subChild.find((c) => c.name === category);
          if (!subCategoryObj) {
            subCategoryObj = {
              id: `${parentObj.id}-${generateId()}`,
              name: category,
              subChild: [],
            };
            parentObj.subChild.push(subCategoryObj);
          }
          currentObj = subCategoryObj;
        }
        parentObj = currentObj;
      }
    }

    // Add the Field/Attributes as a leaf node
    const field = row[row.length - 1];
    if (field && currentObj) {
      currentObj.subChild.push({
        id: `${currentObj.id}-${generateId()}`,
        name: field,
      });
    }
  });

  return hierarchicalData;
}

export function convertToLabel(fieldName) {
  return fieldName
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function getTypeFromColumn(type, name) {
  switch (true) {
    case type === "text":
      return 'string';
    case type === "double precision":
      return 'number';
    case ["boolean", "BOOLEAN"].includes(type):
      return 'boolean';
    case ["date", "Date"].includes(name):
      return 'date';
    case ["FLOAT", "INTEGER"].includes(type):
      return 'number'
    default:
      return 'string'; // Fallback type if none of the cases match
  }
}

export function convertIfNumberForSqlQuery(str, loginToken) {
  const organization_domain = jwtDecode(loginToken).organization_domain

  // First trim any whitespace
  const trimmed = str.trim();
  
  // Check if the trimmed string matches a number pattern
  // This regex matches integers and decimals, including negative numbers
  if (/^-?\d+(\.\d+)?$/.test(trimmed)) {
    return Number(trimmed);
  } else {

     if(organization_domain === 'b2c.com') {
      return `'${str}'`;
    }
    else {
      return `"${str}"`;
    }
   
  }
}

export function getDistinctFinderSqlGenerator(query, column) {
  // Validate inputs
  if (!query || !column) {
      throw new Error("Both query and column parameters are required.");
  }

  // Extract the FROM clause and WHERE conditions from the query
  const fromClauseMatch = query.match(/FROM\s+([\s\S]+?)\s+WHERE/i);
  const whereClauseMatch = query.match(/WHERE\s+([\s\S]+)/i);

  if (!fromClauseMatch) {
      throw new Error("Unable to extract the FROM clause from the query.");
  }

  const fromClause = fromClauseMatch[1].trim();
  const whereClause = whereClauseMatch ? `WHERE ${whereClauseMatch[1].trim()}` : "";

  // Construct the distinct element query
  const distinctElementsQuery = `
      SELECT DISTINCT ${column}
      FROM ${fromClause}
      ${whereClause}
  `.trim();

  // Construct the count of distinct elements query
  const distinctCountQuery = `
      SELECT COUNT(DISTINCT ${column}) AS distinct_count
      FROM ${fromClause}
      ${whereClause}
  `.trim();

  return {
      distinctElementsQuery,
      distinctCountQuery
  };
}

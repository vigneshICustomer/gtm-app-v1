import { Client } from './Client.js'

export const saveFreshReportsInDB = async (formdata) => {
  try {
    return await Client.post("/insightsRoutes/saveFreshReport", formdata);
  } catch (err) {
    return err;
  }
};

export const fetchTableData = async (formdata) => {
  try {
    const { sqlQuery } = formdata;
    
    // Parse the SQL query to extract components
    const parsedQuery = parseSQL(sqlQuery);
    
    // Transform into secure payload
    const securePayload = {
      tableName: parsedQuery.tableName,
      columns: parsedQuery.columns,
      conditions: parsedQuery.conditions,
      orderBy: parsedQuery.orderBy,
      limit: parsedQuery.limit
    };

    return await Client.post("/insightsRoutes/displayTable", securePayload);
  } catch (err) {
    console.error('Error in fetchTableData:', err);
    return err;
  }
};

// Helper function to parse SQL query
function parseSQL(query) {
  try {
    // Remove extra whitespace and ensure lowercase for consistent parsing
    query = query.trim().toLowerCase();
    
    // Initialize result object
    const result = {
      tableName: '',
      columns: ['*'],
      conditions: [],
      orderBy: null,
      limit: null
    };

    // Extract table name
    const fromMatch = query.match(/from\s+([^\s;]+)/i);
    if (fromMatch) {
      result.tableName = fromMatch[1];
    }

    // Extract columns
    const selectMatch = query.match(/select\s+(.+?)\s+from/i);
    if (selectMatch && selectMatch[1] !== '*') {
      result.columns = selectMatch[1].split(',').map(col => col.trim());
    }

    // Extract WHERE conditions
    const whereMatch = query.match(/where\s+(.+?)(?:\s+order\s+by|\s+limit|\s*$)/i);
    if (whereMatch) {
      const conditions = whereMatch[1].split(/\s+and\s+/i);
      result.conditions = conditions.map(condition => {
        const [column, operator, ...valueParts] = condition.split(/\s+/);
        return {
          column,
          operator,
          value: valueParts.join(' ').replace(/['";]/g, '') // Clean up value
        };
      });
    }

    // Extract ORDER BY
    const orderMatch = query.match(/order\s+by\s+([^\s]+)\s+(asc|desc)?/i);
    if (orderMatch) {
      result.orderBy = {
        column: orderMatch[1],
        direction: (orderMatch[2] || 'ASC').toUpperCase()
      };
    }

    // Extract LIMIT
    const limitMatch = query.match(/limit\s+(\d+)/i);
    if (limitMatch) {
      result.limit = parseInt(limitMatch[1], 10);
    }

    return result;
  } catch (error) {
    console.error('Error parsing SQL query:', error);
    throw new Error('Invalid SQL query format');
  }
}

export const saveFiltersOfTable = async (formdata) => {
  try {
    return await Client.post("/insightsRoutes/saveFilters", formdata)
  } catch (err) {
    return err;
  }
}

export const fetchFiltersOfTable = async (formdata) => {
  try {
    return await Client.post("/insightsRoutes/fetchFilters", formdata)
  } catch (err) {
    return err;
  }
}

export const saveToDashboard = async (formdata) => {
  try {
    return await Client.post("/insightsRoutes/saveToDashboard", formdata);
  } catch (err) {
    return err;
  }
};

export const getDashboardData = async (formdata) => {
  try {
    return await Client.post("/insightsRoutes/getDashboardData", formdata);
  } catch (err) {
    return err;
  }
};

export const getQueryReport = async (formdata) => {
  try {
    return await Client.post("/insightsRoutes/getQueryReport", formdata);
  } catch (err) {
    return err;
  }
};

export const getReport = async (formdata) => {
  try {
    return await Client.post("/insightsRoutes/getReport", formdata);
  } catch (err) {
    return err;
  }
};

export const updateChartType = async (formdata) => {
  try {
    return await Client.post("/insightsRoutes/updateChartType", formdata);
  } catch (err) {
    return err;
  }
};

export const updateChartName = async (formdata) => {
  try {
    return await Client.post("/insightsRoutes/updateChartName", formdata);
  } catch (err) {
    return err;
  }
};

export const updateInsightsTable = async (formdata) => {
  try {
    return await Client.post("/insightsRoutes/updateInsightTable", formdata);
  } catch (err) {
    return err;

  }
}

export const updateDataforSpreadsheet = async (formdata) => {
  try {
    return await Client.post("/insightsRoutes/update-spreadsheet", formdata);
  } catch (err) {
    return err;

  }
}

export const getColumns = async (formdata) => {
  try {
    return await Client.post("/insightsRoutes/getColumns", formdata);
  } catch (err) {
    return err;
  }
};

export const addColumns = async (formdata) => {
  try {
    return await Client.post("/insightsRoutes/addColumns", formdata);
  } catch (err) {
    return err;
  }
};

export const liveData = async (formdata) => {
  try {
    return await Client.post("/insightsRoutes/liveTable", formdata);
  } catch (err) {
    return err;
  }
};

export const getCredits = async (formdata) => {
  try {
    return await Client.post("/insightsRoutes/getCredits", formdata);
  } catch (err) {
    return err;
  }
};

export const enrichColumns = async (formdata) => {
  try {
    return await Client.post("/insightsRoutes/enrichColumns", formdata);
  } catch (err) {
    return err;
  }
};

export const cleanAndNormalizeData = async (formdata) => {
  try {
    return await Client.post("/insightsRoutes/clean-normalize", formdata);
  } catch (err) {
    return err;
  }
}

export const peopleCleanAndNormalizeData = async (formdata) => {
  try {
    return await Client.post("/insightsRoutes/people-clean-normalize", formdata);
  } catch (err) {
    return err;
  }
}

export const validateTable = async (formdata) => {
  try {
    return await Client.post("/insightsRoutes/validate", formdata);
  } catch (err) {
    return err;
  }
};

export const deleteReport = async (formdata) => {
  try {
    return await Client.post("/insightsRoutes/deleteReport", formdata);
  } catch (err) {
    return err;
  }
};

export const removeChartFromDashboard = async (formdata) => {
  try {
    return await Client.post("/insightsRoutes/removeChartFromDashboard", formdata);
  } catch (err) {
    return err;
  }
};

export const getRemainingCredits = async (formdata) => {
  try {
    return await Client.post("/insightsRoutes/remaining-credits", formdata);
  } catch (err) {
    return err;
  }
};

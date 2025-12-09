import { Client } from './Client.js'

// Model operations
export const getModels = async (params) => {
  try {
    const queryString = new URLSearchParams({
      page: params.page || 1,
      pageSize: params.pageSize || 10,
      search: params.search || '',
      tenant_id: params.tenant_id,
      type: params?.type ? 'all' : undefined 
    }).toString();
    return await Client.get(`/models?${queryString}`);
  } catch (err) {
    return err;
  }
};

export const getSources = async (formdata) => {
  try {
    return await Client.post("/models/sources", formdata);
  } catch (err) {
    return err;
  }
};

export const getModelColumns = async (params) => {
  try {
    const queryString = new URLSearchParams(params).toString();
    return await Client.get(`/models/model-columns?${queryString}`);
  } catch (err) {
    return err;
  }
}

export const getPickListFromModelData = async (formdata) => {
  try {
    return await Client.post("/models/get-picklist-values", formdata);
  } catch (err) {
    return err;
  }
};


export const getQueryColumns = async (params) => {
  try {
    const queryString = new URLSearchParams(params).toString();
    return await Client.get(`/models/columns-of-query?${queryString}`);
  } catch (err) {
    return err;
  }
}

export const previewModelWithSqlQuery = async (formdata) => {
  try {
    return await Client.post("/models/preview-sql", formdata);
  } catch (err) {
    return err;
  }
};

export const checkPicklistEligibility = async (formdata) => {
  try {
    return await Client.post("/models/check-picklist-eligibility", formdata);
  } catch (err) {
    return err;
  }
};

export const getTableColumns = async (formdata) => {
  try {
    return await Client.post("/models/get-columns", formdata);
  } catch (err) {
    return err;
  }
};

export const createModel = async (formdata) => {
  try {
    return await Client.post("/models/create", formdata);
  } catch (err) {
    return err;
  }
};

export const getModelDetails = async (formdata) => {
  try {
    return await Client.post("/models/model-details", formdata)
  } catch (err) {
    return err;
  }
}

export const updateModelQuery = async (formdata) => {
  try {
    return await Client.post("/models/update-query", formdata)
  } catch (err) {
    return err;
  }
}

export const updateModelPicklistValues = async (formdata) => {
  try {
    return await Client.post("/models/update-picklist-values", formdata)
  } catch (err) {
    return err;
  }
}

// Model relationship operations
export const getModelRelationships = async (params) => {
  try {
    const queryString = new URLSearchParams({
      model_id: params.model_id
    }).toString();
    return await Client.get(`/models/relationships?${queryString}`);
  } catch (err) {
    return err;
  }
};

export const createModelRelationship = async (formdata) => {
  try {
    return await Client.post("/models/relationships", formdata);
  } catch (err) {
    return err;
  }
};

export const deleteModelRelationship = async (id) => {
  try {
    return await Client.delete(`/models/relationships/${id}`);
  } catch (err) {
    return err;
  }
};

// Helper functions
export const getAvailableModels = async (tenant_id) => {
  try {
    const queryString = new URLSearchParams({
      tenant_id,
      type: 'all'
    }).toString();
    return await Client.get(`/models?${queryString}`);
  } catch (err) {
    return err;
  }
};

export const getModelColumnsForRelationship = async (model_id) => {
  try {
    const queryString = new URLSearchParams({
      id: model_id
    }).toString();
    return await Client.get(`/models/model-columns?${queryString}`);
  } catch (err) {
    return err;
  }
};

export const getModelsBySourceTable = async (source_table, tenant_id) => {
  try {
    return await Client.get(`/models/by-source-table/${source_table}/${tenant_id}`);
  } catch (err) {
    return err;
  }
};

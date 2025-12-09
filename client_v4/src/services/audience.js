import { formToJSON } from 'axios';
import { Client } from './Client.js'

// User Filters operations
export const saveUserFilter = async (formdata) => {
  try {
    return await Client.post("/segment/filters", formdata);
  } catch (err) {
    return err;
  }
};

export const getUserFilters = async (tenant_id, user_email, model_id) => {
  try {
    return await Client.get(`/segment/filters?tenant_id=${tenant_id}&user_email=${user_email}&model_id=${model_id}`);
  } catch (err) {
    return err;
  }
};

export const deleteUserFilter = async (filter_id, user_email) => {
  try {
    return await Client.delete(`/segment/filters/${filter_id}?user_email=${user_email}`);
  } catch (err) {
    return err;
  }
};

// Folder operations
export const createFolder = async (formdata) => {
  try {
    return await Client.post("/audience/folders", formdata);
  } catch (err) {
    return err;
  }
};

export const getFolders = async (tenant_id) => {
  try {
    return await Client.get(`/audience/folders?tenant_id=${tenant_id}`);
  } catch (err) {
    return err;
  }
};

export const deleteFolder = async (folder_id) => {
  try {
    return await Client.delete(`/audience/folders/${folder_id}`);
  } catch (err) {
    return err;
  }
};

export const addSegmentToFolder = async (formdata) => {
  try {
    return await Client.post("/audience/folders/add-segment", formdata);
  } catch (err) {
    return err;
  }
};

//SAM Filter
export const getSAMFilterResults = async (formdata) => {
  try {
    return await Client.post("/audience/sam-filter-criteria", formdata);
  } catch (err) {
    return err;
  }
};

export const ographLookupAccounts = async (formdata) => {
  try {
    return await Client.post("/audience/sam-filter-criteria", formdata);
  } catch (err) {
    return err;
  }
}

export const searchMasterData = async (formdata) => {
    try {
      return await Client.post("/audience/search-master-data", formdata);
    } catch (err) {
      return err;
    }
  };

export const createTrainingData = async (formdata) => {
  try {
    return await Client.post("/audience/training-data", formdata);
  } catch (err) {
    return err;
  }
}

export const searchMasterDataForSegments = async (formdata) => {
    try {
      return await Client.post("/audience/search-master-data-for-segment", formdata);
    } catch (err) {
      return err;
    }
  };

export const processLookALike = async (formdata) => {
  try {
  return await Client.post("/audience/look-alike-service", formdata);
} catch (err) {
  return err
}
};


export const processLookALikeSegment = async (formdata) => {
  try {
  return await Client.post("/audience/look-alike-service-segment", formdata);
} catch (err) {
  return err
}
};

export const getSagmentFilterResults = async (formdata) => {
  try {
    const { payload, table_slug, organisation, page = 1, limit = 20 } = formdata;
    return await Client.post("/segment/segment-filter-criteria", {
      payload,
      table_slug,
      organisation,
      page,
      limit
    });
  } catch (err) {
    return err;
  }
};

export const getSagmentFilterCount = async (formdata) => {
  try {
    return await Client.post("/audience/segment-filter-criteria-count", formdata);
  } catch (err) {
    return err;
  }
};

export const saveAudienceCreateTable = async (formdata) => {
  try {
    return await Client.post("/audience/saveAudienceCreateTable", formdata);
  } catch (err) {
    return err;
  }
};

export const editAudienceDataTable = async (formdata) => {
  try {
    return await Client.post("/audience/edit-audience-signals", formdata);
  } catch (err) {
    return err;
  }
}

export const updateAudienceMetaData = async (formdata) => {
  try {
    return await Client.post("/audience/update-audience-meta", formdata);
  } catch (err) {
    return err;
  }
};

export const getAllAudience = async (formdata) => {
  try {
    return await Client.post("/audience/getAllAudience", formdata);
  } catch (err) {
    return err;
  }
};

export const getAudienceData = async (formdata) => {
  try{
    return await Client.post("/audience/getAudienceData", formdata)
  } catch(err) {
    return err;
  }
}

export const pushSegmentToSalesforce = async (formdata) => {
  try {
    return await Client.post("/audience/sf-push", formdata)
  } catch (err) {
    return err;
  }
}

export const getAllSegmentForOrganisation = async (formdata) => {
  try {
    return await Client.post("/audience/fetch-all-segments", formdata)
  } catch (err) {
    return err;
  }
}

export const getAllSegmentForModel = async (formdata) => {
  try {
    return await Client.post("/audience/fetch-segments-modelId", formdata)
  } catch (err) {
    return err;
  }
}

export const getAudienceAndSegmentStats = async (formdata) => {
  try {
    return await Client.post("/audience/stats", formdata);
  } catch (err) {
    return err;
  }
}

export const getSegmentsSyncLogs = async (formdata) => {
  try {
    return await Client.post("/audience/cloudwatch-logs", formdata);
  } catch (err) {
    return err;
  }
}

export const getSegmentTableData = async (formdata) => {
  try {
    return await Client.post("/audience/segment-table-data", formdata);
  } catch (err) {
    return err;
  }
}

export const getPicklistValues = async (formdata) => {
  try {
    return await Client.post("audience/picklist-values", formdata)
  } catch (err) {
    return err;
  }
}

export const getSegmentFields = async (formdata) => {
  try {
    return await Client.post("/audience/segment-table-fields", formdata);
  } catch (err) {
    return err;
  }
}

export const pushSegmentToMailchimp = async (formdata) => {
  try {
    return await Client.post("/audience/push-segment-to-mailchimp", formdata);
  } catch (err) {
    return err;
  }
}

import { requestCache } from '../utils/requestCache';

// Server-side AG Grid operations
export const getSegmentGridData = async (formdata) => {
  try {
    const cacheKey = requestCache.generateKey(formdata);
    const cachedResponse = requestCache.get(cacheKey);
    
    if (cachedResponse) {
      console.debug('Cache hit for grid data');
      return cachedResponse;
    }

    console.debug('Cache miss for grid data, sending request:', formdata);

    // Create a simple data object
    const data = {
      startRow: formdata.startRow || 0,
      endRow: formdata.endRow || 100,
      filterModel: formdata.filterModel || {},
      sortModel: formdata.sortModel || [],
      table_id: formdata.table_id
    };
    
    console.debug('Sending data:', data);
    const response = await Client.post("/segment/grid-data", data);
    console.debug('Response received:', response);
    requestCache.set(cacheKey, response);
    return response;
  } catch (err) {
    console.error('Error in getSegmentGridData:', err);
    throw err;
  }
};

export const getTechStackValues = async (formdata) => {
  try {
    return await Client.post("/segment/tech-stack-values", formdata);
  } catch (err) {
    return err;
  }
};

export const getColumnFilterValues = async (formdata) => {
  try {
    return await Client.post("/segment/column-filter-values", formdata);
  } catch (err) {
    return err;
  }
};

export const saveSegmentData = async (formdata) => {
  try {
    return await Client.post("/segment/save-segment-data", formdata);
  } catch (err) {
    return err;
  }
};
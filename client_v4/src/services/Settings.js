import { Client } from './Client.js'

// Organization settings

export const GetUserSetting = async(formdata) => {
    try {
        return await Client.post("/settings/getUserSetting", formdata);
    } catch (error) {
        return error;
    }
}

export const OrganizationUpdate = async(formdata) => {
    try {
        return await Client.post("/settings/updateOrganizations", formdata);
    } catch (error){
        return error;
    }
}
export const uploadLogo = async(formdata) => {
    try {
        return await Client.post("/settings/uploadLogo", formdata);
    } catch (error){
        return error;
    }
}

export const readLogo = async(formdata) => {
    try {
        return await Client.post("/settings/readLogo", formdata);
    } catch (error){
        return error;
    }
}

export const UserUpdate = async(formdata) => {
    try {
        return await Client.post("/settings/updateUser", formdata);
    } catch (error) {
        return error;
    }
}


export const PlanUpdate = async(formdata) => {
    try {
        return await Client.post("/settings/updatePlan", formdata);
    } catch (error) {
        return error;
    }
}

export const InviteUser = async(formdata) => {
    try {
        return await Client.post("/settings/inviteUser", formdata);
    } catch (error){
        return error;
    }
}

export const FetchModels = async(formdata) => {
    try {
        return await Client.post("/settings/fetchModels", formdata);
    } catch (error){
        return error;
    }
}

export const FetchCatalogue = async(formdata) => {
    try {
        return await Client.post("/settings/fetchCatalogue", formdata);
    } catch (error){
        return error;
    }
}

export const FetchCatalogueV2 = async(formdata) => {
    try {
        return await Client.post("/settings/v2/fetchCatalogue", formdata);
    } catch (error){
        return error;
    }
}

export const FetchCatalogueColumnsV2 = async(formdata) => {
    try {
        return await Client.post("/settings/v2/fetchCatalogueColumns", formdata);
    } catch (error){
        return error;
    }
}

export const SaveOgraphFields = async(formdata) => {
    try {
        return await Client.post("/settings/saveOgraphFields", formdata);
    } catch (error) {
        return error
    }
}

export const GetOgraphFields = async(formdata) => {
    try {
        return await Client.post("/settings/getOgraphFields", formdata);
    } catch (error) {
        return error;
    }
}

export const saveEnrichTemplateDraft = async (formdata) => {
    try {
      return await Client.post(`/settings/saveEnrichTemplate`, formdata);
    } catch (error) {
      return error;
    }
  };
  
  export const loadEnrichTemplate = async (formdata) => {
    try {
      return await Client.post(`/settings/loadEnrichTemplate`, formdata);
    } catch (error) {
      return error;
    }
  };
  
  export const saveCompleteTemplate = async (formdata) => {
    try {
      return await Client.post(`/settings/saveCompleteTemplate`, formdata);
    } catch (error) {
      return error;
    }
  };

  export const getEnrichTemplateData = async (formdata) => {
    try {
      return await Client.post(`/settings/getEnrichTemplateData`, formdata);
    } catch (error) {
      return error;
    }
  }


  export const editEnrichTemplateData = async (formdata) => {
    try {
      return await Client.post(`/settings/editEnrichTemplateData`, formdata);
    } catch (error) {
      return error;
    }
  }
export const updateMemberInvite = async(formdata) => {
    try {
        return await Client.post("/settings/updateMemberInvite", formdata);
    } catch (error){
        return error;
    }
}

export const getMembersData = async(formdata) => {
    try {
        return await Client.post("/settings/getInvitedMemberData", formdata);
    } catch (error){
        return error;
    }
}
export const updateRole = async(formdata) => {
    try {
        return await Client.post("/settings/updateRole", formdata);
    } catch (error){
        return error;
    }
}
export const getAPI = async() => {
    try {
        return await Client.get("/settings/api");
    } catch (error){
        return error;
    }
}

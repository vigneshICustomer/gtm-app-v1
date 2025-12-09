import { Client } from './Client.js'

export const GetPicklistValues = async (formdata) => {
  try {
    return await Client.post("/champion/getPicklistValues", formdata);
  } catch (err) {
    return err;
  }
};

export const CheckAccountExists = async (formdata) => {
  try {
    return await Client.post("/champion/checkAccountExists", formdata);
  } catch (err) {
    return err;
  }
}

export const CreateTempTable = async (formdata) => {
  try {
    return await Client.post("/champion/createTempTable", formdata);
  } catch (err) {
    return err;
  }
}

export const InsertIntoTempTable = async (formdata) => {
  try {
    return await Client.post("/champion/insertIntoTempTable", formdata);
  } catch (err) {
    return err;
  }
}

export const SfPush = async (formdata) => {
  try {
    return await Client.post("/champion/sfPush", formdata);
  } catch (err) {
    return err;
  }
}

export const DropCreatedTable = async (formdata) => {
  try {
    return await Client.post("/champion/dropCreatedTable", formdata);
  } catch (err) {
    return err;
  }
}

export const CheckWorkflow = async (formdata) => {
  try {
    return await Client.post("/workflows/checkWorkflow", formdata);
  } catch (err) {
    return err;
  }
}

export const InsertWorkflows = async (formdata) => {
  try {
    return await Client.post("/workflows", formdata);
  } catch (err) {
    return err;
  }
}

export const StopWorkflow = async (formdata) => {
  try {
    return await Client.post("/workflows/stopWorkflow", formdata);
  } catch (err) {
    return err;
  }
}

export const Events = async (formdata) => {
  try {
    return await Client.post("/workflows/workflowId/logs", formdata);
  } catch (err) {
    return err;
  }
}

export const CheckProcessingRecords = async (formdata) => {
  try {
    return await Client.post("/workflows/checkProcessingRecords", formdata);
  } catch (err) {
    return err;
  }
}

export const GetWorkflows = async (formdata) => {
  try {
    return await Client.post("/workflows/getWorkflows", formdata);
  } catch (err) {
    return err;
  }
}

export const GetRecords = async (formdata) => {
  try {
    return await Client.post("/workflows/getRecords", formdata);
  } catch (err) {
    return err;
  }
}

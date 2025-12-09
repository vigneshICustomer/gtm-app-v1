import { Client } from "./Client.js";

export const SessionPersistence = async (formdata) => {
  try {
    return await Client.get("/session/persist", formdata);
  } catch (error) {
    return error;
  }
};

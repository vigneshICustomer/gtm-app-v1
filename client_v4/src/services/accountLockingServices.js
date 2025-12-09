import { Client } from "./Client.js";

const InsertIP = async (formdata) => {
  try {
    return await Client.post("/acc-lock/insert-ip", formdata);
  } catch (error) {
    return error;
  }
};

const CheckAndIncreaseTries = async (formdata) => {
  try {
    return await Client.post(
      `/acc-lock/increase-tries?id=${formdata?.id}`,
      formdata
    );
  } catch (error) {
    return error;
  }
};

const DropIP = async (formdata) => {
  try {
    return await Client.post(`/acc-lock/drop-ip`, formdata);
  } catch (error) {
    return error;
  }
};

export { InsertIP, CheckAndIncreaseTries, DropIP };

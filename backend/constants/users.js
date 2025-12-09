import { users_table } from "../environments/tableConfig.js";

const getFullUserRecordById = `SELECT * FROM ${users_table.schemaTableName} where ${users_table.id} = $1`;

const getUsersListByIds = `SELECT * FROM ${users_table.schemaTableName} where ${users_table.id} = ANY($1::uuid[])`;

export const USER_QUERY = {
  getFullUserRecordById,
  getUsersListByIds,
};

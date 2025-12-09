import httpStatus from "http-status";
import ApiError from "./ApiError.js";
import { connection } from "../connection/pg.js";
import { WORKSPACE_QUERY } from "../constants/workspace.js";
import {
  permissions_table,
  plan_resources_table,
  role_permissions_table,
  roles_table,
  workspace_users_table,
} from "../environments/tableConfig.js";

export const createDefaultRoleByPlan = async (
  connection,
  plan_id,
  workspace_id
) => {
  const planResources = await connection.query(
    `SELECT * from ${plan_resources_table.schemaTableName} WHERE ${plan_resources_table.plan_id}=$1`,
    [plan_id]
  );

  if (planResources.rowCount === 0) {
    throw new ApiError(
      httpStatus.BAD_REQUEST,
      "No resource associated with this plan"
    );
  }

  const resourceIds = planResources.rows.map((ele) => ele.resource_id);

  const permissions = await connection.query(
    `SELECT ${permissions_table.permission_id} FROM ${permissions_table.schemaTableName} WHERE ${permissions_table.resource_id} = ANY($1::uuid[])`,
    [resourceIds]
  );

  const customRoleResult = await connection.query(
    `INSERT INTO ${roles_table.schemaTableName} (role_name, role_description, role_type, workspace_id)
         VALUES ($1, $2, $3, $4) RETURNING *`,
    ["Default", "Default Admin full access", "default", workspace_id]
  );

  const customRoleRecord = customRoleResult.rows[0];
  const permissionIds = permissions.rows.map((row) => row.permission_id);

  // Prepare bulk insert for role_permissions
  const rolePermissionsValues = [];
  const placeholders = permissionIds
    .map((_, index) => {
      rolePermissionsValues.push(
        customRoleRecord.role_id,
        permissionIds[index]
      );
      return `($${index * 2 + 1}, $${index * 2 + 2})`;
    })
    .join(", ");

  const insertRolePermissionsQuery = `
        INSERT INTO ${role_permissions_table.schemaTableName} (role_id, permission_id)
        VALUES ${placeholders}
      `;

  await connection.query(insertRolePermissionsQuery, rolePermissionsValues);

  return customRoleRecord;
};

export const getAllowedResourceAndPermissionByPlan = async (
  connection,
  plan_id
) => {
  const planResources = await connection.query(
    `SELECT * from ${plan_resources_table.schemaTableName} WHERE ${plan_resources_table.plan_id}=$1`,
    [plan_id]
  );

  if (planResources.rowCount === 0) {
    throw new ApiError(
      httpStatus.BAD_REQUEST,
      "No resource associated with this plan"
    );
  }

  const resourceIds = planResources.rows.map((ele) => ele.resource_id);

  const permissions = await connection.query(
    `SELECT ${permissions_table.permission_id} FROM ${permissions_table.schemaTableName} WHERE ${permissions_table.resource_id} = ANY($1::uuid[])`,
    [resourceIds]
  );

  const permissionIds = permissions.rows.map((row) => row.permission_id);

  return {
    resourceIds,
    permissionIds,
  };
};

export const checkPermissions = async (user_id, workspace_id, permissions) => {
  try {
    const workspaceUserRecord = (
      await connection.query(
        `SELECT * FROM ${workspace_users_table.schemaTableName} WHERE ${workspace_users_table.workspace_id}=$1 AND ${workspace_users_table.user_id}=$2`,
        [workspace_id, user_id]
      )
    ).rows[0];
    if (!workspaceUserRecord) {
      throw new ApiError(
        httpStatus.UNAUTHORIZED,
        "User is not found in this workspace"
      );
    }
    const roleRecord = (
      await connection.query(WORKSPACE_QUERY.getRoleById, [
        workspaceUserRecord.role_id,
      ])
    ).rows[0];
    if (!roleRecord?.permissions?.length) {
      throw new ApiError(httpStatus.UNAUTHORIZED, "Access denied");
    }
    const rolePermissionRecords = roleRecord.permissions;
    const rolePermissions = getPermissionsSlug(rolePermissionRecords);
    console.log(rolePermissions, permissions);
    if (permissions.some((ele) => !rolePermissions.includes(ele))) {
      throw new ApiError(httpStatus.UNAUTHORIZED, "Access denied");
    }
  } catch (err) {
    console.error(err);
    if (err instanceof ApiError) {
      throw err;
    }
    throw new ApiError(
      httpStatus.INTERNAL_SERVER_ERROR,
      "Failed to validate user access"
    );
  }
};

export const getUserPermissions = async (user_id, workspace_id) => {
  const workspaceUserRecord = (
    await connection.query(
      `SELECT * FROM ${workspace_users_table.schemaTableName} WHERE ${workspace_users_table.workspace_id}=$1 AND ${workspace_users_table.user_id}=$2`,
      [workspace_id, user_id]
    )
  ).rows[0];
  if (!workspaceUserRecord) {
    throw new ApiError(
      httpStatus.UNAUTHORIZED,
      "User is not found in this workspace"
    );
  }

  const roleRecord = (
    await connection.query(WORKSPACE_QUERY.getRoleById, [
      workspaceUserRecord.role_id,
    ])
  ).rows[0];
  if (!roleRecord?.permissions?.length) {
    throw new ApiError(
      httpStatus.UNAUTHORIZED,
      "User has no permissions in this workpace"
    );
  }
  return roleRecord.permissions;
};

export const getPermissionsSlug = (rolePermissionRecords) => {
  const rolePermissions = [];
  rolePermissions.push(
    ...rolePermissionRecords.map(
      (permission) =>
        `${permission.resource.resource_name}.${permission.permission_name}`
    )
  );
  return rolePermissions;
};

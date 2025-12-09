import httpStatus from "http-status";
import catchAsync from "../utils/catchAsync.js";
import { connection } from "../connection/pg.js";
import { USER_QUERY } from "../constants/users.js";
import ApiError from "../utils/ApiError.js";
import {
  plans_table,
  role_permissions_table,
  roles_table,
  subscriptions_table,
  users_table,
  workspace_users_table,
  workspaces_table,
} from "../environments/tableConfig.js";
import { WORKSPACE_QUERY } from "../constants/workspace.js";
import {
  createDefaultRoleByPlan,
  getAllowedResourceAndPermissionByPlan,
  getPermissionsSlug,
  getUserPermissions,
} from "../utils/workspace.js";

export const createWorkspace = catchAsync(async (req, res) => {
  const { workspace_name } = req.body;
  try {
    // Start a transaction
    await connection.query("BEGIN");

    const userRecord = req.user;

    if (!userRecord?.organisation_id) {
      throw new ApiError(
        httpStatus.BAD_REQUEST,
        "User is not associated with any organisation"
      );
    }

    if (!userRecord?.is_super_admin) {
      throw new ApiError(
        httpStatus.UNAUTHORIZED,
        "User is not allowed to create workspace"
      );
    }
    const planRecord = (
      await connection.query(
        `SELECT p.plan_id from ${subscriptions_table.schemaTableName} subs INNER JOIN ${plans_table.schemaTableName} p ON p.plan_id = subs.plan_id WHERE subs.${subscriptions_table.organisation_id}=$1`,
        [userRecord.organisation_id]
      )
    ).rows[0];

    const workspaceResult = await connection.query(
      `INSERT INTO ${workspaces_table.schemaTableName} (${workspaces_table.workspace_name}, ${workspaces_table.organisation_id}, ${workspaces_table.created_by}) VALUES ($1, $2, $3) RETURNING *`,
      [workspace_name, userRecord.organisation_id, req.user.id]
    );

    const workspaceRecord = workspaceResult.rows[0];

    const defaultAdminRole = await createDefaultRoleByPlan(
      connection,
      planRecord.plan_id,
      workspaceRecord.workspace_id
    );

    await connection.query(
      `INSERT INTO ${workspace_users_table.schemaTableName} (${workspace_users_table.user_id}, ${workspace_users_table.workspace_id}, ${workspace_users_table.role_id}) VALUES ($1, $2, $3)`,
      [req.user.id, workspaceRecord.workspace_id, defaultAdminRole.role_id]
    );

    const finalResponse = {
      ...workspaceRecord,
    };
    // Commit the transaction
    await connection.query("COMMIT");
    res.status(httpStatus.CREATED).json({ data: finalResponse });
  } catch (error) {
    // Rollback the transaction in case of error
    await connection.query("ROLLBACK");
    console.error(error);
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(
      httpStatus.INTERNAL_SERVER_ERROR,
      "Unable to create workspace at the moment"
    );
  }
});

export const addUserToWorkspace = catchAsync(async (req, res) => {
  const { workspace_id } = req.params;
  const { role_id, member_id } = req.body;
  try {
    // Start a transaction
    await connection.query("BEGIN");

    const memberRecord = (
      await connection.query(USER_QUERY.getFullUserRecordById, [member_id])
    ).rows[0];

    if (!memberRecord) {
      throw new ApiError(httpStatus.BAD_REQUEST, "Invalid member details");
    }

    const userRecord = req.user;

    if (
      memberRecord.organisation_id &&
      memberRecord.organisation_id !== userRecord.organisation_id
    ) {
      throw new ApiError(
        httpStatus.FORBIDDEN,
        "Cannot add members from other organisation"
      );
    }

    const workspaceRecord = (
      await connection.query(
        `SELECT * FROM ${workspaces_table.schemaTableName} where ${workspaces_table.workspace_id} = $1`,
        [workspace_id]
      )
    ).rows[0];

    if (!workspaceRecord) {
      throw new ApiError(httpStatus.BAD_REQUEST, "Invalid workspace");
    }

    const roleRecord = (
      await connection.query(
        `SELECT * FROM ${roles_table.schemaTableName} where ${roles_table.role_id} = $1`,
        [role_id]
      )
    ).rows[0];

    if (!roleRecord) {
      throw new ApiError(httpStatus.BAD_REQUEST, "Invalid role");
    }

    if (
      roleRecord.role_type !== "default" &&
      roleRecord?.workspace_id !== workspace_id
    ) {
      throw new ApiError(
        httpStatus.BAD_REQUEST,
        "Role does not exists in this workspace"
      );
    }
    if (!memberRecord?.organisation_id) {
      await connection.query(
        `UPDATE ${users_table.schemaTableName} SET ${users_table.organisation_id}=$1 where ${users_table.id} = $2`,
        [userRecord.organisation_id, member_id]
      );
    }

    await connection.query(
      `INSERT INTO ${workspace_users_table.schemaTableName} (${workspace_users_table.user_id}, ${workspace_users_table.workspace_id}, ${workspace_users_table.role_id}) VALUES ($1, $2, $3)`,
      [member_id, workspace_id, role_id]
    );

    // Commit the transaction
    await connection.query("COMMIT");
    res
      .status(httpStatus.CREATED)
      .json({ message: "User is added to the workspaces successfully!" });
  } catch (error) {
    // Rollback the transaction in case of error
    await connection.query("ROLLBACK");
    console.error(error);
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(
      httpStatus.INTERNAL_SERVER_ERROR,
      "Unable to add user to workspace"
    );
  }
});

export const getWorkspaceUsers = catchAsync(async (req, res) => {
  try {
    const { workspace_id } = req.params;
    const { limit = 20, page = 1, email } = req.query;

    // Calculate offset based on page number and page size
    const offset = (page - 1) * limit;

    // Base query
    let query = `
          SELECT 
            wu.user_id, 
            wu.workspace_id, 
            u.name AS user_name, 
            u.username, 
            u.email, 
            r.role_name, 
            r.role_description,
            r.role_id
          FROM 
            ${workspace_users_table.schemaTableName} wu
          JOIN 
            ${users_table.schemaTableName} u ON wu.user_id = u.id
          JOIN 
            ${roles_table.schemaTableName} r ON wu.role_id = r.role_id
          WHERE wu.workspace_id = $1 
        `;

    // Parameters array
    const params = [workspace_id, limit, offset];

    // If email is provided, add a WHERE clause
    if (email) {
      query += ` AND u.email ILIKE $4`;
      params.push(`%${email}%`);
    }

    // Add ordering, limit, and offset
    query += `
          ORDER BY u.name
          LIMIT $2 OFFSET $3;
        `;
    // Execute the query with pagination parameters and optional email filter
    const result = await connection.query(query, params);
    res.status(httpStatus.OK).json({ data: result.rows });
  } catch (err) {
    console.error(err);
    throw new ApiError(
      httpStatus.INTERNAL_SERVER_ERROR,
      "Failed to fetch workspace users"
    );
  }
});

export const getWorkspaceRoles = catchAsync(async (req, res) => {
  const { workspace_id } = req.params;

  const workspaceRecord = (
    await connection.query(
      `SELECT * FROM ${workspaces_table.schemaTableName} where ${workspaces_table.workspace_id} = $1`,
      [workspace_id]
    )
  ).rows[0];

  if (!workspaceRecord) {
    throw new ApiError(httpStatus.BAD_REQUEST, "Invalid workspace");
  }

  const roles = (
    await connection.query(WORKSPACE_QUERY.getRoles, [workspace_id])
  ).rows;

  res.status(httpStatus.OK).json({ data: roles });
});

export const createCustomRole = catchAsync(async (req, res) => {
  try {
    const { workspace_id } = req.params;
    const { role_name, role_description, permissions } = req.body;
    // Start a transaction
    await connection.query("BEGIN");

    const workspaceRecord = (
      await connection.query(
        `SELECT * FROM ${workspaces_table.schemaTableName} where ${workspaces_table.workspace_id} = $1`,
        [workspace_id]
      )
    ).rows[0];

    if (!workspaceRecord) {
      throw new ApiError(httpStatus.BAD_REQUEST, "Invalid workspace");
    }

    const customRoleResult = await connection.query(
      `INSERT INTO ${roles_table.schemaTableName} (role_name, role_description, role_type, workspace_id)
         VALUES ($1, $2, $3, $4) RETURNING role_id`,
      [role_name, role_description, "custom", workspace_id]
    );

    const customRoleId = customRoleResult.rows[0].role_id;

    if (!permissions?.length) {
      await connection.query("COMMIT");
      return res
        .status(httpStatus.CREATED)
        .json({ message: "Role has been added successfully" });
    }

    const planRecord = (
      await connection.query(
        `SELECT p.plan_id from ${subscriptions_table.schemaTableName} subs INNER JOIN ${plans_table.schemaTableName} p ON p.plan_id = subs.plan_id WHERE subs.${subscriptions_table.organisation_id}=$1`,
        [req.user.organisation_id]
      )
    ).rows[0];

    const { permissionIds: allowedPermissionIds } =
      await getAllowedResourceAndPermissionByPlan(
        connection,
        planRecord.plan_id
      );

    const forbiddenPermissionExist = permissions.some(
      (ele) => !allowedPermissionIds.includes(ele)
    );

    if (forbiddenPermissionExist) {
      throw new ApiError(
        httpStatus.BAD_REQUEST,
        "Some permissions are forbidden for your plan"
      );
    }
    // Prepare bulk insert for role_permissions
    const rolePermissionsValues = [];
    const placeholders = permissions
      .map((_, index) => {
        rolePermissionsValues.push(customRoleId, permissions[index]);
        return `($${index * 2 + 1}, $${index * 2 + 2})`;
      })
      .join(", ");

    const insertRolePermissionsQuery = `
        INSERT INTO ${role_permissions_table.schemaTableName} (role_id, permission_id)
        VALUES ${placeholders}
      `;

    await connection.query(insertRolePermissionsQuery, rolePermissionsValues);

    await connection.query("COMMIT");

    res
      .status(httpStatus.CREATED)
      .json({ message: "Role has been added successfully" });
  } catch (err) {
    console.error(err);
    // Rollback the transaction in case of error
    await connection.query("ROLLBACK");
    if (err instanceof ApiError) {
      throw err;
    }
    throw new ApiError(
      httpStatus.INTERNAL_SERVER_ERROR,
      "Unable to create role at the moment"
    );
  }
});

export const updateCustomeRole = catchAsync(async (req, res) => {
  try {
    const { role_id, workspace_id } = req.params;
    const { role_name, permissions } = req.body;

    // Start a Transaction
    await connection.query("BEGIN");

    const roleRecord = (
      await connection.query(
        `SELECT role_id, role_name FROM ${roles_table.schemaTableName} WHERE ${roles_table.role_id}=$1 AND ${roles_table.workspace_id}=$2 AND ${roles_table.role_type}=$3`,
        [role_id, workspace_id, "custom"]
      )
    ).rows[0];

    if (!roleRecord) {
      throw new ApiError(
        httpStatus.BAD_REQUEST,
        "Invalid request for update role"
      );
    }

    if (role_name !== roleRecord.role_name) {
      await connection.query(
        `UPDATE ${roles_table.schemaTableName} SET ${roles_table.role_name}=$1 WHERE ${roles_table.role_id}=$2`,
        [role_name, role_id]
      );
    }

    if (!permissions) {
      // If the update was only for role name then exit
      await connection.query("COMMIT");
      return res
        .status(httpStatus.OK)
        .json({ message: "Role updated successfully" });
    }

    const planRecord = (
      await connection.query(
        `SELECT p.plan_id from ${subscriptions_table.schemaTableName} subs INNER JOIN ${plans_table.schemaTableName} p ON p.plan_id = subs.plan_id WHERE subs.${subscriptions_table.organisation_id}=$1`,
        [req.user.organisation_id]
      )
    ).rows[0];

    const { permissionIds: allowedPermissionIds } =
      await getAllowedResourceAndPermissionByPlan(
        connection,
        planRecord.plan_id
      );

    const forbiddenPermissionExist = permissions.some(
      (ele) => !allowedPermissionIds.includes(ele)
    );

    if (forbiddenPermissionExist) {
      throw new ApiError(
        httpStatus.BAD_REQUEST,
        "Some permissions are forbidden for your plan"
      );
    }

    await connection.query(
      `DELETE FROM ${role_permissions_table.schemaTableName} WHERE ${role_permissions_table.role_id}=$1`,
      [role_id]
    );

    // Prepare bulk insert for role_permissions
    const rolePermissionsValues = [];
    const placeholders = permissions
      .map((_, index) => {
        rolePermissionsValues.push(role_id, permissions[index]);
        return `($${index * 2 + 1}, $${index * 2 + 2})`;
      })
      .join(", ");

    const insertRolePermissionsQuery = `
            INSERT INTO ${role_permissions_table.schemaTableName} (role_id, permission_id)
            VALUES ${placeholders}
          `;

    await connection.query(insertRolePermissionsQuery, rolePermissionsValues);
    await connection.query("COMMIT");

    res.status(httpStatus.OK).json({ message: "Role updated successfully" });
  } catch (err) {
    console.error(err);
    await connection.query("ROLLBACK");
    if (err instanceof ApiError) {
      throw err;
    }
    throw new ApiError(
      httpStatus.INTERNAL_SERVER_ERROR,
      "Unable to create role at the moment"
    );
  }
});

export const updateWorkspaceUserRole = catchAsync(async (req, res) => {
  const { workspace_id } = req.params;

  const { member_id, role_id } = req.body;

  const workspaceUserRecord = (
    await connection.query(
      `SELECT * from ${workspace_users_table.schemaTableName} where ${workspace_users_table.user_id} = $1 AND ${workspace_users_table.workspace_id} = $2`,
      [member_id, workspace_id]
    )
  ).rows[0];

  if (!workspaceUserRecord) {
    throw new ApiError(httpStatus.BAD_REQUEST, "No such user exists");
  }

  await connection.query(
    `UPDATE ${workspace_users_table.schemaTableName} SET ${workspace_users_table.role_id} = $3 where ${workspace_users_table.user_id} = $1 and ${workspace_users_table.workspace_id} = $2`,
    [member_id, workspace_id, role_id]
  );

  res.status(httpStatus.OK).json({ message: "User role updated successfully" });
});

export const getUserDetails = catchAsync(async (req, res) => {
  const { workspace_id } = req.params;
  const user_id = req.user.id;

  const permissionRecords = await getUserPermissions(user_id, workspace_id);
  const permissionsSlug = getPermissionsSlug(permissionRecords);

  res.status(httpStatus.OK).json({ data: { permissions: permissionsSlug } });
});

export const getUserAllocatedWorkspaces = catchAsync(async (req, res) => {
  const workspaces = (
    await connection.query(
      `SELECT w.workspace_id, w.workspace_name FROM ${workspace_users_table.schemaTableName} wu INNER JOIN ${workspaces_table.schemaTableName} w ON w.workspace_id = wu.workspace_id WHERE wu.user_id=$1`,
      [req.user.id]
    )
  ).rows;
  res.status(httpStatus.OK).json({ data: workspaces });
});

export const getWorkspaceResourceAndPermissions = catchAsync(
  async (req, res) => {
    const userRecord = req.user;
    const planRecord = (
      await connection.query(
        `SELECT p.plan_id from ${subscriptions_table.schemaTableName} subs INNER JOIN ${plans_table.schemaTableName} p ON p.plan_id = subs.plan_id WHERE subs.${subscriptions_table.organisation_id}=$1`,
        [userRecord.organisation_id]
      )
    ).rows[0];

    console.log(planRecord);

    const resources = (
      await connection.query(WORKSPACE_QUERY.getResourceAndPermissionByPlanId, [
        planRecord.plan_id,
      ])
    ).rows;
    res.status(httpStatus.OK).json({ data: resources });
  }
);

export const getOrgWorkspaces = catchAsync(
  async (req, res) => {
    const { org_id } = req.body;
    const resources = (
      await connection.query(`SELECT * FROM ${workspaces_table.schemaTableName} WHERE ${workspaces_table.organisation_id} = $1`, [
        org_id,
      ])
    ).rows;
    res.status(httpStatus.OK).json({ data: resources });
  }
);

export const getUserWorkspaces = catchAsync(
  async (req, res) => {
    const { user_id } = req.body;
    const resources = (
      await connection.query(`SELECT * FROM ${workspace_users_table.schemaTableName} WHERE ${workspace_users_table.user_id} = $1`, [
        user_id,
      ])
    ).rows;
    res.status(httpStatus.OK).json({ data: resources });
  }
);

export const createInstance = catchAsync(
  async (req, res) => {
    const { workspace_name, organisation_id, user_id } = req.body;
    const workspaceResult = await connection.query(
      `INSERT INTO ${workspaces_table.schemaTableName} (${workspaces_table.workspace_name}, ${workspaces_table.organisation_id}, ${workspaces_table.created_by}) VALUES ($1, $2, $3) RETURNING *`,
      [workspace_name, organisation_id, user_id]
    );
    const workspaceRecord = workspaceResult.rows[0];
    const defaultAdminRole = await createDefaultRoleByPlan(
      connection,
      "8c51e077-e1f4-487f-992b-3a0238b164f3",
      workspaceRecord.workspace_id
    );
    await connection.query(
      `INSERT INTO ${workspace_users_table.schemaTableName} (${workspace_users_table.user_id}, ${workspace_users_table.workspace_id}, ${workspace_users_table.role_id}, ${workspace_users_table.is_admin}) VALUES ($1, $2, $3, $4)`,
      [
        user_id,
        workspaceRecord.workspace_id,
        defaultAdminRole.role_id,
        true,
      ]
    );
    res.status(httpStatus.OK).json({ status: 200, workspace_id: workspaceRecord.workspace_id });
  }
);

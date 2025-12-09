import {
  permissions_table,
  resources_table,
  role_permissions_table,
  roles_table,
} from "../environments/tableConfig.js";

const getRoles = `SELECT 
    r.role_id,
    r.role_name,
    r.role_description,
    r.role_type,
    COALESCE(
        JSON_AGG(
            JSON_BUILD_OBJECT(
                'permission_id', p.permission_id,
                'permission_name', p.permission_name,
                'resource', JSON_BUILD_OBJECT(
                    'resource_id', res.resource_id,
                    'resource_name', res.resource_name,
                    'resource_description', res.resource_description
                )
            )
        ) FILTER (WHERE p.permission_id IS NOT NULL), 
        '[]'
    ) AS permissions
    FROM 
        ${roles_table.schemaTableName} r
    LEFT JOIN 
        ${role_permissions_table.schemaTableName} rp ON r.role_id = rp.role_id
    LEFT JOIN 
        ${permissions_table.schemaTableName} p ON rp.permission_id = p.permission_id
    LEFT JOIN 
        ${resources_table.schemaTableName} res ON p.resource_id = res.resource_id
    WHERE 
        r.workspace_id = $1
    GROUP BY 
        r.role_id
    ORDER BY 
        r.role_name;
    `;

const getRoleById = `SELECT 
    r.role_id,
    r.role_name,
    r.role_description,
    r.role_type,
    COALESCE(
        JSON_AGG(
            JSON_BUILD_OBJECT(
                'permission_id', p.permission_id,
                'permission_name', p.permission_name,
                'resource', JSON_BUILD_OBJECT(
                    'resource_id', res.resource_id,
                    'resource_name', res.resource_name,
                    'resource_description', res.resource_description
                )
            )
        ) FILTER (WHERE p.permission_id IS NOT NULL), 
        '[]'
    ) AS permissions
    FROM 
        ${roles_table.schemaTableName} r
    LEFT JOIN 
        ${role_permissions_table.schemaTableName} rp ON r.role_id = rp.role_id
    LEFT JOIN 
        ${permissions_table.schemaTableName} p ON rp.permission_id = p.permission_id
    LEFT JOIN 
        ${resources_table.schemaTableName} res ON p.resource_id = res.resource_id
    WHERE 
        r.role_id = $1
    GROUP BY 
        r.role_id
    `;

const getResourceAndPermissionByPlanId = `
    SELECT 
      r.resource_id,
      r.resource_name,
      r.resource_description,
      r.created_at AS resource_created_at,
      r.updated_at AS resource_updated_at,
      COALESCE(
        json_agg(
          json_build_object(
            'permission_id', p.permission_id,
            'permission_name', p.permission_name,
            'created_at', p.created_at,
            'updated_at', p.updated_at
          )
        ) FILTER (WHERE p.permission_id IS NOT NULL), 
        '[]'
      ) AS permissions
    FROM dev.plan_resources pr
    JOIN dev.resources r ON pr.resource_id = r.resource_id
    LEFT JOIN dev.permissions p ON r.resource_id = p.resource_id
    WHERE pr.plan_id = $1
    GROUP BY r.resource_id
    ORDER BY r.resource_name;
  `;

export const USER_PERMISSIONS = {
  WORKSPACE_SETTINGS: {
    USERS: "workspace_settings.users",
    ROLES: "workspace_settings.roles",
  },
  CRM_AUDIT: {
    ASK_QUESTION: "crm_audit.ask_question",
    LAUNCH_APP: "crm_audit.launch_app",
    INSIGHTS: "crm_audit.insights",
    RESOURCES: "crm_audit.resources",
    DASHBOARD: "crm_audit.dashboard",
  },
  CO_PILOT: {
    CHAT: "co_pilot.chat",
    TABLES: "co_pilot.tables",
    FILES: "co_pilot.files",
    REPORTS: "co_pilot.reports",
    DASHBOARD: "co_pilot.dashboard",
  },
  AGENTS: {
    LIBRARY: "agents.library",
    NODES: "agents.nodes",
    CREATE_WORKFLOW: "agents.create_workflow",
    DEPLOY_WORKFLOW: "agents.deploy_workflow",
    FILES: "agents.files",
    LOGS: "agents.logs",
    DASHBOARD: "agents.dashboard",
  },
  LIVE_SYNC: {
    VIEW: "live_sync.view",
    WRITE: "live_sync.write",
  },
  AUDIENCE: {
    DISCOVER: "audience.discover",
    CREATE: "audience.create",
  },
  ANALYTICS: {
    VIEW: "analytics.view",
  },
};

export const WORKSPACE_QUERY = {
  getRoles,
  getRoleById,
  getResourceAndPermissionByPlanId,
};

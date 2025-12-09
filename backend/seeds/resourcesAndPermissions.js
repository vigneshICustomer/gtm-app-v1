// import { pool } from "../connection/pg_pool.js";
import { connection } from "../connection/pg.js";


// Data to seed with descriptions
const resourcesAndPermissions = [
  {
    resource_name: "workspace_settings",
    resource_description: "Workspace settings permissions",
    permissions: ["roles", "users"],
  },
  {
    resource_name: "crm_audit",
    resource_description:
      "A review and evaluation of CRM systems to ensure effective management of customer relationships and sales processes.",
    permissions: [
      "ask_question",
      "launch_app",
      "insights",
      "resources",
      "dashboard",
    ],
  },
  {
    resource_name: "co_pilot",
    resource_description:
      "Supportive tool designed to enhance user experience with features like advanced search, task automation, and data visualization.",
    permissions: ["chat", "tables", "files", "reports", "dashboard"],
  },
  {
    resource_name: "agents",
    resource_description:
      "Entities or tools responsible for tasks such as managing libraries, creating and deploying workflows, and logging activities.",
    permissions: [
      "library",
      "nodes",
      "create_workflow",
      "deploy_workflow",
      "files",
      "logs",
      "dashboard",
    ],
  },
  {
    resource_name: "live_sync",
    resource_description:
      "Real-time synchronization of data across systems or devices to ensure up-to-date information and seamless integration.",
    permissions: ["view", "write"],
  },
  {
    resource_name: "audience",
    resource_description:
      "Tools for discovering user interests and creating content or campaigns to effectively reach and interact with the target audience.",
    permissions: ["discover", "create"],
  },
  {
    resource_name: "analytics",
    resource_description:
      "Systematic analysis of data to gain insights, track performance, and make data-driven decisions.",
    permissions: ["view"],
  },
];

// Function to insert resources and their permissions into the database
async function insertResourcesAndPermissions() {
  // const client = await connection.connect();
  try {
    // Start a transaction
    await connection.query("BEGIN");

    // Insert resources and capture their IDs
    const resourceIdMap = new Map();

    for (const resource of resourcesAndPermissions) {
      const result = await connection.query(
        `INSERT INTO dev.resources (resource_name, resource_description)
           VALUES ($1, $2) RETURNING resource_id`,
        [resource.resource_name, resource.resource_description]
      );

      const resourceId = result.rows[0].resource_id;
      resourceIdMap.set(resource.resource_name, resourceId);
    }

    // Insert permissions
    for (const resource of resourcesAndPermissions) {
      const resourceId = resourceIdMap.get(resource.resource_name);

      for (const permission of resource.permissions) {
        await connection.query(
          `INSERT INTO dev.permissions (resource_id, permission_name)
             VALUES ($1, $2)`,
          [resourceId, permission]
        );
      }
    }

    // Commit the transaction
    await connection.query("COMMIT");
    console.log("Resources and permissions inserted successfully.");
  } catch (error) {
    // Rollback the transaction in case of error
    await connection.query("ROLLBACK");
    console.error("Error inserting resources and permissions:", error);
  }
  // finally {
  //   connection.release();
  // }
}

// Run the seed script
(async () => {
  await insertResourcesAndPermissions();
  // await connection.end();
  console.log("Seeding completed.");
})();

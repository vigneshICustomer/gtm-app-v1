// import { pool } from "../connection/pg_pool.js";
import { connection } from "../connection/pg.js";
import { resources_table } from "../environments/tableConfig.js";

// Data to seed
const plans = [
  {
    plan_name: "Freemium",
    credits: 1000,
    resources: ["workspace_settings", "analytics"],
    is_freemium: true,
  },
  {
    plan_name: "Fremium 2",
    credits: 10000,
    resources: ["workspace_settings", "crm_audit", "analytics", "co_pilot"],
    is_freemium: true,
  },
  {
    plan_name: "Premium 1",
    price: 4.99,
    is_recurring: true,
    benefits: JSON.stringify({
      features: ["Access to all features", "Priority support"],
    }),
    credits: 5000,
    resources: ["workspace_settings", "crm_audit", "analytics", "co_pilot"],
    is_freemium: false,
  },
  {
    plan_name: "Premium 2",
    price: 99.99,
    is_recurring: true,
    benefits: JSON.stringify({
      features: [
        "All features",
        "Dedicated account manager",
        "Custom solutions",
      ],
    }),
    credits: 100000,
    resources: [
      "workspace_settings",
      "crm_audit",
      "agents",
      "analytics",
      "co_pilot",
      "live_sync",
      "audience",
    ],
    is_freemium: false,
  },
];

// Function to insert plans into the database
async function seedPlans() {
  // const client = await pool.connect();
  try {
    // Start a transaction
    await connection.query("BEGIN");

    const resources = await connection.query(
      `SELECT resource_id, resource_name FROM ${resources_table.schemaTableName}`
    );

    if (resources.rows.length === 0) {
      throw new Error(
        "No resources found. Please add them before inserting plans"
      );
    }

    const resourceIdMap = new Map();
    resources.rows.forEach((ele) =>
      resourceIdMap.set(ele.resource_name, ele.resource_id)
    );
    // Insert plans
    for (const plan of plans) {
      const planRecord = (
        await connection.query(
          `INSERT INTO dev.plans (plan_name, price, is_recurring, benefits, credits, is_freemium)
           VALUES ($1, $2, $3, $4, $5, $6) RETURNING plan_id`,
          [
            plan.plan_name,
            plan.price ?? null,
            plan.is_recurring ?? null,
            plan.benefits ?? null,
            plan.credits,
            plan.is_freemium,
          ]
        )
      ).rows[0];

      if (!planRecord) {
        throw new Error(`Fail to create plan for ${plan.plan_name}`);
      }

      const planResources = [];
      const placeholders = plan.resources
        .map((ele, index) => {
          planResources.push(planRecord.plan_id, resourceIdMap.get(ele));
          return `($${index * 2 + 1}, $${index * 2 + 2})`;
        })
        .join(", ");

      const insertPlanResourcesQuery = `
        INSERT INTO dev.plan_resources (plan_id, resource_id)
        VALUES ${placeholders}
      `;

      await connection.query(insertPlanResourcesQuery, planResources);
    }

    // Commit the transaction
    await connection.query("COMMIT");
    console.log("Plans inserted successfully.");
  } catch (error) {
    // Rollback the transaction in case of error
    await connection.query("ROLLBACK");
    console.error("Error inserting plans:", error);
  }
  // finally {
  //   client.release();
  // }
}

// Run the seed script
(async () => {
  await seedPlans();
  // await pool.end();
  console.log("Seeding completed.");
})();

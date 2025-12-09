import httpStatus from "http-status";
import {
  plan_resources_table,
  plans_table,
  resources_table,
} from "../environments/tableConfig.js";
import ApiError from "../utils/ApiError.js";
import catchAsync from "../utils/catchAsync.js";
import { connection } from "../connection/pg.js";

export const createFreemiumPlan = catchAsync(async (req, res) => {
  const { plan_name, resources, credits } = req.body;
  try {
    // Start a transaction
    await connection.query("BEGIN");

    const resourcesList = await connection.query(
      `SELECT ${resources_table.resource_id}, ${resources_table.resource_name} FROM ${resources_table.schemaTableName}`
    );

    if (resourcesList.rows.length === 0) {
      throw new Error(
        "No resources found. Please add them before inserting plans"
      );
    }

    const resourceIdMap = new Map();
    resourcesList.rows.forEach((ele) =>
      resourceIdMap.set(ele.resource_name, ele.resource_id)
    );

    const planRecord = (
      await connection.query(
        `INSERT INTO ${plans_table.schemaTableName} (${plans_table.plan_name}, ${plans_table.is_freemium}, ${plans_table.credits})
               VALUES ($1, $2, $3) RETURNING *`,
        [plan_name, true, credits]
      )
    ).rows[0];

    if (!planRecord) {
      throw new ApiError(
        httpStatus.INTERNAL_SERVER_ERROR,
        `Fail to create plan for ${plan_name}`
      );
    }

    const planResources = [];
    const placeholders = resources
      .map((ele, index) => {
        planResources.push(planRecord.plan_id, resourceIdMap.get(ele));
        return `($${index * 2 + 1}, $${index * 2 + 2})`;
      })
      .join(", ");

    const insertPlanResourcesQuery = `
            INSERT INTO ${plan_resources_table.schemaTableName} (${plan_resources_table.plan_id}, ${plan_resources_table.resource_id})
            VALUES ${placeholders}
          `;

    await connection.query(insertPlanResourcesQuery, planResources);

    const planResponseObject = {
      ...planRecord,
      resources,
    };

    await connection.query("COMMIT");
    return res.status(httpStatus.CREATED).json({
      data: planResponseObject,
    });
  } catch (error) {
    await connection.query("ROLLBACK");
    console.error(error);
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(
      httpStatus.INTERNAL_SERVER_ERROR,
      `Fail to create plan for ${plan_name}`
    );
  }
});

export const getAllPlans = catchAsync(async (req, res) => {
  try {
    const planList = await connection.query(`
            SELECT
            p.plan_id,
            p.plan_name,
            p.price,
            p.is_recurring,
            p.benefits,
            p.credits,
            p.is_freemium,
            p.created_at,
            p.updated_at,
            COALESCE(
                json_agg(
                    jsonb_build_object(
                        'resource_id', r.resource_id,
                        'resource_name', r.resource_name,
                        'resource_description', r.resource_description,
                        'created_at', r.created_at,
                        'updated_at', r.updated_at
                    )
                ) FILTER (WHERE r.resource_id IS NOT NULL), '[]'
                ) AS resources
                FROM
                    dev.plans p
                LEFT JOIN
                    dev.plan_resources pr ON p.plan_id = pr.plan_id
                LEFT JOIN
                    dev.resources r ON pr.resource_id = r.resource_id
                GROUP BY
                    p.plan_id;
        `);

    return res.status(httpStatus.OK).json({
      data: planList.rows,
    });
  } catch (error) {
    console.error(error);
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(
      httpStatus.INTERNAL_SERVER_ERROR,
      `Fail to create plan for ${plan_name}`
    );
  }
});

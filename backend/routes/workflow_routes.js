import express from 'express';
import { connection } from '../connection/pg.js';
import { webhook_recordsTableName, workflowsTableName } from '../environments/environment.js';

const router = express.Router();

router.post('/', async (req, res) => {
  const user_email = req.user?.email
  const org_id = req.user?.organisation_id
  const { schedule_config, create_new_account, tag_old_lead, pull_query, set_variable, aggregrator, name, enrich_template } = req.body;

  console.log(user_email, org_id, schedule_config, create_new_account, tag_old_lead, pull_query, set_variable, aggregrator, name, enrich_template)
  
  try {
    const result = await connection.query(
      `INSERT INTO ${workflowsTableName} (user_email, schedule_config, workflow_starting_time, create_new_account, tag_old_lead, pull_query, org_id, set_variable, aggregrator, name, enrich_template)
       VALUES ($1, $2, CURRENT_TIMESTAMP, $3, $4, $5, $6, $7, $8, $9, $10)
       RETURNING *`,
      [user_email, schedule_config, create_new_account, tag_old_lead, pull_query, org_id, set_variable, aggregrator, name, enrich_template]
    );
    
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to create workflow' });
  }
});

router.post('/checkWorkflow', async (req, res) => {
  try {
    const { rows } = await connection.query(
      `SELECT * FROM ${workflowsTableName} WHERE user_email = $1 and is_active = true`,
      [req.user?.email]
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch workflows' });
  }
});

router.get('/:workflowId/status', async (req, res) => {
  try {
    const { rows } = await connection.query(
      `SELECT 
         w.current_status as workflow_status,
         w.last_execution_time,
         COUNT(CASE WHEN wr.status = 'pending' THEN 1 END) as pending_records,
         COUNT(CASE WHEN wr.status = 'processing' THEN 1 END) as processing_records,
         COUNT(CASE WHEN wr.status = 'completed' THEN 1 END) as completed_records,
         COUNT(CASE WHEN wr.status = 'failed' THEN 1 END) as failed_records
       FROM ${workflowsTableName} w
       LEFT JOIN ${webhook_recordsTableName} wr ON wr.workflow_id = w.id
       WHERE w.id = $1
       GROUP BY w.id, w.current_status, w.last_execution_time`,
      [req.params.workflowId]
    );
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch workflow status' });
  }
});

router.post('/stopWorkflow', async (req, res) => {
  const user_email = req.user?.email
  const { workflowID } = req.body

  const query = `UPDATE ${workflowsTableName} SET is_active = false WHERE user_email = $1 AND id = $2`
  connection.query(query, [user_email, workflowID], (error, results) => {
    if (error) {
      console.error(error)
      res.status(500).json({ message: "Error Stopping Workflow" })
    } else {
      console.log(results?.rows)
      res.send(results?.rows)
    }
  })
})

router.post('/checkProcessingRecords', async (req, res) => {
  const { workflowId } = req.body
  const query = `SELECT * FROM ${webhook_recordsTableName} WHERE workflow_id = $1 ORDER BY processed_at DESC`
  connection.query(query, [workflowId], (error, results) => {
    if (error) {
      console.error(error)
      res.status(500).json({ message: "Error Checking Processing Records" })
    } else {
      // console.log(results?.rows)
      res.send(results?.rows)
    }
  })
})

router.post('/getWorkflows', async (req, res) => {
  const userEmail = req.user?.email
  const query = `SELECT id, created_at, current_status, name FROM ${workflowsTableName} WHERE user_email = $1 ORDER BY created_at DESC`
  connection.query(query, [userEmail], (error, results) => {
    if (error) {
      console.error(error)
      res.status(500).json({ message: "Error Checking Workflows" })
    } else {
      // console.log(results?.rows)
      res.send(results?.rows)
    }
  })
})

router.post('/getRecords', async (req, res) => {
  const userEmail = req.user?.email
  const { workflowID } = req.body
  console.log(workflowID)
  const query = `SELECT * FROM ${webhook_recordsTableName} WHERE workflow_id = $1 ORDER BY created_at DESC`
  connection.query(query, [workflowID[0]], (error, results) => {
    if (error) {
      console.error(error)
      res.status(500).json({ message: "Error Checking Records" })
    } else {
      // console.log(results?.rows)
      res.send(results?.rows)
    }
  })
})

export default router;
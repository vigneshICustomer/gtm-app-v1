import express from 'express';
import { connection } from '../connection/pg.js';
import { webhook_recordsTableName } from '../environments/environment.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    await connection.query(
      `INSERT INTO ${webhook_recordsTableName} (data) VALUES ($1)`,
      [req.body]
    );
    res.json({ message: 'Record created successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create record' });
  }
});

export default router;
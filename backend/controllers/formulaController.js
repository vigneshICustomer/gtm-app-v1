const pool = require('../db');

// Store a formula
exports.storeFormula = async (req, res) => {
    const { query_id, column, formula } = req.body;

    if (!query_id || !column || !formula) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    try {
        const client = await pool.connect();
        
        // Check if a formula for this query_id and column already exists
        const checkResult = await client.query(
            'SELECT * FROM dev.formulas WHERE query_id = $1 AND column_name = $2',
            [query_id, column]
        );

        if (checkResult.rows.length > 0) {
            // Update existing formula
            await client.query(
                'UPDATE dev.formulas SET formula = $1 WHERE query_id = $2 AND column_name = $3',
                [formula, query_id, column]
            );
        } else {
            // Insert new formula
            await client.query(
                'INSERT INTO dev.formulas (query_id, column_name, formula) VALUES ($1, $2, $3)',
                [query_id, column, formula]
            );
        }

        client.release();
        res.json({ status: 'success', message: 'Formula stored successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'An error occurred while storing the formula' });
    }
};

// Get formulas for a query
exports.getFormulas = async (req, res) => {
    const { query_id } = req.params;

    try {
        const client = await pool.connect();
        const result = await client.query(
            'SELECT column_name, formula FROM dev.formulas WHERE query_id = $1',
            [query_id]
        );
        client.release();

        const formulas = result.rows.map(row => ({
            column: row.column_name,
            formula: row.formula
        }));

        res.json({ formulas });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'An error occurred while retrieving the formulas' });
    }
};

// Generate and store formula
exports.generateFormula = async (req, res) => {
    const { input, columns, sampleData, query_id, selectedColumn } = req.body;

    if (!input || !columns || !sampleData || !query_id || !selectedColumn) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    try {
        // TODO: Implement the AI formula generation logic here
        // For now, we'll use a placeholder formula
        const generatedFormula = `SUM(${columns.join(', ')})`;

        // Store the generated formula
        const client = await pool.connect();
        await client.query(
            'INSERT INTO dev.formulas (query_id, column_name, formula) VALUES ($1, $2, $3) ON CONFLICT (query_id, column_name) DO UPDATE SET formula = $3',
            [query_id, selectedColumn, generatedFormula]
        );
        client.release();

        res.json({ formula: generatedFormula });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'An error occurred while generating and storing the formula' });
    }
};
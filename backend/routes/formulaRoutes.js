const express = require('express');
const router = express.Router();
const formulaController = require('../controllers/formulaController');

router.post('/store', formulaController.storeFormula);
router.get('/:query_id', formulaController.getFormulas);
router.post('/generate', formulaController.generateFormula);

module.exports = router;
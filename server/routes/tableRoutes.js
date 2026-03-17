const express = require('express');
const { getTables, addTable } = require('../controllers/tableController');
const router = express.Router();

router.get('/', getTables);
router.post('/', addTable);

module.exports = router;

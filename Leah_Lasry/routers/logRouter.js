const express = require('express');
const router = express.Router();
const logController = require('../controllers/logController');

router.get('/', logController.getLogs);   
router.post('/', logController.deleteLogs);  
module.exports = router;

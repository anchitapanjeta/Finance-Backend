const express = require('express');
const router = express.Router();

const { createRecord,getRecords, updateRecord, deleteRecord,getSummary} = require('../controllers/recordController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
router.post('/create', authMiddleware, roleMiddleware('admin'),createRecord);
router.get('/', authMiddleware, getRecords);
router.put('/update/:id', authMiddleware,roleMiddleware('admin'), updateRecord);
router.delete('/delete/:id', authMiddleware,roleMiddleware('admin'), deleteRecord);
router.get('/', authMiddleware, getRecords);
router.get('/summary', authMiddleware, getSummary);
module.exports = router;
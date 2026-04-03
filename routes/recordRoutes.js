const express = require('express');
const router = express.Router();

const { createRecord,getRecords, updateRecord, deleteRecord,getSummary} = require('../controllers/recordController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/create', authMiddleware, createRecord);
router.get('/', authMiddleware, getRecords);
router.put('/update/:id', authMiddleware, updateRecord);
router.delete('/delete/:id', authMiddleware, deleteRecord);
router.get('/summary', authMiddleware, getSummary);
module.exports = router;
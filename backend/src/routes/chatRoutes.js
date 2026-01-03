const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { queryChat, getHistory } = require('../controllers/chatController');

router.post('/query', protect, queryChat);
router.get('/history', protect, getHistory);

module.exports = router;

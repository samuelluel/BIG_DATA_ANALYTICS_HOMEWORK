const express = require('express');
const { requireAuth } = require('../middleware/auth');
const { mostActive, expiredByTopic } = require('../controllers/topic.controller');

const router = express.Router();

router.use(requireAuth); // protected

router.get('/:topic/most-active', mostActive);
router.get('/:topic/expired', expiredByTopic);

module.exports = router;

const express = require('express');
const router = express.Router();
const { register, token } = require('../controllers/auth.controller');

// Registration
router.post('/register', register);

// OAuth2-style token endpoint
router.post('/token', token);

module.exports = router;

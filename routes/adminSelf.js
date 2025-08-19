const express = require('express');
const { authMiddleware, adminOnly } = require('../middleware/auth');
const { updateProfile } = require('../controllers/adminController');
const router = express.Router();

// Admin self profile update
router.put('/profile', authMiddleware, adminOnly, updateProfile);

module.exports = router;

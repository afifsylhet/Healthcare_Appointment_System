
// Auth routes for registration and login
const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');
const upload = require('../utilities/uploadFile');

// Register route (public, allows image upload for profile)
router.post('/register', upload.single('profilePicture'), register);

// Login route (public, no file upload)
router.post('/login', upload.none(), login);

// Export the router for use in app.js
module.exports = router;

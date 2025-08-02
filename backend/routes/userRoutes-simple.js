// Temporary simplified userRoutes.js
const express = require('express');
const router = express.Router();
const { registerUser, loginUser, googleAuth, getUserProfile, updateUserProfile } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

// Auth routes without rate limiting for now
router.post('/auth/google', googleAuth);
router.post('/register', registerUser);
router.post('/login', loginUser);

// Protected routes
router.get('/profile', protect, getUserProfile);
router.put('/profile', protect, updateUserProfile);

module.exports = router;

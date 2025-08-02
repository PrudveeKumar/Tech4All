// routes/userRoutes.js
const express = require('express');
const router = express.Router();
const { registerUser, loginUser, googleAuth, getUserProfile, updateUserProfile } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.post('/auth/google', googleAuth);
router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/profile', protect, getUserProfile);
router.put('/profile', protect, updateUserProfile);

module.exports = router;
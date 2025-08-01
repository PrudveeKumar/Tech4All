// routes/internshipRoutes.js
const express = require('express');
const router = express.Router();
const { getAllInternships, getInternshipById } = require('../controllers/internshipController');

// Route to get all internships with optional filtering
router.get('/', getAllInternships);

// Route to get a specific internship by ID
router.get('/:id', getInternshipById);

module.exports = router;

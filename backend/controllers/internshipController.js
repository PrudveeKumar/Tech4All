// controllers/internshipController.js
const Internship = require('../models/internshipsModel');

// @desc    Get all internships
// @route   GET /api/internships
// @access  Public
const getAllInternships = async (req, res) => {
    try {
        const { search, location, company } = req.query;
        
        // Build the MongoDB query object
        const queryObj = {};

        if (search) {
            // Use regex for case-insensitive search on title and description
            queryObj.$or = [
                { title: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ];
        }

        if (location) {
            queryObj.location = { $regex: location, $options: 'i' };
        }

        if (company) {
            queryObj.companyName = { $regex: company, $options: 'i' };
        }

        const internships = await Internship.find(queryObj)
            .sort({ createdAt: -1 })
            .limit(50); // Limit to 50 most recent internships

        res.status(200).json({
            success: true,
            count: internships.length,
            data: internships
        });
    } catch (error) {
        console.error('Error fetching internships:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Server Error' 
        });
    }
};

// @desc    Get internship by ID
// @route   GET /api/internships/:id
// @access  Public
const getInternshipById = async (req, res) => {
    try {
        const internship = await Internship.findById(req.params.id);
        
        if (!internship) {
            return res.status(404).json({
                success: false,
                message: 'Internship not found'
            });
        }

        res.status(200).json({
            success: true,
            data: internship
        });
    } catch (error) {
        console.error('Error fetching internship:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Server Error' 
        });
    }
};

module.exports = { 
    getAllInternships, 
    getInternshipById 
};

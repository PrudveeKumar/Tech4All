// controllers/jobController.js
const Job = require('../models/jobModel');

const getAllJobs = async (req, res) => {
    try {
        const { search, location } = req.query; // Get search terms from the URL query
        
        // Build the MongoDB query object
        const queryObj = {};

        if (search) {
            // Use regex for case-insensitive search on title and description
            queryObj.title = { $regex: search, $options: 'i' };
        }

        if (location) {
            queryObj.location = { $regex: location, $options: 'i' };
        }

        const jobs = await Job.find(queryObj).sort({ job_posted_at_datetime_utc: -1 });
        res.status(200).json(jobs);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = { getAllJobs };
// services/cleanupService.js
const mongoose = require('mongoose');
const Internship = require('../models/internshipsModel');

/**
 * Deletes internships from the database where the application deadline
 * was more than 7 days ago.
 */
const deleteOldInternships = async () => {
    try {
        // Calculate the cutoff date (7 days in the past)
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        const result = await Internship.deleteMany({
            // Find internships that have a deadline set
            applyDeadline: { 
                $ne: null, // Ensure the deadline exists
                $lt: sevenDaysAgo // and is less than (older than) 7 days ago
            } 
        });

        if (result.deletedCount > 0) {
            console.log(`🧹 Cleanup: Successfully deleted ${result.deletedCount} internships older than 7 days past deadline.`);
        } else {
            console.log('🧹 Cleanup: No old internships to delete today.');
        }
    } catch (error) {
        console.error('Error during internship cleanup:', error);
    }
};

module.exports = { deleteOldInternships };
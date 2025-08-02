// services/cleanupService.js
const mongoose = require('mongoose');
const Internship = require('../models/internshipsModel');
const Content = require('../models/contentModel');
const Bookmark = require('../models/bookmarkModel');

/**
 * Deletes news articles that are older than 7 days, 
 * but preserves them if they are bookmarked by any user.
 */
const deleteOldNews = async () => {
    try {
        // Calculate the cutoff date (configurable expiry days)
        const expiryDays = parseInt(process.env.CONTENT_EXPIRY_DAYS) || 7;
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - expiryDays);

        // Get all bookmarked news article IDs to preserve them
        const bookmarkedNews = await Bookmark.find({ 
            itemType: 'news' 
        }).distinct('itemId');

        const result = await Content.deleteMany({
            createdAt: { $lt: cutoffDate },
            _id: { $nin: bookmarkedNews } // Exclude bookmarked articles
        });

        if (result.deletedCount > 0) {
            console.log(`🧹 News Cleanup: Successfully deleted ${result.deletedCount} news articles older than ${expiryDays} days (preserved ${bookmarkedNews.length} bookmarked articles).`);
        } else {
            console.log(`🧹 News Cleanup: No old news articles to delete today (older than ${expiryDays} days).`);
        }
    } catch (error) {
        console.error('Error during news cleanup:', error);
    }
};

/**
 * Deletes internships from the database where the application deadline
 * was more than 7 days ago, but preserves bookmarked internships.
 */
const deleteOldInternships = async () => {
    try {
        // Calculate the cutoff date (configurable expiry days)
        const expiryDays = parseInt(process.env.CONTENT_EXPIRY_DAYS) || 7;
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - expiryDays);

        // Get all bookmarked internship IDs to preserve them
        const bookmarkedInternships = await Bookmark.find({ 
            itemType: 'internship' 
        }).distinct('itemId');

        const result = await Internship.deleteMany({
            // Find internships that have a deadline set
            $and: [
                {
                    $or: [
                        { applyDeadline: { $ne: null, $lt: cutoffDate } }, // Old deadline field
                        { 'application.deadline': { $ne: null, $lt: cutoffDate } } // New deadline field
                    ]
                },
                { _id: { $nin: bookmarkedInternships } } // Exclude bookmarked internships
            ]
        });

        if (result.deletedCount > 0) {
            console.log(`🧹 Internship Cleanup: Successfully deleted ${result.deletedCount} internships older than ${expiryDays} days past deadline (preserved ${bookmarkedInternships.length} bookmarked internships).`);
        } else {
            console.log(`🧹 Internship Cleanup: No old internships to delete today (older than ${expiryDays} days past deadline).`);
        }
    } catch (error) {
        console.error('Error during internship cleanup:', error);
    }
};

/**
 * Deletes jobs that are older than 7 days,
 * but preserves them if they are bookmarked by any user.
 */
const deleteOldJobs = async () => {
    try {
        // Calculate the cutoff date (7 days in the past)
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        // Get all bookmarked job IDs to preserve them
        const bookmarkedJobs = await Bookmark.find({ 
            itemType: 'job' 
        }).distinct('itemId');

        // Note: Assuming you have a Job model, update the path as needed
        try {
            const Job = require('../models/jobModel');
            
            const result = await Job.deleteMany({
                createdAt: { $lt: sevenDaysAgo },
                _id: { $nin: bookmarkedJobs } // Exclude bookmarked jobs
            });

            if (result.deletedCount > 0) {
                console.log(`🧹 Job Cleanup: Successfully deleted ${result.deletedCount} jobs older than 7 days (preserved ${bookmarkedJobs.length} bookmarked jobs).`);
            } else {
                console.log('🧹 Job Cleanup: No old jobs to delete today.');
            }
        } catch (jobModelError) {
            console.log('🧹 Job Cleanup: Job model not found, skipping job cleanup.');
        }
    } catch (error) {
        console.error('Error during job cleanup:', error);
    }
};

/**
 * Comprehensive cleanup function that handles all content types
 */
const runComprehensiveCleanup = async () => {
    console.log('🧹 --- Starting Comprehensive Content Cleanup ---');
    
    try {
        await deleteOldNews();
        await deleteOldInternships();
        await deleteOldJobs();
        
        console.log('✅ --- Comprehensive Content Cleanup Complete ---');
    } catch (error) {
        console.error('❌ Error during comprehensive cleanup:', error);
    }
};

/**
 * Clean up orphaned bookmarks (bookmarks pointing to deleted content)
 */
const cleanupOrphanedBookmarks = async () => {
    try {
        console.log('🔍 Checking for orphaned bookmarks...');
        
        // Check for orphaned news bookmarks
        const newsBookmarks = await Bookmark.find({ itemType: 'news' });
        let orphanedNews = 0;
        
        for (const bookmark of newsBookmarks) {
            const exists = await Content.exists({ _id: bookmark.itemId });
            if (!exists) {
                await Bookmark.deleteOne({ _id: bookmark._id });
                orphanedNews++;
            }
        }
        
        // Check for orphaned internship bookmarks
        const internshipBookmarks = await Bookmark.find({ itemType: 'internship' });
        let orphanedInternships = 0;
        
        for (const bookmark of internshipBookmarks) {
            const exists = await Internship.exists({ _id: bookmark.itemId });
            if (!exists) {
                await Bookmark.deleteOne({ _id: bookmark._id });
                orphanedInternships++;
            }
        }
        
        if (orphanedNews > 0 || orphanedInternships > 0) {
            console.log(`🧹 Cleanup: Removed ${orphanedNews} orphaned news bookmarks and ${orphanedInternships} orphaned internship bookmarks.`);
        } else {
            console.log('🧹 Cleanup: No orphaned bookmarks found.');
        }
        
    } catch (error) {
        console.error('Error during orphaned bookmark cleanup:', error);
    }
};

module.exports = { 
    deleteOldInternships, 
    deleteOldNews, 
    deleteOldJobs, 
    runComprehensiveCleanup,
    cleanupOrphanedBookmarks 
};
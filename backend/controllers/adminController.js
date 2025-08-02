// controllers/adminController.js - Admin functions for manual operations
const { runComprehensiveCleanup, cleanupOrphanedBookmarks, deleteOldNews, deleteOldInternships, deleteOldJobs } = require('../services/cleanupService');
const Bookmark = require('../models/bookmarkModel');
const Content = require('../models/contentModel');
const Internship = require('../models/internshipsModel');

// @desc    Manual cleanup trigger for testing
// @route   POST /api/admin/cleanup
// @access  Admin
const manualCleanup = async (req, res) => {
    try {
        const { type = 'all' } = req.body;
        
        let result = {};
        
        switch (type) {
            case 'news':
                await deleteOldNews();
                result.message = 'News cleanup completed';
                break;
                
            case 'internships':
                await deleteOldInternships();
                result.message = 'Internships cleanup completed';
                break;
                
            case 'jobs':
                await deleteOldJobs();
                result.message = 'Jobs cleanup completed';
                break;
                
            case 'orphaned':
                await cleanupOrphanedBookmarks();
                result.message = 'Orphaned bookmarks cleanup completed';
                break;
                
            case 'all':
            default:
                await runComprehensiveCleanup();
                await cleanupOrphanedBookmarks();
                result.message = 'Comprehensive cleanup completed';
                break;
        }
        
        res.json({
            success: true,
            ...result
        });
    } catch (error) {
        console.error('Manual cleanup error:', error);
        res.status(500).json({
            success: false,
            message: 'Cleanup failed',
            error: error.message
        });
    }
};

// @desc    Get cleanup statistics
// @route   GET /api/admin/cleanup-stats
// @access  Admin
const getCleanupStats = async (req, res) => {
    try {
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        
        // Count items that would be deleted
        const bookmarkedNews = await Bookmark.find({ itemType: 'news' }).distinct('itemId');
        const bookmarkedInternships = await Bookmark.find({ itemType: 'internship' }).distinct('itemId');
        const bookmarkedJobs = await Bookmark.find({ itemType: 'job' }).distinct('itemId');
        
        const oldNewsCount = await Content.countDocuments({
            createdAt: { $lt: sevenDaysAgo },
            _id: { $nin: bookmarkedNews }
        });
        
        const oldInternshipsCount = await Internship.countDocuments({
            $and: [
                {
                    $or: [
                        { applyDeadline: { $ne: null, $lt: sevenDaysAgo } },
                        { 'application.deadline': { $ne: null, $lt: sevenDaysAgo } }
                    ]
                },
                { _id: { $nin: bookmarkedInternships } }
            ]
        });
        
        // Count preserved items (bookmarked but old)
        const preservedNewsCount = await Content.countDocuments({
            createdAt: { $lt: sevenDaysAgo },
            _id: { $in: bookmarkedNews }
        });
        
        const preservedInternshipsCount = await Internship.countDocuments({
            $and: [
                {
                    $or: [
                        { applyDeadline: { $ne: null, $lt: sevenDaysAgo } },
                        { 'application.deadline': { $ne: null, $lt: sevenDaysAgo } }
                    ]
                },
                { _id: { $in: bookmarkedInternships } }
            ]
        });
        
        res.json({
            success: true,
            data: {
                eligibleForDeletion: {
                    news: oldNewsCount,
                    internships: oldInternshipsCount,
                    jobs: 0 // Add job count when job model is ready
                },
                preserved: {
                    news: preservedNewsCount,
                    internships: preservedInternshipsCount,
                    jobs: 0 // Add job count when job model is ready
                },
                totalBookmarks: {
                    news: bookmarkedNews.length,
                    internships: bookmarkedInternships.length,
                    jobs: bookmarkedJobs.length
                },
                cutoffDate: sevenDaysAgo
            }
        });
    } catch (error) {
        console.error('Cleanup stats error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to get cleanup stats',
            error: error.message
        });
    }
};

// @desc    Simulate cleanup (dry run)
// @route   POST /api/admin/cleanup-preview
// @access  Admin
const previewCleanup = async (req, res) => {
    try {
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        
        // Get items that would be deleted
        const bookmarkedNews = await Bookmark.find({ itemType: 'news' }).distinct('itemId');
        const bookmarkedInternships = await Bookmark.find({ itemType: 'internship' }).distinct('itemId');
        
        const newsToDelete = await Content.find({
            createdAt: { $lt: sevenDaysAgo },
            _id: { $nin: bookmarkedNews }
        }).select('title createdAt category').limit(10);
        
        const internshipsToDelete = await Internship.find({
            $and: [
                {
                    $or: [
                        { applyDeadline: { $ne: null, $lt: sevenDaysAgo } },
                        { 'application.deadline': { $ne: null, $lt: sevenDaysAgo } }
                    ]
                },
                { _id: { $nin: bookmarkedInternships } }
            ]
        }).select('title company applyDeadline application.deadline').limit(10);
        
        const newsPreserved = await Content.find({
            createdAt: { $lt: sevenDaysAgo },
            _id: { $in: bookmarkedNews }
        }).select('title createdAt category').limit(5);
        
        res.json({
            success: true,
            data: {
                preview: {
                    newsToDelete: newsToDelete.map(item => ({
                        id: item._id,
                        title: item.title,
                        age: Math.floor((Date.now() - item.createdAt) / (1000 * 60 * 60 * 24)) + ' days old',
                        category: item.category
                    })),
                    internshipsToDelete: internshipsToDelete.map(item => ({
                        id: item._id,
                        title: item.title,
                        company: item.company?.name || item.companyName,
                        deadline: item.applyDeadline || item.application?.deadline
                    })),
                    newsPreserved: newsPreserved.map(item => ({
                        id: item._id,
                        title: item.title,
                        age: Math.floor((Date.now() - item.createdAt) / (1000 * 60 * 60 * 24)) + ' days old (PRESERVED)',
                        reason: 'Bookmarked by users'
                    }))
                },
                summary: {
                    totalToDelete: newsToDelete.length + internshipsToDelete.length,
                    totalPreserved: newsPreserved.length
                }
            }
        });
    } catch (error) {
        console.error('Cleanup preview error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to preview cleanup',
            error: error.message
        });
    }
};

module.exports = {
    manualCleanup,
    getCleanupStats,
    previewCleanup
};

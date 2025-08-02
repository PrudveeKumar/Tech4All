// routes/adminRoutes.js - Admin routes for manual operations
const express = require('express');
const router = express.Router();
const {
    manualCleanup,
    getCleanupStats,
    previewCleanup
} = require('../controllers/adminController');

// Simple admin middleware (replace with proper authentication)
const adminAuth = (req, res, next) => {
    // For development - replace with proper admin authentication
    const adminKey = req.headers['x-admin-key'] || req.body.adminKey;
    
    if (!adminKey || adminKey !== 'tech4all-admin-2025') {
        return res.status(401).json({ 
            success: false, 
            message: 'Admin authentication required' 
        });
    }
    
    next();
};

// @route   POST /api/admin/cleanup
// @desc    Manual cleanup trigger
// @access  Admin
router.post('/cleanup', adminAuth, manualCleanup);

// @route   GET /api/admin/cleanup-stats
// @desc    Get cleanup statistics
// @access  Admin
router.get('/cleanup-stats', adminAuth, getCleanupStats);

// @route   POST /api/admin/cleanup-preview
// @desc    Preview what would be deleted in cleanup
// @access  Admin
router.post('/cleanup-preview', adminAuth, previewCleanup);

// @route   GET /api/admin/system-info
// @desc    Get system information
// @access  Admin
router.get('/system-info', adminAuth, async (req, res) => {
    try {
        const Content = require('../models/contentModel');
        const Internship = require('../models/internshipsModel');
        const Bookmark = require('../models/bookmarkModel');
        
        const contentCount = await Content.countDocuments();
        const internshipCount = await Internship.countDocuments();
        const bookmarkCount = await Bookmark.countDocuments();
        
        // Get recent items
        const recentContent = await Content.countDocuments({
            createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) }
        });
        
        const recentInternships = await Internship.countDocuments({
            createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) }
        });
        
        res.json({
            success: true,
            data: {
                totals: {
                    content: contentCount,
                    internships: internshipCount,
                    bookmarks: bookmarkCount
                },
                last24Hours: {
                    content: recentContent,
                    internships: recentInternships
                },
                server: {
                    uptime: process.uptime(),
                    memory: process.memoryUsage(),
                    version: process.version
                }
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to get system info',
            error: error.message
        });
    }
});

module.exports = router;

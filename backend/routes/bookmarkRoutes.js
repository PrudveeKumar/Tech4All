// routes/bookmarkRoutes.js - Bookmark API routes
const express = require('express');
const router = express.Router();
const {
    saveBookmark,
    getUserBookmarks,
    updateBookmark,
    deleteBookmark,
    getUpcomingDeadlines,
    bulkBookmarkOperation
} = require('../controllers/bookmarkController');

// Simple middleware for user authentication (replace with your auth middleware)
const authenticateUser = (req, res, next) => {
    // For development - replace with proper JWT authentication
    const userId = req.headers['x-user-id'] || req.body.userId;
    const userEmail = req.headers['x-user-email'] || req.body.userEmail;
    
    if (!userId && !userEmail) {
        return res.status(401).json({ 
            success: false, 
            message: 'Authentication required' 
        });
    }
    
    req.user = { id: userId, email: userEmail };
    next();
};

// @route   POST /api/bookmarks
// @desc    Save/bookmark an item
// @access  Private
router.post('/', authenticateUser, saveBookmark);

// @route   GET /api/bookmarks
// @desc    Get user's bookmarks with filtering and pagination
// @access  Private
router.get('/', authenticateUser, getUserBookmarks);

// @route   GET /api/bookmarks/deadlines
// @desc    Get upcoming deadlines for saved items
// @access  Private
router.get('/deadlines', authenticateUser, getUpcomingDeadlines);

// @route   POST /api/bookmarks/bulk
// @desc    Bulk operations on bookmarks (update/delete/move)
// @access  Private
router.post('/bulk', authenticateUser, bulkBookmarkOperation);

// @route   PUT /api/bookmarks/:id
// @desc    Update a specific bookmark
// @access  Private
router.put('/:id', authenticateUser, updateBookmark);

// @route   DELETE /api/bookmarks/:id
// @desc    Delete a specific bookmark
// @access  Private
router.delete('/:id', authenticateUser, deleteBookmark);

// Additional utility routes

// @route   GET /api/bookmarks/collections
// @desc    Get user's bookmark collections with stats
// @access  Private
router.get('/collections', authenticateUser, async (req, res) => {
    try {
        const userId = req.user.id;
        const Bookmark = require('../models/bookmarkModel');
        
        const collections = await Bookmark.getCollectionStats(userId);
        
        res.json({
            success: true,
            data: collections
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: 'Failed to fetch collections',
            error: error.message 
        });
    }
});

// @route   GET /api/bookmarks/stats
// @desc    Get user's bookmark statistics
// @access  Private
router.get('/stats', authenticateUser, async (req, res) => {
    try {
        const userId = req.user.id;
        const Bookmark = require('../models/bookmarkModel');
        
        const stats = await Bookmark.aggregate([
            { $match: { userId: require('mongoose').Types.ObjectId(userId) } },
            {
                $group: {
                    _id: null,
                    total: { $sum: 1 },
                    byType: {
                        $push: {
                            type: '$itemType',
                            status: '$status',
                            priority: '$priority'
                        }
                    },
                    readCount: {
                        $sum: { $cond: [{ $eq: ['$status', 'read'] }, 1, 0] }
                    },
                    appliedCount: {
                        $sum: { $cond: [{ $eq: ['$status', 'applied'] }, 1, 0] }
                    }
                }
            }
        ]);
        
        res.json({
            success: true,
            data: stats[0] || { total: 0, readCount: 0, appliedCount: 0 }
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: 'Failed to fetch stats',
            error: error.message 
        });
    }
});

// @route   POST /api/bookmarks/:id/view
// @desc    Track bookmark view (for analytics)
// @access  Private
router.post('/:id/view', authenticateUser, async (req, res) => {
    try {
        const userId = req.user.id;
        const bookmarkId = req.params.id;
        const Bookmark = require('../models/bookmarkModel');
        
        const bookmark = await Bookmark.findOneAndUpdate(
            { _id: bookmarkId, userId },
            { 
                $inc: { viewCount: 1 },
                $set: { lastViewedAt: new Date() }
            },
            { new: true }
        );
        
        if (!bookmark) {
            return res.status(404).json({ 
                success: false, 
                message: 'Bookmark not found' 
            });
        }
        
        res.json({
            success: true,
            message: 'View tracked',
            viewCount: bookmark.viewCount
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: 'Failed to track view',
            error: error.message 
        });
    }
});

// @route   POST /api/bookmarks/:id/reminder
// @desc    Set reminder for a bookmark
// @access  Private
router.post('/:id/reminder', authenticateUser, async (req, res) => {
    try {
        const userId = req.user.id;
        const bookmarkId = req.params.id;
        const { reminderDate, reminderNote } = req.body;
        const Bookmark = require('../models/bookmarkModel');
        
        const bookmark = await Bookmark.findOneAndUpdate(
            { _id: bookmarkId, userId },
            { 
                $set: { 
                    'reminder.date': new Date(reminderDate),
                    'reminder.note': reminderNote || 'Reminder for saved item',
                    'reminder.isActive': true
                }
            },
            { new: true }
        );
        
        if (!bookmark) {
            return res.status(404).json({ 
                success: false, 
                message: 'Bookmark not found' 
            });
        }
        
        res.json({
            success: true,
            message: 'Reminder set successfully',
            reminder: bookmark.reminder
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: 'Failed to set reminder',
            error: error.message 
        });
    }
});

module.exports = router;

// controllers/bookmarkController.js - Bookmark management API
const Bookmark = require('../models/bookmarkModel');
const Content = require('../models/contentModel');
const Internship = require('../models/internshipsModel');

// @desc    Save/bookmark an item
// @route   POST /api/bookmarks
// @access  Private
const saveBookmark = async (req, res) => {
    try {
        const { 
            itemType, 
            itemId, 
            collection = 'default',
            notes = '',
            tags = [],
            priority = 'medium',
            analytics = {}
        } = req.body;

        const userId = req.user?.id;
        const userEmail = req.user?.email || req.body.userEmail;

        if (!userId && !userEmail) {
            return res.status(400).json({ 
                success: false, 
                message: 'User identification required' 
            });
        }

        // Check if already bookmarked
        const existingBookmark = await Bookmark.findOne({
            userId,
            itemId,
            itemType
        });

        if (existingBookmark) {
            return res.status(409).json({
                success: false,
                message: 'Item already bookmarked',
                bookmark: existingBookmark
            });
        }

        // Fetch item data based on type
        let itemData = {};
        
        switch (itemType) {
            case 'news':
                const newsItem = await Content.findById(itemId);
                if (!newsItem) {
                    return res.status(404).json({ 
                        success: false, 
                        message: 'News article not found' 
                    });
                }
                
                itemData = {
                    title: newsItem.title,
                    summary: newsItem.summary,
                    link: newsItem.link,
                    imageUrl: newsItem.primaryImageUrl || newsItem.imageUrl,
                    category: newsItem.category,
                    source: newsItem.source?.name,
                    publishedAt: newsItem.publishedAt || newsItem.createdAt,
                    tags: newsItem.tags || []
                };
                break;

            case 'internship':
                const internship = await Internship.findById(itemId);
                if (!internship) {
                    return res.status(404).json({ 
                        success: false, 
                        message: 'Internship not found' 
                    });
                }
                
                itemData = {
                    title: internship.title,
                    summary: internship.description,
                    link: internship.application?.applyLink || internship.applyLink,
                    companyName: internship.company?.name || internship.companyName,
                    companyLogo: internship.logoUrl,
                    location: internship.location?.primary || internship.location,
                    workMode: internship.location?.workMode || internship.locationType,
                    deadline: internship.application?.deadline || internship.applyDeadline,
                    duration: internship.dates?.duration?.months ? `${internship.dates.duration.months} months` : null,
                    source: internship.source?.platform,
                    publishedAt: internship.dates?.posted || internship.postedAt || internship.createdAt
                };
                break;

            case 'job':
                // Similar structure for jobs when you implement job model
                break;

            default:
                return res.status(400).json({ 
                    success: false, 
                    message: 'Invalid item type' 
                });
        }

        // Create bookmark
        const bookmark = new Bookmark({
            userId,
            userEmail,
            itemType,
            itemId,
            itemData,
            collections: [{ 
                name: collection,
                color: req.body.collectionColor || '#3b82f6',
                icon: req.body.collectionIcon || 'bookmark'
            }],
            notes,
            tags,
            priority,
            analytics: {
                savedFrom: analytics.savedFrom || 'unknown',
                device: analytics.device || 'unknown',
                referrer: req.get('Referer'),
                userAgent: req.get('User-Agent')
            }
        });

        await bookmark.save();

        // Update engagement stats on original item
        if (itemType === 'news') {
            await Content.findByIdAndUpdate(itemId, {
                $inc: { 'engagement.bookmarks': 1 }
            });
        } else if (itemType === 'internship') {
            await Internship.findByIdAndUpdate(itemId, {
                $inc: { 'analytics.bookmarks': 1 }
            });
        }

        res.status(201).json({
            success: true,
            message: 'Item bookmarked successfully',
            bookmark
        });

    } catch (error) {
        console.error('Save bookmark error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to save bookmark',
            error: error.message 
        });
    }
};

// @desc    Get user's bookmarks
// @route   GET /api/bookmarks
// @access  Private
const getUserBookmarks = async (req, res) => {
    try {
        const userId = req.user?.id;
        const { 
            itemType, 
            status, 
            collection,
            priority,
            page = 1, 
            limit = 20,
            search,
            sort = 'recent'
        } = req.query;

        if (!userId) {
            return res.status(401).json({ 
                success: false, 
                message: 'Authentication required' 
            });
        }

        // Build query
        const query = { userId };
        
        if (itemType) query.itemType = itemType;
        if (status) query.status = status;
        if (collection) query['collections.name'] = collection;
        if (priority) query.priority = priority;

        // Add text search
        if (search) {
            query.$text = { $search: search };
        }

        // Sort options
        let sortOption = { createdAt: -1 }; // Default: most recent
        
        switch (sort) {
            case 'alphabetical':
                sortOption = { 'itemData.title': 1 };
                break;
            case 'deadline':
                sortOption = { 'itemData.deadline': 1 };
                break;
            case 'priority':
                sortOption = { priority: -1, createdAt: -1 };
                break;
            case 'viewed':
                sortOption = { viewCount: -1 };
                break;
        }

        // Execute query with pagination
        const bookmarks = await Bookmark.find(query)
            .sort(sortOption)
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .lean();

        // Get total count for pagination
        const total = await Bookmark.countDocuments(query);

        // Get collection stats
        const collections = await Bookmark.getCollectionStats(userId);

        res.json({
            success: true,
            data: {
                bookmarks,
                pagination: {
                    current: parseInt(page),
                    pages: Math.ceil(total / limit),
                    total,
                    limit: parseInt(limit)
                },
                collections,
                stats: {
                    total,
                    byType: await getBookmarkStats(userId),
                    byStatus: await getStatusStats(userId)
                }
            }
        });

    } catch (error) {
        console.error('Get bookmarks error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to fetch bookmarks',
            error: error.message 
        });
    }
};

// @desc    Update bookmark
// @route   PUT /api/bookmarks/:id
// @access  Private
const updateBookmark = async (req, res) => {
    try {
        const userId = req.user?.id;
        const bookmarkId = req.params.id;
        const updates = req.body;

        const bookmark = await Bookmark.findOne({
            _id: bookmarkId,
            userId
        });

        if (!bookmark) {
            return res.status(404).json({ 
                success: false, 
                message: 'Bookmark not found' 
            });
        }

        // Allow specific fields to be updated
        const allowedUpdates = [
            'notes', 'tags', 'priority', 'status', 
            'collections', 'readAt', 'appliedAt'
        ];

        allowedUpdates.forEach(field => {
            if (updates[field] !== undefined) {
                bookmark[field] = updates[field];
            }
        });

        // Handle status changes
        if (updates.status === 'read' && !bookmark.readAt) {
            bookmark.readAt = new Date();
        }
        
        if (updates.status === 'applied' && !bookmark.appliedAt) {
            bookmark.appliedAt = new Date();
        }

        await bookmark.save();

        res.json({
            success: true,
            message: 'Bookmark updated successfully',
            bookmark
        });

    } catch (error) {
        console.error('Update bookmark error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to update bookmark',
            error: error.message 
        });
    }
};

// @desc    Delete bookmark
// @route   DELETE /api/bookmarks/:id
// @access  Private
const deleteBookmark = async (req, res) => {
    try {
        const userId = req.user?.id;
        const bookmarkId = req.params.id;

        const bookmark = await Bookmark.findOneAndDelete({
            _id: bookmarkId,
            userId
        });

        if (!bookmark) {
            return res.status(404).json({ 
                success: false, 
                message: 'Bookmark not found' 
            });
        }

        // Update engagement stats on original item
        if (bookmark.itemType === 'news') {
            await Content.findByIdAndUpdate(bookmark.itemId, {
                $inc: { 'engagement.bookmarks': -1 }
            });
        } else if (bookmark.itemType === 'internship') {
            await Internship.findByIdAndUpdate(bookmark.itemId, {
                $inc: { 'analytics.bookmarks': -1 }
            });
        }

        res.json({
            success: true,
            message: 'Bookmark deleted successfully'
        });

    } catch (error) {
        console.error('Delete bookmark error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to delete bookmark',
            error: error.message 
        });
    }
};

// @desc    Get upcoming deadlines
// @route   GET /api/bookmarks/deadlines
// @access  Private
const getUpcomingDeadlines = async (req, res) => {
    try {
        const userId = req.user?.id;
        const { days = 7 } = req.query;

        const deadlines = await Bookmark.getUpcomingDeadlines(userId, parseInt(days));

        res.json({
            success: true,
            data: deadlines
        });

    } catch (error) {
        console.error('Get deadlines error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to fetch deadlines',
            error: error.message 
        });
    }
};

// @desc    Bulk operations on bookmarks
// @route   POST /api/bookmarks/bulk
// @access  Private
const bulkBookmarkOperation = async (req, res) => {
    try {
        const userId = req.user?.id;
        const { operation, bookmarkIds, updates } = req.body;

        if (!['update', 'delete', 'move'].includes(operation)) {
            return res.status(400).json({ 
                success: false, 
                message: 'Invalid operation' 
            });
        }

        let result;

        switch (operation) {
            case 'update':
                result = await Bookmark.updateMany(
                    { _id: { $in: bookmarkIds }, userId },
                    { $set: updates }
                );
                break;
                
            case 'delete':
                result = await Bookmark.deleteMany(
                    { _id: { $in: bookmarkIds }, userId }
                );
                break;
                
            case 'move':
                result = await Bookmark.updateMany(
                    { _id: { $in: bookmarkIds }, userId },
                    { $set: { 'collections.0.name': updates.collection } }
                );
                break;
        }

        res.json({
            success: true,
            message: `Bulk ${operation} completed`,
            modifiedCount: result.modifiedCount || result.deletedCount
        });

    } catch (error) {
        console.error('Bulk operation error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Bulk operation failed',
            error: error.message 
        });
    }
};

// Helper functions
const getBookmarkStats = async (userId) => {
    return await Bookmark.aggregate([
        { $match: { userId: mongoose.Types.ObjectId(userId) } },
        { 
            $group: {
                _id: '$itemType',
                count: { $sum: 1 }
            }
        }
    ]);
};

const getStatusStats = async (userId) => {
    return await Bookmark.aggregate([
        { $match: { userId: mongoose.Types.ObjectId(userId) } },
        { 
            $group: {
                _id: '$status',
                count: { $sum: 1 }
            }
        }
    ]);
};

module.exports = {
    saveBookmark,
    getUserBookmarks,
    updateBookmark,
    deleteBookmark,
    getUpcomingDeadlines,
    bulkBookmarkOperation
};

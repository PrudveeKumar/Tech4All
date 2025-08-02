// models/bookmarkModel.js - User bookmarking system
const mongoose = require('mongoose');

const bookmarkSchema = new mongoose.Schema({
    /**
     * User Information
     */
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true
    },
    
    userEmail: {
        type: String,
        required: true,
        index: true // For guest users or email-based lookup
    },

    /**
     * Bookmarked Item Details
     */
    itemType: {
        type: String,
        required: true,
        enum: ['news', 'internship', 'job', 'course', 'hackathon'],
        index: true
    },
    
    itemId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        index: true
    },
    
    // Store essential item data for quick access (denormalized for performance)
    itemData: {
        title: {
            type: String,
            required: true
        },
        
        summary: String,
        
        link: String,
        
        // Type-specific fields
        imageUrl: String,           // For news articles
        companyName: String,        // For internships/jobs
        companyLogo: String,        // For internships/jobs
        category: String,           // For news/courses
        location: String,           // For internships/jobs
        deadline: Date,             // For internships/jobs/hackathons
        workMode: String,           // For internships/jobs
        salary: String,             // For jobs
        duration: String,           // For internships/courses
        
        // Common metadata
        source: String,
        publishedAt: Date,
        tags: [String]
    },

    /**
     * Bookmark Management
     */
    collections: [{
        name: {
            type: String,
            default: 'default'
        },
        color: {
            type: String,
            default: '#3b82f6' // Blue
        },
        icon: {
            type: String,
            default: 'bookmark'
        }
    }],
    
    notes: {
        type: String,
        maxLength: 500
    },
    
    tags: [{
        type: String,
        lowercase: true,
        trim: true
    }],
    
    priority: {
        type: String,
        enum: ['low', 'medium', 'high', 'urgent'],
        default: 'medium'
    },
    
    /**
     * Status Tracking
     */
    status: {
        type: String,
        enum: ['saved', 'read', 'applied', 'completed', 'archived'],
        default: 'saved',
        index: true
    },
    
    readAt: Date,
    appliedAt: Date,
    completedAt: Date,
    
    /**
     * Engagement Tracking
     */
    viewCount: {
        type: Number,
        default: 0
    },
    
    lastViewed: {
        type: Date,
        default: Date.now
    },
    
    shared: {
        count: {
            type: Number,
            default: 0
        },
        platforms: [String] // 'twitter', 'linkedin', 'email', etc.
    },
    
    /**
     * Reminder System
     */
    reminders: [{
        date: Date,
        message: String,
        type: {
            type: String,
            enum: ['deadline', 'follow-up', 'review', 'custom']
        },
        sent: {
            type: Boolean,
            default: false
        }
    }],
    
    /**
     * Analytics
     */
    analytics: {
        savedFrom: String,          // 'homepage', 'search', 'category', etc.
        device: String,             // 'mobile', 'desktop', 'tablet'
        referrer: String,
        userAgent: String
    }

}, {
    timestamps: true,
    versionKey: 'version'
});

// Compound indexes for efficient queries
bookmarkSchema.index({ userId: 1, itemType: 1, createdAt: -1 });
bookmarkSchema.index({ userId: 1, status: 1, createdAt: -1 });
bookmarkSchema.index({ userId: 1, 'collections.name': 1 });
bookmarkSchema.index({ userEmail: 1, itemType: 1 });
bookmarkSchema.index({ itemType: 1, itemId: 1 }, { unique: false }); // Allow multiple users to bookmark same item
bookmarkSchema.index({ 'itemData.deadline': 1, status: 1 }); // For deadline alerts

// Unique constraint: one bookmark per user per item
bookmarkSchema.index({ userId: 1, itemId: 1, itemType: 1 }, { unique: true });

// Text search for bookmarks
bookmarkSchema.index({
    'itemData.title': 'text',
    'itemData.summary': 'text',
    'itemData.companyName': 'text',
    notes: 'text',
    tags: 'text'
}, {
    weights: {
        'itemData.title': 10,
        'itemData.companyName': 8,
        tags: 5,
        notes: 3,
        'itemData.summary': 2
    }
});

// Virtual for deadline status
bookmarkSchema.virtual('deadlineStatus').get(function() {
    if (!this.itemData.deadline) return null;
    
    const now = new Date();
    const deadline = new Date(this.itemData.deadline);
    const daysLeft = Math.ceil((deadline - now) / (1000 * 60 * 60 * 24));
    
    if (daysLeft < 0) return 'expired';
    if (daysLeft <= 1) return 'urgent';
    if (daysLeft <= 7) return 'soon';
    return 'upcoming';
});

// Virtual for formatted deadline
bookmarkSchema.virtual('deadlineFormatted').get(function() {
    if (!this.itemData.deadline) return null;
    
    const deadline = new Date(this.itemData.deadline);
    const now = new Date();
    const daysLeft = Math.ceil((deadline - now) / (1000 * 60 * 60 * 24));
    
    if (daysLeft < 0) return `${Math.abs(daysLeft)} days ago`;
    if (daysLeft === 0) return 'Today';
    if (daysLeft === 1) return 'Tomorrow';
    return `${daysLeft} days left`;
});

// Pre-save middleware
bookmarkSchema.pre('save', function(next) {
    // Update lastViewed when bookmark is accessed
    if (this.isModified('viewCount')) {
        this.lastViewed = new Date();
    }
    
    // Set default collection if none specified
    if (!this.collections || this.collections.length === 0) {
        this.collections = [{
            name: 'default',
            color: '#3b82f6',
            icon: 'bookmark'
        }];
    }
    
    next();
});

// Instance methods
bookmarkSchema.methods.markAsRead = function() {
    this.status = 'read';
    this.readAt = new Date();
    return this.save();
};

bookmarkSchema.methods.markAsApplied = function() {
    this.status = 'applied';
    this.appliedAt = new Date();
    return this.save();
};

bookmarkSchema.methods.addToCollection = function(collectionName, color = '#3b82f6', icon = 'bookmark') {
    const existingCollection = this.collections.find(c => c.name === collectionName);
    if (!existingCollection) {
        this.collections.push({ name: collectionName, color, icon });
    }
    return this.save();
};

bookmarkSchema.methods.addReminder = function(date, message, type = 'custom') {
    this.reminders.push({ date, message, type });
    return this.save();
};

// Static methods
bookmarkSchema.statics.getByUser = function(userId, options = {}) {
    const query = { userId };
    
    if (options.itemType) query.itemType = options.itemType;
    if (options.status) query.status = options.status;
    if (options.collection) query['collections.name'] = options.collection;
    
    return this.find(query)
        .sort(options.sort || { createdAt: -1 })
        .limit(options.limit || 50);
};

bookmarkSchema.statics.getUpcomingDeadlines = function(userId, days = 7) {
    const now = new Date();
    const futureDate = new Date(now.getTime() + (days * 24 * 60 * 60 * 1000));
    
    return this.find({
        userId,
        'itemData.deadline': { $gte: now, $lte: futureDate },
        status: { $in: ['saved', 'read'] }
    }).sort({ 'itemData.deadline': 1 });
};

bookmarkSchema.statics.getCollectionStats = function(userId) {
    return this.aggregate([
        { $match: { userId: mongoose.Types.ObjectId(userId) } },
        { $unwind: '$collections' },
        { 
            $group: {
                _id: '$collections.name',
                count: { $sum: 1 },
                color: { $first: '$collections.color' },
                icon: { $first: '$collections.icon' }
            }
        },
        { $sort: { count: -1 } }
    ]);
};

module.exports = mongoose.model('Bookmark', bookmarkSchema);

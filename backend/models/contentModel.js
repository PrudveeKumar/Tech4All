// models/contentModel.js
const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a title'],
        trim: true,
        maxLength: [200, 'Title cannot exceed 200 characters'],
        index: 'text' // Enable text search
    },
    summary: {
        type: String,
        required: [true, 'Please add a summary'],
        maxLength: [1000, 'Summary cannot exceed 1000 characters']
    },
    content: {
        type: String,
        default: '' // Full article content if available
    },
    link: {
        type: String,
        required: [true, 'Please add a source link'],
        unique: true, // Prevent duplicates
        validate: {
            validator: function(v) {
                return /^https?:\/\/.+/.test(v);
            },
            message: 'Please provide a valid URL'
        }
    },

    /**
     * Enhanced Image Management
     */
    images: {
        // Primary image from RSS/API
        primary: {
            url: {
                type: String,
                default: null,
                validate: {
                    validator: function(v) {
                        return !v || /^https?:\/\/.+\.(jpg|jpeg|png|gif|webp)$/i.test(v);
                    },
                    message: 'Please provide a valid image URL'
                }
            },
            alt: {
                type: String,
                default: ''
            },
            width: Number,
            height: Number
        },
        
        // Fallback images
        fallbacks: [{
            url: String,
            source: {
                type: String,
                enum: ['unsplash', 'generated', 'placeholder', 'api']
            },
            alt: String
        }],
        
        // Generated/AI images
        generated: {
            unsplashQuery: String, // Query used for Unsplash
            aiPrompt: String,      // AI generation prompt
            placeholderType: {
                type: String,
                enum: ['tech', 'ai', 'crypto', 'startup', 'science'],
                default: 'tech'
            }
        }
    },

    category: {
        type: String,
        required: true,
        enum: [
            // Core CS Topics
            'AI & Machine Learning',
            'Software Development', 
            'Web Development',
            'Mobile Development',
            'Data Science & Analytics',
            'Cybersecurity',
            'Cloud Computing',
            'DevOps & Infrastructure',
            'Blockchain & Crypto',
            'Database Technologies',
            
            // Emerging Technologies
            'Quantum Computing',
            'IoT & Edge Computing',
            'AR/VR & Metaverse',
            'Robotics & Automation',
            'Game Development',
            
            // Career & Professional
            'Tech Internships',
            'Job Market Trends',
            'Interview Preparation',
            'Career Development',
            'Startup & Entrepreneurship',
            
            // Learning & Development
            'Programming Languages',
            'Frameworks & Libraries',
            'Development Tools',
            'Online Courses',
            'Certifications',
            'Hackathons & Competitions',
            
            // Industry & Business
            'Tech Industry News',
            'Product Launches',
            'Company Updates',
            'Funding & Acquisitions',
            'Open Source Projects'
        ],
        index: true
    },
    
    tags: [{
        type: String,
        lowercase: true,
        trim: true
    }],

    /**
     * Engagement & Ranking
     */
    score: {
        type: Number,
        default: 0,
        index: -1, // Descending index for faster sorting
        min: 0,
        max: 1000
    },
    
    engagement: {
        views: { type: Number, default: 0 },
        clicks: { type: Number, default: 0 },
        shares: { type: Number, default: 0 },
        bookmarks: { type: Number, default: 0 }
    },

    /**
     * Source & Attribution
     */
    source: {
        name: String,        // "TechCrunch", "The Verge"
        domain: String,      // "techcrunch.com"
        favicon: String,     // Source favicon URL
        credibilityScore: {  // 1-10 rating
            type: Number,
            min: 1,
            max: 10,
            default: 5
        }
    },

    // Legacy field for backward compatibility
    imageUrl: { type: String },
    
    // Enhanced metadata (expanding existing)
    metadata: {
        wordCount: { type: Number, default: 0 },
        readingTime: { type: Number, default: 1 },
        keyPoints: [{ type: String }],
        hasLongContent: { type: Boolean, default: false },
        
        // New fields
        sentiment: {
            type: String,
            enum: ['positive', 'neutral', 'negative']
        },
        
        seo: {
            slug: {
                type: String,
                unique: true,
                sparse: true
            },
            metaDescription: String,
            keywords: [String]
        }
    },

    /**
     * Publication & Status
     */
    publishedAt: {
        type: Date,
        default: null,
        index: -1
    },
    
    status: {
        type: String,
        enum: ['draft', 'published', 'archived', 'featured'],
        default: 'published',
        index: true
    },

    /**
     * Featured Content Management
     */
    featured: {
        isFeatured: {
            type: Boolean,
            default: false,
            index: true
        },
        featuredUntil: Date,
        featuredReason: String
    }
}, {
    timestamps: true,
    versionKey: 'version'
});

// Compound indexes for common queries
contentSchema.index({ category: 1, score: -1, createdAt: -1 });
contentSchema.index({ status: 1, publishedAt: -1 });
contentSchema.index({ 'featured.isFeatured': 1, score: -1 });
contentSchema.index({ 'source.domain': 1, createdAt: -1 });

// Text index for full-text search
contentSchema.index({
    title: 'text',
    summary: 'text',
    tags: 'text'
}, {
    weights: {
        title: 10,
        summary: 5,
        tags: 1
    }
});

// Virtual for primary image URL with fallback
contentSchema.virtual('primaryImageUrl').get(function() {
    // Priority: new images structure -> legacy imageUrl -> generated fallback
    if (this.images?.primary?.url) {
        return this.images.primary.url;
    }
    
    if (this.imageUrl) {
        return this.imageUrl;
    }
    
    if (this.images?.fallbacks?.length > 0) {
        return this.images.fallbacks[0].url;
    }
    
    // Generate Unsplash URL based on category
    const query = this.images?.generated?.unsplashQuery || 
                  this.category.toLowerCase().replace(/[^a-z0-9]/g, '+');
    return `https://source.unsplash.com/800x400/?${query}`;
});

// Pre-save middleware to generate slug and extract metadata
contentSchema.pre('save', function(next) {
    if (this.isNew || this.isModified('title')) {
        // Initialize metadata if not exists
        this.metadata = this.metadata || {};
        this.metadata.seo = this.metadata.seo || {};
        
        // Generate slug from title
        this.metadata.seo.slug = this.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '')
            .substring(0, 100);
        
        // Extract domain from link
        if (this.link) {
            try {
                const url = new URL(this.link);
                this.source = this.source || {};
                this.source.domain = url.hostname;
            } catch (err) {
                // Invalid URL handling
            }
        }
    }
    
    // Migrate legacy imageUrl to new structure
    if (this.imageUrl && !this.images?.primary?.url) {
        this.images = this.images || {};
        this.images.primary = {
            url: this.imageUrl,
            alt: this.title || '',
            width: null,
            height: null
        };
    }
    
    next();
});

module.exports = mongoose.model('Content', contentSchema);
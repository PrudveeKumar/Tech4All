// models/internshipModel.js
const mongoose = require('mongoose');

const internshipSchema = new mongoose.Schema({
    /**
     * Core Internship Details
     */
    title: {
        type: String,
        required: [true, 'Please provide an internship title.'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Please provide a description.']
    },
    applyLink: {
        type: String,
        required: [true, 'Please provide an application link.']
    },
    
    /**
     * Enhanced Company Information
     */
    company: {
        name: {
            type: String,
            required: [true, 'Please provide a company name.'],
            trim: true,
            index: true
        },
        
        // Enhanced logo management
        logo: {
            primary: {
                url: {
                    type: String,
                    default: null,
                    validate: {
                        validator: function(v) {
                            return !v || /^https?:\/\/.+\.(jpg|jpeg|png|gif|webp|svg)$/i.test(v);
                        },
                        message: 'Please provide a valid logo URL'
                    }
                },
                alt: String,
                width: Number,
                height: Number
            },
            
            fallbacks: [{
                url: String,
                source: {
                    type: String,
                    enum: ['clearbit', 'brandfetch', 'google', 'generated', 'placeholder']
                },
                quality: {
                    type: String,
                    enum: ['high', 'medium', 'low'],
                    default: 'medium'
                }
            }],
            
            generated: {
                backgroundColor: String,    // Hex color for generated logos
                textColor: String,         // Text color for initials
                style: {
                    type: String,
                    enum: ['initials', 'icon', 'pattern'],
                    default: 'initials'
                }
            }
        },
        
        website: String,
        industry: {
            type: String,
            enum: [
                'Technology',
                'Finance',
                'Healthcare',
                'Education',
                'E-commerce',
                'Gaming',
                'Consulting',
                'Startup',
                'Enterprise',
                'Government',
                'Non-profit',
                'Other'
            ]
        },
        size: {
            type: String,
            enum: ['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+']
        },
        founded: Number,
        headquarters: String,
        description: String
    },

    /**
     * Enhanced Location & Work Mode
     */
    location: {
        primary: {
            type: String,
            required: true
        },
        
        workMode: {
            type: String,
            enum: ['remote', 'onsite', 'hybrid'],
            required: true,
            index: true
        },
        
        timezone: String,
        country: String,
        city: String
    },

    /**
     * Enhanced Application Details
     */
    application: {
        applyLink: {
            type: String,
            required: [true, 'Please provide an application link.'],
            validate: {
                validator: function(v) {
                    return /^https?:\/\/.+/.test(v);
                },
                message: 'Please provide a valid URL'
            }
        },
        
        deadline: {
            type: Date,
            default: null,
            index: 1
        },
        
        process: {
            type: String,
            enum: ['direct', 'email', 'form', 'linkedin', 'other'],
            default: 'direct'
        }
    },

    /**
     * Skills & Requirements
     */
    skills: {
        required: [{
            name: String,
            level: {
                type: String,
                enum: ['beginner', 'intermediate', 'advanced', 'expert']
            }
        }],
        preferred: [String]
    },

    /**
     * Engagement Analytics
     */
    analytics: {
        views: { type: Number, default: 0 },
        clicks: { type: Number, default: 0 },
        applications: { type: Number, default: 0 },
        bookmarks: { type: Number, default: 0 }
    },

    /**
     * Enhanced Date & Status Information
     */
    dates: {
        posted: {
            type: Date,
            default: Date.now
        },
        applicationDeadline: {
            type: Date,
            default: null
        },
        startDate: Date,
        duration: {
            months: Number,
            flexible: Boolean
        }
    },

    /**
     * Status & Quality Management
     */
    status: {
        type: String,
        enum: ['active', 'closed', 'filled', 'draft', 'expired'],
        default: 'active',
        index: true
    },
    
    quality: {
        score: {
            type: Number,
            default: 50,
            min: 0,
            max: 100,
            index: -1
        },
        verified: {
            type: Boolean,
            default: false
        }
    },

    /**
     * Enhanced Source Tracking
     */
    source: {
        platform: {
            type: String,
            required: true,
            index: true
        },
        externalId: {
            type: String,
            required: true,
            index: true
        },
        sourceUrl: String,
        lastSynced: {
            type: Date,
            default: Date.now
        }
    },

    // Legacy fields for backward compatibility
    companyName: String,
    companyLogoUrl: String,
    applyLink: String,
    postedAt: Date,
    applyDeadline: Date,
    locationType: String
}, {
    timestamps: true,
    versionKey: 'version'
});

// Compound indexes for optimized queries
internshipSchema.index({ status: 1, 'quality.score': -1, createdAt: -1 });
internshipSchema.index({ 'location.workMode': 1, status: 1 });
internshipSchema.index({ 'company.industry': 1, status: 1 });
internshipSchema.index({ 'application.deadline': 1, status: 1 });

// Text search index
internshipSchema.index({
    title: 'text',
    description: 'text',
    'company.name': 'text'
}, {
    weights: {
        title: 10,
        'company.name': 8,
        description: 5
    }
});

// Unique constraint on source platform + external ID
internshipSchema.index({ 'source.platform': 1, 'source.externalId': 1 }, { unique: true });

// Virtual for company logo URL with fallback
internshipSchema.virtual('logoUrl').get(function() {
    // Priority: new logo structure -> legacy companyLogoUrl -> generated
    if (this.company?.logo?.primary?.url) {
        return this.company.logo.primary.url;
    }
    
    if (this.companyLogoUrl) {
        return this.companyLogoUrl;
    }
    
    if (this.company?.logo?.fallbacks?.length > 0) {
        return this.company.logo.fallbacks[0].url;
    }
    
    // Generate logo using company name initials
    const companyName = this.company?.name || this.companyName || 'Company';
    const initials = companyName
        .split(' ')
        .slice(0, 2)
        .map(word => word[0])
        .join('')
        .toUpperCase();
    
    const bgColor = this.company?.logo?.generated?.backgroundColor || '0066cc';
    const textColor = this.company?.logo?.generated?.textColor || 'ffffff';
    
    return `https://ui-avatars.com/api/?name=${initials}&background=${bgColor.replace('#', '')}&color=${textColor.replace('#', '')}&size=128&font-size=0.6&bold=true`;
});

// Pre-save middleware for data migration and quality scoring
internshipSchema.pre('save', function(next) {
    // Migrate legacy fields to new structure
    if (this.companyName && !this.company?.name) {
        this.company = this.company || {};
        this.company.name = this.companyName;
    }
    
    if (this.companyLogoUrl && !this.company?.logo?.primary?.url) {
        this.company = this.company || {};
        this.company.logo = this.company.logo || {};
        this.company.logo.primary = {
            url: this.companyLogoUrl,
            alt: `${this.company.name} logo`
        };
    }
    
    if (this.applyLink && !this.application?.applyLink) {
        this.application = this.application || {};
        this.application.applyLink = this.applyLink;
    }
    
    if (this.applyDeadline && !this.application?.deadline) {
        this.application = this.application || {};
        this.application.deadline = this.applyDeadline;
    }
    
    if (this.locationType && !this.location?.workMode) {
        this.location = this.location || {};
        this.location.workMode = this.locationType.toLowerCase();
    }
    
    // Calculate quality score
    let completeness = 0;
    const fields = ['title', 'description', 'company.name', 'location.primary', 'application.applyLink'];
    
    fields.forEach(field => {
        if (this.get(field)) completeness += 100 / fields.length;
    });
    
    this.quality = this.quality || {};
    this.quality.score = Math.round(completeness);
    
    next();
});

module.exports = mongoose.model('Internship', internshipSchema);
// models/enhanced/internshipModel.js - IMPROVED SCHEMA FOR ATLAS
const mongoose = require('mongoose');

// Enhanced schema for internships with comprehensive image and company data
const internshipSchema = new mongoose.Schema({
    /**
     * Core Internship Details
     */
    title: {
        type: String,
        required: [true, 'Please provide an internship title.'],
        trim: true,
        maxLength: [150, 'Title cannot exceed 150 characters'],
        index: 'text'
    },
    
    description: {
        type: String,
        required: [true, 'Please provide a description.'],
        maxLength: [2000, 'Description cannot exceed 2000 characters']
    },
    
    requirements: [String], // Skills/requirements array
    
    responsibilities: [String], // Key responsibilities
    
    benefits: [String], // Perks and benefits

    /**
     * Application Details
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
        
        applicationDeadline: {
            type: Date,
            default: null,
            index: 1
        },
        
        applicationProcess: {
            type: String,
            enum: ['direct', 'email', 'form', 'linkedin', 'other'],
            default: 'direct'
        },
        
        documentsRequired: [String] // CV, Cover Letter, Portfolio, etc.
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
        
        details: {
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
            description: String,
            socialMedia: {
                linkedin: String,
                twitter: String,
                github: String,
                facebook: String
            }
        },
        
        reputation: {
            rating: {
                type: Number,
                min: 1,
                max: 5,
                default: 3
            },
            glassdoorRating: Number,
            employeeCount: Number,
            trustScore: {
                type: Number,
                min: 0,
                max: 100,
                default: 50
            }
        }
    },

    /**
     * Position Details
     */
    position: {
        department: String,          // Engineering, Marketing, etc.
        level: {
            type: String,
            enum: ['entry', 'intermediate', 'senior'],
            default: 'entry'
        },
        duration: {
            months: {
                type: Number,
                min: 1,
                max: 12
            },
            startDate: Date,
            endDate: Date,
            flexible: {
                type: Boolean,
                default: false
            }
        },
        workload: {
            hoursPerWeek: {
                type: Number,
                min: 10,
                max: 60
            },
            schedule: {
                type: String,
                enum: ['full-time', 'part-time', 'flexible']
            }
        }
    },

    /**
     * Location & Work Mode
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
        
        // Detailed location for onsite/hybrid
        address: {
            street: String,
            city: String,
            state: String,
            country: String,
            zipCode: String,
            coordinates: {
                lat: Number,
                lng: Number
            }
        },
        
        remotePolicy: {
            type: String,
            enum: ['global', 'region-specific', 'country-specific', 'timezone-specific']
        }
    },

    /**
     * Compensation & Benefits
     */
    compensation: {
        salary: {
            amount: Number,
            currency: {
                type: String,
                default: 'USD'
            },
            period: {
                type: String,
                enum: ['hourly', 'monthly', 'total'],
                default: 'monthly'
            }
        },
        
        stipend: {
            amount: Number,
            currency: String,
            type: {
                type: String,
                enum: ['travel', 'accommodation', 'meals', 'general']
            }
        },
        
        equity: Boolean,
        
        benefits: [String] // Health insurance, etc.
    },

    /**
     * Skills & Technology
     */
    skills: {
        required: [{
            name: String,
            level: {
                type: String,
                enum: ['beginner', 'intermediate', 'advanced', 'expert']
            },
            category: {
                type: String,
                enum: ['programming', 'framework', 'tool', 'soft-skill', 'domain']
            }
        }],
        
        preferred: [String],
        
        technologies: [{
            name: String,
            category: {
                type: String,
                enum: ['frontend', 'backend', 'database', 'cloud', 'mobile', 'ai-ml', 'devops']
            },
            required: Boolean
        }]
    },

    /**
     * Engagement & Analytics
     */
    analytics: {
        views: { type: Number, default: 0 },
        clicks: { type: Number, default: 0 },
        applications: { type: Number, default: 0 },
        bookmarks: { type: Number, default: 0 },
        
        // Click tracking
        clickSources: [{
            source: String,
            count: Number,
            lastClick: Date
        }]
    },

    /**
     * Content Quality & Ranking
     */
    quality: {
        score: {
            type: Number,
            default: 50,
            min: 0,
            max: 100,
            index: -1
        },
        
        completeness: {
            type: Number,
            default: 0,
            min: 0,
            max: 100
        },
        
        verified: {
            type: Boolean,
            default: false
        },
        
        lastVerified: Date
    },

    /**
     * Status & Publication
     */
    status: {
        type: String,
        enum: ['active', 'closed', 'filled', 'draft', 'expired'],
        default: 'active',
        index: true
    },
    
    featured: {
        isFeatured: {
            type: Boolean,
            default: false,
            index: true
        },
        featuredUntil: Date,
        priority: {
            type: Number,
            min: 1,
            max: 10,
            default: 5
        }
    },

    /**
     * Source & Tracking
     */
    source: {
        platform: {
            type: String,
            required: true,
            index: true
        }, // "LinkedIn", "AngelList", "JSearch", "Manual"
        
        externalId: {
            type: String,
            required: true,
            index: true
        },
        
        sourceUrl: String,
        
        lastSynced: {
            type: Date,
            default: Date.now
        },
        
        syncStatus: {
            type: String,
            enum: ['pending', 'synced', 'failed', 'manual'],
            default: 'synced'
        }
    }

}, {
    timestamps: true,
    versionKey: 'version'
});

// Compound indexes for optimized queries
internshipSchema.index({ status: 1, 'quality.score': -1, createdAt: -1 });
internshipSchema.index({ 'location.workMode': 1, status: 1 });
internshipSchema.index({ 'company.details.industry': 1, status: 1 });
internshipSchema.index({ 'featured.isFeatured': 1, 'featured.priority': -1 });
internshipSchema.index({ 'application.applicationDeadline': 1, status: 1 });

// Text search index
internshipSchema.index({
    title: 'text',
    description: 'text',
    'company.name': 'text',
    'skills.required.name': 'text'
}, {
    weights: {
        title: 10,
        'company.name': 8,
        description: 5,
        'skills.required.name': 3
    }
});

// Unique constraint on source platform + external ID
internshipSchema.index({ 'source.platform': 1, 'source.externalId': 1 }, { unique: true });

// Virtual for company logo URL with fallback
internshipSchema.virtual('logoUrl').get(function() {
    if (this.company?.logo?.primary?.url) {
        return this.company.logo.primary.url;
    }
    
    if (this.company?.logo?.fallbacks?.length > 0) {
        return this.company.logo.fallbacks[0].url;
    }
    
    // Generate logo using company name initials
    const initials = this.company?.name
        ?.split(' ')
        .slice(0, 2)
        .map(word => word[0])
        .join('')
        .toUpperCase() || 'IN';
    
    const bgColor = this.company?.logo?.generated?.backgroundColor || '0066cc';
    const textColor = this.company?.logo?.generated?.textColor || 'ffffff';
    
    return `https://ui-avatars.com/api/?name=${initials}&background=${bgColor.replace('#', '')}&color=${textColor.replace('#', '')}&size=128&font-size=0.6&bold=true`;
});

// Virtual for deadline status
internshipSchema.virtual('deadlineStatus').get(function() {
    if (!this.application?.applicationDeadline) return 'no-deadline';
    
    const now = new Date();
    const deadline = new Date(this.application.applicationDeadline);
    const daysLeft = Math.ceil((deadline - now) / (1000 * 60 * 60 * 24));
    
    if (daysLeft < 0) return 'expired';
    if (daysLeft <= 3) return 'urgent';
    if (daysLeft <= 7) return 'soon';
    return 'open';
});

// Pre-save middleware for quality scoring
internshipSchema.pre('save', function(next) {
    // Calculate completeness score
    let completeness = 0;
    const fields = [
        'title', 'description', 'company.name', 'location.primary',
        'application.applyLink', 'position.duration.months'
    ];
    
    fields.forEach(field => {
        if (this.get(field)) completeness += 100 / fields.length;
    });
    
    this.quality.completeness = Math.round(completeness);
    
    // Bonus points for additional fields
    if (this.requirements?.length > 0) this.quality.completeness += 5;
    if (this.company?.logo?.primary?.url) this.quality.completeness += 5;
    if (this.compensation?.salary?.amount) this.quality.completeness += 10;
    
    this.quality.completeness = Math.min(100, this.quality.completeness);
    
    next();
});

module.exports = mongoose.model('Internship', internshipSchema);

// models/userModel.js
const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    // Basic Information
    name: {
        type: String,
        required: [true, 'Please add a name']
    },
    email: {
        type: String,
        required: [true, 'Please add an email'],
        unique: true
    },
    password: {
        type: String,
        required: function() {
            // Password is required only if it's not an OAuth user
            return !this.isOAuthUser;
        }
    },
    isOAuthUser: {
        type: Boolean,
        default: false
    },
    picture: {
        type: String,
        default: null
    },

    // Extended Profile Information
    bio: {
        type: String,
        maxlength: [500, 'Bio cannot exceed 500 characters'],
        default: ''
    },
    phone: {
        type: String,
        default: ''
    },
    location: {
        city: { type: String, default: '' },
        country: { type: String, default: '' }
    },
    
    // Professional Information
    jobTitle: {
        type: String,
        default: ''
    },
    company: {
        type: String,
        default: ''
    },
    experience: {
        type: String,
        enum: ['', 'Fresher', '0-1 years', '1-3 years', '3-5 years', '5+ years'],
        default: ''
    },
    
    // Skills and Interests
    skills: [{
        type: String,
        trim: true
    }],
    interests: [{
        type: String,
        trim: true
    }],
    
    // Social Links
    socialLinks: {
        linkedin: { type: String, default: '' },
        github: { type: String, default: '' },
        twitter: { type: String, default: '' },
        portfolio: { type: String, default: '' }
    },
    
    // Education
    education: {
        degree: { type: String, default: '' },
        institution: { type: String, default: '' },
        graduationYear: { type: Number, default: null }
    },
    
    // Preferences
    preferences: {
        jobTypes: [{
            type: String,
            enum: ['Internship', 'Full-time', 'Part-time', 'Contract', 'Remote']
        }],
        industries: [{
            type: String
        }],
        salaryRange: {
            min: { type: Number, default: null },
            max: { type: Number, default: null }
        }
    },
    
    // Privacy Settings
    profileVisibility: {
        type: String,
        enum: ['public', 'private', 'limited'],
        default: 'public'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('User', userSchema);
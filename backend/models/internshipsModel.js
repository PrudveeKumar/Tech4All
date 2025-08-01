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
     * Company Information
     */
    companyName: {
        type: String,
        required: [true, 'Please provide a company name.']
    },
    companyLogoUrl: {
        type: String,
        default: null // URL to the company logo
    },

    /**
     * Location Details
     */
    location: {
        type: String,
        required: true
    },
    locationType: {
        type: String,
        enum: ['Remote', 'Offline', 'Hybrid'], // Restrict to these values
        required: true
    },

    /**
     * Date & Deadline Information
     */
    postedAt: {
        type: Date,
        default: null
    },
    applyDeadline: {
        type: Date,
        default: null
    },

    /**
     * Internal Tracking
     */
    jobId: {
        type: String,
        required: true,
        unique: true, // Prevents duplicate entries from the same source
        index: true
    },
    source: {
        type: String,
        required: true // e.g., "Google Careers", "JSearch", "Devpost"
    }
}, {
    // Automatically adds createdAt and updatedAt fields
    timestamps: true
});

module.exports = mongoose.model('Internship', internshipSchema);
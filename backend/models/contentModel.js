// models/contentModel.js
const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a title'],
        trim: true
    },
    summary: {
        type: String,
        required: [true, 'Please add a summary']
    },
    link: {
        type: String,
        required: [true, 'Please add a source link']
    },
    category: {
        type: String,
        required: true,
        enum: ['AI Tool', 'Internship', 'Hackathon', 'Course'] // Enforces specific categories
    }
}, {
    timestamps: true // Automatically adds createdAt and updatedAt fields
});

module.exports = mongoose.model('Content', contentSchema);
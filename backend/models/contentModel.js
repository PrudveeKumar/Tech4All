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
        ]
    },
    score: {
        type: Number,
        default: 0,
        index: true // Add an index for faster sorting
    },
    imageUrl: { type : String}
}, {
    timestamps: true // Automatically adds createdAt and updatedAt fields
});

module.exports = mongoose.model('Content', contentSchema);
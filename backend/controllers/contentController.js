// controllers/contentController.js
const Content = require('../models/contentModel');

// @desc    Get all content for the feed
// @route   GET /api/content
// @access  Public
const getAllContent = async (req, res) => {
    try {
        // Find all content and sort by newest first
        const content = await Content.find({}).sort({ createdAt: -1 });
        res.status(200).json(content);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Create a new piece of content
// @route   POST /api/content
// @access  Private (you can add user authentication later)
const createContent = async (req, res) => {
    const { title, summary, link, category } = req.body;

    // Simple validation
    if (!title || !summary || !link || !category) {
        return res.status(400).json({ message: 'Please fill all fields' });
    }

    try {
        const newContent = await Content.create({
            title,
            summary,
            link,
            category
        });
        res.status(201).json(newContent);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = {
    getAllContent,
    createContent
};
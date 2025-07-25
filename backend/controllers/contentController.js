// controllers/contentController.js
const Content = require('../models/contentModel');
const axios = require('axios');
// @desc    Get all content for the feed
// @route   GET /api/content
// @access  Public
const getAllContent = async (req, res) => {
    try {
        // Find all content, sort by score (highest first), then by date, and limit the results
        const content = await Content.find({})
            .sort({ score: -1, createdAt: -1 }) // Primary sort: score, Secondary sort: date
            .limit(50); // Show the top 50 most relevant articles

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
const getTrendingNews = async (req, res) => {
    try {
        const apiKey = process.env.NEWS_API_KEY;
        // Fetch top headlines from the US in the technology category
        const response = await axios.get(`https://newsapi.org/v2/top-headlines?country=us&category=technology&apiKey=${apiKey}`);

        // Format the response to match your existing data structure
        const formattedArticles = response.data.articles.map(article => ({
            _id: article.url, // Use URL as a unique key
            title: article.title,
            summary: article.description || 'No summary available.',
            link: article.url,
            category: 'Trending', // Assign a specific category
            score: 1000 // Give it a high score to ensure it appears prominently
        }));

        res.status(200).json(formattedArticles);
    } catch (error) {
        console.error("Error fetching trending news:", error);
        res.status(500).json({ message: 'Server Error' });
    }
};


module.exports = {
    getAllContent,
    createContent,
    getTrendingNews
};
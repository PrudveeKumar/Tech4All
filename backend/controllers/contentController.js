// controllers/contentController.js
const Content = require('../models/contentModel');
const axios = require('axios');
// @desc    Get all content for the feed with enhanced filtering
// @route   GET /api/content
// @access  Public
const getAllContent = async (req, res) => {
    try {
        const { category, search, limit = 20, page = 1, sortBy = 'score' } = req.query;
        
        // Build query object
        const queryObj = {};
        
        if (category && category !== 'all') {
            queryObj.category = category;
        }
        
        if (search) {
            queryObj.$or = [
                { title: { $regex: search, $options: 'i' } },
                { summary: { $regex: search, $options: 'i' } }
            ];
        }
        
        // Sorting options
        let sortOption = {};
        switch (sortBy) {
            case 'newest':
                sortOption = { createdAt: -1 };
                break;
            case 'oldest':
                sortOption = { createdAt: 1 };
                break;
            case 'score':
            default:
                sortOption = { score: -1, createdAt: -1 };
                break;
        }
        
        // Calculate pagination
        const skip = (page - 1) * parseInt(limit);
        
        // Execute query
        const content = await Content.find(queryObj)
            .sort(sortOption)
            .limit(parseInt(limit))
            .skip(skip);
        
        // Get total count for pagination
        const totalCount = await Content.countDocuments(queryObj);
        
        res.status(200).json({
            success: true,
            count: content.length,
            totalCount,
            currentPage: parseInt(page),
            totalPages: Math.ceil(totalCount / parseInt(limit)),
            data: content
        });
        
    } catch (error) {
        console.error('Error fetching content:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Server Error' 
        });
    }
};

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

// @desc    Get content by category with top articles
// @route   GET /api/content/category/:category
// @access  Public
const getContentByCategory = async (req, res) => {
    try {
        const { category } = req.params;
        const { limit = 10 } = req.query;
        
        const content = await Content.find({ category })
            .sort({ score: -1, createdAt: -1 })
            .limit(parseInt(limit));
        
        res.status(200).json({
            success: true,
            category,
            count: content.length,
            data: content
        });
        
    } catch (error) {
        console.error('Error fetching content by category:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Server Error' 
        });
    }
};

// @desc    Get featured content for homepage
// @route   GET /api/content/featured
// @access  Public
const getFeaturedContent = async (req, res) => {
    try {
        // Get top-scored content from each major category
        const categories = [
            'AI & Machine Learning',
            'Software Development',
            'Web Development',
            'Data Science & Analytics',
            'Tech Internships',
            'Cybersecurity'
        ];
        
        const featuredContent = [];
        
        for (const category of categories) {
            const topContent = await Content.findOne({ category })
                .sort({ score: -1, createdAt: -1 });
            
            if (topContent) {
                featuredContent.push(topContent);
            }
        }
        
        // Fill remaining spots with highest-scored content
        const remainingSlots = 10 - featuredContent.length;
        if (remainingSlots > 0) {
            const additionalContent = await Content.find({
                _id: { $nin: featuredContent.map(c => c._id) }
            })
            .sort({ score: -1, createdAt: -1 })
            .limit(remainingSlots);
            
            featuredContent.push(...additionalContent);
        }
        
        res.status(200).json({
            success: true,
            count: featuredContent.length,
            data: featuredContent
        });
        
    } catch (error) {
        console.error('Error fetching featured content:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Server Error' 
        });
    }
};

// @desc    Get available categories
// @route   GET /api/content/categories
// @access  Public
const getCategories = async (req, res) => {
    try {
        const categories = await Content.distinct('category');
        
        // Get count for each category
        const categoriesWithCount = await Promise.all(
            categories.map(async (category) => {
                const count = await Content.countDocuments({ category });
                return { category, count };
            })
        );
        
        // Sort by count (most popular first)
        categoriesWithCount.sort((a, b) => b.count - a.count);
        
        res.status(200).json({
            success: true,
            count: categoriesWithCount.length,
            data: categoriesWithCount
        });
        
    } catch (error) {
        console.error('Error fetching categories:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Server Error' 
        });
    }
};

module.exports = {
    getAllContent,
    createContent,
    getTrendingNews,
    getContentByCategory,
    getFeaturedContent,
    getCategories
};
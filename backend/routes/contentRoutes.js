// routes/contentRoutes.js
const express = require('express');
const router = express.Router();
const { 
    getAllContent, 
    createContent, 
    getTrendingNews,
    getContentByCategory,
    getFeaturedContent,
    getCategories
} = require('../controllers/contentController');

// Route to get all content with filtering
router.get('/', getAllContent);

// Route to get featured content for homepage
router.get('/featured', getFeaturedContent);

// Route to get trending news
router.get('/trending', getTrendingNews);

// Route to get available categories
router.get('/categories', getCategories);

// Route to get content by specific category
router.get('/category/:category', getContentByCategory);

// Route to create new content
router.post('/', createContent);

module.exports = router;
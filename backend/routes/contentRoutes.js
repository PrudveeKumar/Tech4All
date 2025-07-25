// routes/contentRoutes.js
const express = require('express');
const router = express.Router();
const { getAllContent, createContent } = require('../controllers/contentController');
const { getTrendingNews } = require('../controllers/contentController');
// Route to get all content
router.get('/', getAllContent);

// Route to create new content
router.post('/', createContent);
router.get('/trending', getTrendingNews);
// A more streamlined way to write the above:
// router.route('/').get(getAllContent).post(createContent);

module.exports = router;
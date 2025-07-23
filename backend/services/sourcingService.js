// services/sourcingService.js
const Parser = require('rss-parser');
const Content = require('../models/contentModel');

const parser = new Parser();

const fetchFromRSS = async () => {
    console.log('Starting RSS fetch...');
    try {
        // You can replace this URL with any other RSS feed
        const feed = await parser.parseURL('https://techcrunch.com/category/artificial-intelligence/feed/');
        
        let newItemsCount = 0;
        for (const item of feed.items) {
            // Check if content with this link already exists to avoid duplicates
            const existingContent = await Content.findOne({ link: item.link });

            if (!existingContent) {
                // If it doesn't exist, create and save a new entry
                const newContent = new Content({
                    title: item.title,
                    summary: item.contentSnippet || 'No summary available.', // Use snippet as summary
                    link: item.link,
                    category: 'AI Tool' // Or derive this based on the feed
                });
                await newContent.save();
                newItemsCount++;
            }
        }
        
        if (newItemsCount > 0) {
            console.log(`Successfully added ${newItemsCount} new items from RSS feed.`);
        } else {
            console.log('No new items found in RSS feed.');
        }

    } catch (error) {
        console.error('Error fetching from RSS feed:', error);
    }
};

// Add this to services/sourcingService.js (inside the file)
const axios = require('axios');

const fetchFromNewsAPI = async () => {
    console.log('Starting NewsAPI fetch...');
    try {
        const apiKey = process.env.NEWS_API_KEY;
        // Search for articles about "tech internship"
        const response = await axios.get(`https://newsapi.org/v2/everything?q=tech%20internship&apiKey=${apiKey}`);
        
        let newItemsCount = 0;
        for (const article of response.data.articles) {
            // Check for duplicates using the article URL
            const existingContent = await Content.findOne({ link: article.url });

            if (!existingContent) {
                const newContent = new Content({
                    title: article.title,
                    summary: article.description || 'No summary available.',
                    link: article.url,
                    category: 'Internship' // Assigning a relevant category
                });
                await newContent.save();
                newItemsCount++;
            }
        }

        if (newItemsCount > 0) {
            console.log(`Successfully added ${newItemsCount} new items from NewsAPI.`);
        } else {
            console.log('No new items found from NewsAPI.');
        }

    } catch (error) {
        console.error('Error fetching from NewsAPI:', error.response ? error.response.data : error.message);
    }
};

// Update the export at the bottom of the file
module.exports = { fetchFromRSS, fetchFromNewsAPI };
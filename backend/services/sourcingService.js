// services/sourcingService.js
const Parser = require('rss-parser');
const Content = require('../models/contentModel');

const parser = new Parser();

const keywordScores = {
    'breakthrough': 20,
    'launches': 15,
    'unveils': 15,
    'openai': 10,
    'google': 10,
    'nvidia': 10,
    'update': 5,
    'feature': 5
};

const sourceScores = {
    'techcrunch.com': 15,
    'theverge.com': 15,
    'wired.com': 10,
    'arstechnica.com': 10
};

const calculateImportanceScore = (title, summary, link) => {
    let score = 0;
    const lowerCaseTitle = title.toLowerCase();
    const lowerCaseSummary = summary.toLowerCase();

    // 1. Keyword Scoring
    for (const keyword in keywordScores) {
        if (lowerCaseTitle.includes(keyword)) {
            score += keywordScores[keyword] * 1.5; // Extra weight for keywords in title
        }
        if (lowerCaseSummary.includes(keyword)) {
            score += keywordScores[keyword];
        }
    }

    // 2. Source Scoring
    for (const source in sourceScores) {
        if (link.includes(source)) {
            score += sourceScores[source];
            break; // Stop after finding the first matching source
        }
    }
    
    return score;
};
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
                // Calculate the score automatically
            const score = calculateImportanceScore(item.title, item.contentSnippet, item.link);
            
            const newContent = new Content({
                title: item.title,
                summary: item.contentSnippet || 'No summary available.',
                link: item.link,
                category: 'AI Tool', // Or determine category programmatically
                score: score // Save the calculated score
            });
            await newContent.save();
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
                // Calculate the score automatically
            const score = calculateImportanceScore(item.title, item.contentSnippet, item.link);
            
            const newContent = new Content({
                title: item.title,
                summary: item.contentSnippet || 'No summary available.',
                link: item.link,
                category: 'AI Tool', // Or determine category programmatically
                score: score // Save the calculated score
            });
            await newContent.save();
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
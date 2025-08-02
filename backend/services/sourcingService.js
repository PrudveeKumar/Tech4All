// services/sourcingService.js
const Parser = require('rss-parser');
const Content = require('../models/contentModel');
const imageService = require('./imageService');

const parser = new Parser();

const keywordScores = {
    // AI & Machine Learning
    'artificial intelligence': 25, 'machine learning': 25, 'deep learning': 20,
    'neural network': 20, 'tensorflow': 15, 'pytorch': 15, 'openai': 15,
    'chatgpt': 15, 'llm': 15, 'computer vision': 15, 'nlp': 15,
    
    // Programming & Development
    'javascript': 20, 'python': 20, 'java': 20, 'react': 18, 'nodejs': 18,
    'typescript': 15, 'golang': 15, 'rust': 15, 'kotlin': 15, 'swift': 15,
    'vue': 15, 'angular': 15, 'django': 15, 'flask': 15, 'spring': 15,
    
    // Data & Analytics
    'data science': 20, 'big data': 18, 'analytics': 15, 'pandas': 15,
    'sql': 15, 'mongodb': 15, 'postgresql': 15, 'elasticsearch': 15,
    'apache spark': 15, 'kafka': 15, 'hadoop': 15,
    
    // Cloud & Infrastructure
    'aws': 20, 'azure': 20, 'gcp': 18, 'kubernetes': 18, 'docker': 18,
    'terraform': 15, 'jenkins': 15, 'ci/cd': 15, 'microservices': 15,
    'serverless': 15, 'devops': 18,
    
    // Security & Privacy
    'cybersecurity': 20, 'encryption': 15, 'blockchain': 18, 'cryptocurrency': 15,
    'zero trust': 15, 'penetration testing': 15, 'vulnerability': 15,
    
    // Emerging Tech
    'quantum computing': 25, 'edge computing': 18, 'iot': 15, 'ar': 15, 'vr': 15,
    'metaverse': 15, 'web3': 15, 'nft': 12, '5g': 15, 'robotics': 18,
    
    // Mobile & Platforms
    'android': 15, 'ios': 15, 'flutter': 15, 'react native': 15,
    'mobile development': 18, 'cross-platform': 15,
    
    // Career & Professional
    'internship': 20, 'job market': 15, 'tech career': 15, 'coding interview': 18,
    'leetcode': 15, 'system design': 18, 'remote work': 12, 'tech salary': 15,
    
    // Company & Industry
    'google': 12, 'microsoft': 12, 'amazon': 12, 'meta': 12, 'apple': 12,
    'netflix': 12, 'uber': 10, 'airbnb': 10, 'startup': 15, 'ipo': 12,
    'acquisition': 15, 'funding': 15, 'unicorn': 12,
    
    // General Tech
    'breakthrough': 20, 'launches': 15, 'unveils': 15, 'update': 8, 'feature': 8,
    'open source': 15, 'github': 12, 'api': 12, 'sdk': 12, 'framework': 15,
    'library': 12, 'tool': 10, 'platform': 12, 'innovation': 15
};

const sourceScores = {
    // Premier Tech Publications
    'techcrunch.com': 18,
    'theverge.com': 18,
    'arstechnica.com': 16,
    'wired.com': 16,
    
    // Developer-Focused Sources
    'stackoverflow.blog': 20,
    'github.blog': 18,
    'dev.to': 15,
    'medium.com': 12,
    'hackernoon.com': 15,
    'freecodecamp.org': 16,
    
    // CS Academic & Research
    'acm.org': 22,
    'ieee.org': 22,
    'arxiv.org': 20,
    'research.google': 18,
    'ai.googleblog.com': 18,
    'openai.com/blog': 18,
    
    // Industry Leaders
    'engineering.fb.com': 18,
    'netflixtechblog.com': 18,
    'uber-engineering.com': 16,
    'eng.lyft.com': 16,
    'engineering.atspotify.com': 16,
    'dropbox.tech': 16,
    'slack.engineering': 16,
    
    // Cloud & Infrastructure
    'aws.amazon.com/blogs': 16,
    'azure.microsoft.com/blog': 16,
    'cloud.google.com/blog': 16,
    'kubernetes.io/blog': 16,
    
    // Specialized Tech
    'androidstudio.googleblog.com': 15,
    'swift.org/blog': 15,
    'blog.rust-lang.org': 15,
    'nodejs.org/blog': 15,
    'react.dev/blog': 15,
    
    // Security & Privacy
    'krebsonsecurity.com': 16,
    'schneier.com': 16,
    'threatpost.com': 14,
    
    // General Tech News
    'venturebeat.com': 14,
    'engadget.com': 12,
    'gizmodo.com': 12,
    'cnet.com': 12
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

const cheerio = require('cheerio');

const getOgImage = async (articleUrl) => {
    if (!articleUrl) return null;
    try {
        const { data } = await axios.get(articleUrl);
        const $ = cheerio.load(data);
        const imageUrl = $('meta[property="og:image"]').attr('content');
        return imageUrl || null;
    } catch (error) {
        console.error(`Scraping failed for ${articleUrl}: ${error.message}`);
        return null;
    }
};

const getUnsplashImage = async (query) => {
    if (!query) return null;
    try {
        const response = await axios.get('https://api.unsplash.com/search/photos', {
            params: {
                query: query,
                per_page: 1,
                orientation: 'landscape'
            },
            headers: {
                Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}`
            }
        });

        // Return the URL of the first image result, if any
        return response.data.results[0]?.urls?.regular || null;
    } catch (error) {
        console.error(`Unsplash fetch failed: ${error.message}`);
        return null;
    }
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
                // --- IMAGE FALLBACK LOGIC ---
                // 1. Check the RSS feed data for an image first
                // Different feeds use different tags, so we check common ones
                let finalImageUrl = item.enclosure?.url || item['media:content']?.$.url;

                // 2. If no image in the feed, try scraping the page
                if (!finalImageUrl) {
                    console.log(`No RSS image for "${item.title}". Scraping...`);
                    finalImageUrl = await getOgImage(item.link);
                }

                // 3. If scraping fails, try Unsplash as a last resort
                if (!finalImageUrl) {
                    console.log(`Scraping failed for "${item.title}". Trying Unsplash...`);
                    finalImageUrl = await getUnsplashImage(item.title);
                }
                // --- END OF LOGIC ---

                const score = calculateImportanceScore(item.title, item.contentSnippet || '', item.link);
                
                // Enhanced image processing
                const imageData = await imageService.getContentImage({
                    title: item.title,
                    category: 'AI Tool',
                    imageUrl: finalImageUrl
                });
                
                const newContent = new Content({
                    title: item.title,
                    summary: item.contentSnippet || 'No summary available.',
                    link: item.link,
                    category: 'AI Tool',
                    score: score,
                    
                    // New enhanced image structure
                    images: imageData,
                    
                    // Keep legacy field for backward compatibility
                    imageUrl: finalImageUrl,
                    
                    // Enhanced metadata
                    metadata: {
                        wordCount: (item.contentSnippet || '').split(' ').length,
                        readingTime: Math.max(1, Math.ceil((item.contentSnippet || '').split(' ').length / 200)),
                        hasLongContent: (item.contentSnippet || '').length > 500
                    },
                    
                    // Source information
                    source: {
                        name: 'RSS Feed',
                        domain: new URL(item.link).hostname,
                        credibilityScore: sourceScores[new URL(item.link).hostname] || 5
                    },
                    
                    publishedAt: item.pubDate ? new Date(item.pubDate) : new Date()
                });
                await newContent.save();
                
                newItemsCount++; // Correctly increment the counter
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
                 let finalImageUrl = article.urlToImage;

                // 1. If API image is missing, try scraping
                if (!finalImageUrl) {
                    console.log(`No API image for "${article.title}". Scraping...`);
                    finalImageUrl = await getOgImage(article.url);
                }

                // 2. If scraping fails, try Unsplash
                if (!finalImageUrl) {
                    console.log(`Scraping failed for "${article.title}". Trying Unsplash...`);
                    finalImageUrl = await getUnsplashImage(article.title);
                }

                // Use 'article.description' for the summary
                const score = calculateImportanceScore(article.title, article.description || '', article.url);

                // Enhanced image processing for NewsAPI content
                const imageData = await imageService.getContentImage({
                    title: article.title,
                    category: 'Tech Internships',
                    imageUrl: finalImageUrl
                });

                const newContent = new Content({
                    title: article.title,
                    summary: article.description || 'No summary available.',
                    link: article.url,
                    category: 'Tech Internships',
                    score: score,
                    
                    // New enhanced image structure
                    images: imageData,
                    
                    // Keep legacy field for backward compatibility
                    imageUrl: finalImageUrl,
                    
                    // Enhanced metadata
                    metadata: {
                        wordCount: (article.description || '').split(' ').length,
                        readingTime: Math.max(1, Math.ceil((article.description || '').split(' ').length / 200)),
                        hasLongContent: (article.description || '').length > 500
                    },
                    
                    // Source information
                    source: {
                        name: article.source?.name || 'NewsAPI',
                        domain: new URL(article.url).hostname,
                        credibilityScore: sourceScores[new URL(article.url).hostname] || 5
                    },
                    
                    publishedAt: article.publishedAt ? new Date(article.publishedAt) : new Date()
                });
                await newContent.save();
                
                newItemsCount++; // Increment the counter for new items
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
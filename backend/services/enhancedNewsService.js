// services/enhancedNewsService.js
const Parser = require('rss-parser');
const axios = require('axios');
const Content = require('../models/contentModel');
const cheerio = require('cheerio');

const parser = new Parser();

// Enhanced RSS feeds for comprehensive CSE coverage
const RSS_FEEDS = [
    // AI & Machine Learning
    { url: 'https://techcrunch.com/category/artificial-intelligence/feed/', category: 'AI & Machine Learning' },
    { url: 'https://ai.googleblog.com/feeds/posts/default', category: 'AI & Machine Learning' },
    { url: 'https://openai.com/blog/rss.xml', category: 'AI & Machine Learning' },
    
    // Software Development
    { url: 'https://stackoverflow.blog/feed/', category: 'Software Development' },
    { url: 'https://github.blog/engineering.atom', category: 'Software Development' },
    { url: 'https://engineering.fb.com/feed/', category: 'Software Development' },
    { url: 'https://netflixtechblog.com/feed', category: 'Software Development' },
    
    // Web Development
    { url: 'https://web.dev/blog/rss.xml', category: 'Web Development' },
    { url: 'https://developer.mozilla.org/en-US/blog/rss.xml', category: 'Web Development' },
    { url: 'https://blog.chromium.org/feeds/posts/default', category: 'Web Development' },
    
    // Data Science & Analytics
    { url: 'https://towardsdatascience.com/feed', category: 'Data Science & Analytics' },
    { url: 'https://blog.kaggle.com/feed/', category: 'Data Science & Analytics' },
    
    // Cybersecurity
    { url: 'https://krebsonsecurity.com/feed/', category: 'Cybersecurity' },
    { url: 'https://www.schneier.com/blog/atom.xml', category: 'Cybersecurity' },
    { url: 'https://threatpost.com/feed', category: 'Cybersecurity' },
    
    // Cloud Computing
    { url: 'https://aws.amazon.com/blogs/aws/feed/', category: 'Cloud Computing' },
    { url: 'https://azure.microsoft.com/en-us/blog/feed/', category: 'Cloud Computing' },
    { url: 'https://cloud.google.com/blog/rss', category: 'Cloud Computing' },
    
    // DevOps & Infrastructure
    { url: 'https://kubernetes.io/feed.xml', category: 'DevOps & Infrastructure' },
    { url: 'https://blog.docker.com/feed/', category: 'DevOps & Infrastructure' },
    
    // Programming Languages
    { url: 'https://blog.rust-lang.org/feed.xml', category: 'Programming Languages' },
    { url: 'https://nodejs.org/en/feed/blog.xml', category: 'Programming Languages' },
    { url: 'https://blog.golang.org/feed.atom', category: 'Programming Languages' },
    
    // Mobile Development
    { url: 'https://android-developers.googleblog.com/feeds/posts/default', category: 'Mobile Development' },
    { url: 'https://developer.apple.com/news/rss/news.rss', category: 'Mobile Development' },
    
    // Tech Industry News
    { url: 'https://techcrunch.com/feed/', category: 'Tech Industry News' },
    { url: 'https://www.theverge.com/rss/index.xml', category: 'Tech Industry News' },
    { url: 'https://arstechnica.com/feed/', category: 'Tech Industry News' },
    { url: 'https://www.wired.com/feed', category: 'Tech Industry News' },
    
    // Blockchain & Crypto
    { url: 'https://blog.ethereum.org/feed.xml', category: 'Blockchain & Crypto' },
    { url: 'https://blog.coinbase.com/feed', category: 'Blockchain & Crypto' },
    
    // Learning & Development
    { url: 'https://www.freecodecamp.org/news/rss/', category: 'Online Courses' },
    { url: 'https://dev.to/feed', category: 'Programming Languages' },
    { url: 'https://hackernoon.com/feed', category: 'Development Tools' }
];

// Enhanced keyword scoring for better categorization
const categorizeContent = (title, summary) => {
    const text = `${title} ${summary}`.toLowerCase();
    
    // AI & ML keywords
    if (text.match(/\b(ai|artificial intelligence|machine learning|deep learning|neural network|tensorflow|pytorch|chatgpt|llm|computer vision|nlp|gpt|bert|transformer)\b/)) {
        return 'AI & Machine Learning';
    }
    
    // Web Development
    if (text.match(/\b(react|vue|angular|javascript|typescript|html|css|frontend|backend|web development|node\.?js|express|next\.?js|nuxt)\b/)) {
        return 'Web Development';
    }
    
    // Mobile Development
    if (text.match(/\b(android|ios|flutter|react native|swift|kotlin|mobile app|xamarin)\b/)) {
        return 'Mobile Development';
    }
    
    // Data Science
    if (text.match(/\b(data science|big data|analytics|pandas|numpy|matplotlib|jupyter|kaggle|data visualization|statistics)\b/)) {
        return 'Data Science & Analytics';
    }
    
    // Cybersecurity
    if (text.match(/\b(cybersecurity|security|hacking|vulnerability|encryption|malware|phishing|breach|penetration testing|zero trust)\b/)) {
        return 'Cybersecurity';
    }
    
    // Cloud Computing
    if (text.match(/\b(aws|azure|gcp|cloud computing|serverless|lambda|ec2|s3|kubernetes|docker)\b/)) {
        return 'Cloud Computing';
    }
    
    // DevOps
    if (text.match(/\b(devops|ci\/cd|jenkins|github actions|terraform|ansible|docker|kubernetes|infrastructure)\b/)) {
        return 'DevOps & Infrastructure';
    }
    
    // Blockchain
    if (text.match(/\b(blockchain|cryptocurrency|bitcoin|ethereum|defi|nft|web3|smart contract|crypto)\b/)) {
        return 'Blockchain & Crypto';
    }
    
    // Programming Languages
    if (text.match(/\b(python|java|javascript|c\+\+|golang|rust|kotlin|swift|programming language|compiler|syntax)\b/)) {
        return 'Programming Languages';
    }
    
    // Career & Internships
    if (text.match(/\b(internship|job|career|interview|coding interview|leetcode|system design|tech career|remote work|salary)\b/)) {
        return 'Tech Internships';
    }
    
    // Startups & Business
    if (text.match(/\b(startup|funding|ipo|acquisition|unicorn|venture capital|investment|business)\b/)) {
        return 'Startup & Entrepreneurship';
    }
    
    // Emerging Technologies
    if (text.match(/\b(quantum computing|iot|edge computing|ar|vr|metaverse|robotics|autonomous|5g)\b/)) {
        return 'Quantum Computing';
    }
    
    // Default to general tech news
    return 'Tech Industry News';
};

// Enhanced image fetching
const getOgImage = async (articleUrl) => {
    if (!articleUrl) return null;
    try {
        const { data } = await axios.get(articleUrl, { timeout: 5000 });
        const $ = cheerio.load(data);
        const imageUrl = $('meta[property="og:image"]').attr('content') || 
                        $('meta[name="twitter:image"]').attr('content');
        return imageUrl || null;
    } catch (error) {
        return null;
    }
};

const getUnsplashImage = async (query) => {
    if (!query || !process.env.UNSPLASH_ACCESS_KEY) return null;
    try {
        const response = await axios.get('https://api.unsplash.com/search/photos', {
            params: {
                query: query,
                per_page: 1,
                orientation: 'landscape'
            },
            headers: {
                Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}`
            },
            timeout: 5000
        });
        return response.data.results[0]?.urls?.regular || null;
    } catch (error) {
        return null;
    }
};

// Enhanced importance scoring
const calculateImportanceScore = (title, summary, link, category) => {
    let score = 0;
    const text = `${title} ${summary}`.toLowerCase();
    
    // Base category scores
    const categoryScores = {
        'AI & Machine Learning': 25,
        'Software Development': 20,
        'Data Science & Analytics': 20,
        'Cybersecurity': 18,
        'Web Development': 18,
        'Cloud Computing': 18,
        'DevOps & Infrastructure': 16,
        'Mobile Development': 16,
        'Blockchain & Crypto': 15,
        'Programming Languages': 15,
        'Tech Internships': 22,
        'Quantum Computing': 20,
        'Tech Industry News': 12
    };
    
    score += categoryScores[category] || 10;
    
    // Keyword scoring (from existing system)
    const keywordScores = {
        'breakthrough': 15, 'innovation': 12, 'revolutionary': 15,
        'tutorial': 8, 'guide': 8, 'how-to': 8,
        'free': 10, 'open source': 12, 'github': 8,
        'google': 8, 'microsoft': 8, 'amazon': 8, 'meta': 8,
        'startup': 10, 'funding': 12, 'ipo': 15,
        'security breach': 20, 'vulnerability': 15, 'hack': 12
    };
    
    for (const [keyword, points] of Object.entries(keywordScores)) {
        if (text.includes(keyword)) {
            score += points;
        }
    }
    
    // Source credibility bonus
    if (link.includes('stackoverflow.blog') || link.includes('github.blog')) score += 15;
    if (link.includes('ai.googleblog.com') || link.includes('research.google')) score += 12;
    if (link.includes('techcrunch.com') || link.includes('theverge.com')) score += 10;
    
    return score;
};

// Main enhanced RSS fetching function
const fetchEnhancedRSSFeeds = async () => {
    console.log('🚀 Starting enhanced RSS fetch for CSE students...');
    let totalNewItems = 0;
    
    for (const feed of RSS_FEEDS) {
        try {
            console.log(`📡 Fetching from: ${feed.url}`);
            const parsedFeed = await parser.parseURL(feed.url);
            
            let feedNewItems = 0;
            for (const item of parsedFeed.items.slice(0, 10)) { // Limit to 10 items per feed
                const existingContent = await Content.findOne({ link: item.link });
                
                if (!existingContent) {
                    // Smart categorization
                    const detectedCategory = categorizeContent(item.title, item.contentSnippet || item.summary || '');
                    const finalCategory = detectedCategory || feed.category;
                    
                    // Enhanced image fetching
                    let imageUrl = item.enclosure?.url || item['media:content']?.$.url || item.image?.url;
                    
                    if (!imageUrl) {
                        imageUrl = await getOgImage(item.link);
                    }
                    
                    if (!imageUrl) {
                        imageUrl = await getUnsplashImage(item.title);
                    }
                    
                    // Calculate importance score
                    const score = calculateImportanceScore(
                        item.title, 
                        item.contentSnippet || item.summary || '', 
                        item.link, 
                        finalCategory
                    );
                    
                    const newContent = new Content({
                        title: item.title,
                        summary: item.contentSnippet || item.summary || 'No summary available.',
                        link: item.link,
                        category: finalCategory,
                        score: score,
                        imageUrl: imageUrl
                    });
                    
                    await newContent.save();
                    feedNewItems++;
                    totalNewItems++;
                }
            }
            
            if (feedNewItems > 0) {
                console.log(`✅ Added ${feedNewItems} new items from ${feed.category}`);
            }
            
            // Small delay to avoid overwhelming servers
            await new Promise(resolve => setTimeout(resolve, 500));
            
        } catch (error) {
            console.error(`❌ Error fetching ${feed.url}:`, error.message);
        }
    }
    
    console.log(`🎉 Enhanced RSS fetch complete! Added ${totalNewItems} total new items.`);
    return totalNewItems;
};

// Specialized tech news API fetch
const fetchSpecializedTechNews = async () => {
    console.log('📊 Fetching specialized tech news...');
    
    const techQueries = [
        'software engineering',
        'computer science research',
        'programming tutorials',
        'tech internships 2025',
        'machine learning breakthrough',
        'web development trends',
        'cybersecurity alerts',
        'cloud computing innovations',
        'mobile app development',
        'data science jobs'
    ];
    
    let totalNewItems = 0;
    
    for (const query of techQueries) {
        try {
            if (!process.env.NEWS_API_KEY) continue;
            
            const response = await axios.get('https://newsapi.org/v2/everything', {
                params: {
                    q: query,
                    language: 'en',
                    sortBy: 'publishedAt',
                    pageSize: 5,
                    apiKey: process.env.NEWS_API_KEY
                }
            });
            
            for (const article of response.data.articles) {
                const existingContent = await Content.findOne({ link: article.url });
                
                if (!existingContent && article.title && article.url) {
                    const category = categorizeContent(article.title, article.description || '');
                    const score = calculateImportanceScore(article.title, article.description || '', article.url, category);
                    
                    const newContent = new Content({
                        title: article.title,
                        summary: article.description || 'No summary available.',
                        link: article.url,
                        category: category,
                        score: score,
                        imageUrl: article.urlToImage
                    });
                    
                    await newContent.save();
                    totalNewItems++;
                }
            }
            
            // Rate limiting
            await new Promise(resolve => setTimeout(resolve, 1000));
            
        } catch (error) {
            console.error(`Error fetching news for "${query}":`, error.message);
        }
    }
    
    console.log(`📰 Specialized news fetch complete! Added ${totalNewItems} new items.`);
    return totalNewItems;
};

module.exports = {
    fetchEnhancedRSSFeeds,
    fetchSpecializedTechNews
};

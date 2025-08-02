// backend/services/newsService.js - Unified News Service with Content Processing
const Parser = require('rss-parser');
const axios = require('axios');
const Content = require('../models/contentModel');
const cheerio = require('cheerio');
const ContentProcessor = require('../utils/contentProcessor');

class NewsService {
    constructor() {
        this.parser = new Parser();
        this.apiKey = process.env.NEWS_API_KEY;
        this.unsplashKey = process.env.UNSPLASH_ACCESS_KEY;
        
        // Enhanced RSS feeds for comprehensive CSE coverage
        this.rssFeeds = [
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
            
            // Cloud Computing
            { url: 'https://aws.amazon.com/blogs/aws/feed/', category: 'Cloud Computing' },
            { url: 'https://azure.microsoft.com/en-us/blog/feed/', category: 'Cloud Computing' },
            { url: 'https://cloud.google.com/blog/rss', category: 'Cloud Computing' },
            
            // Tech Industry News
            { url: 'https://techcrunch.com/feed/', category: 'Tech Industry News' },
            { url: 'https://www.theverge.com/rss/index.xml', category: 'Tech Industry News' },
            { url: 'https://arstechnica.com/feed/', category: 'Tech Industry News' },
            
            // Programming Languages
            { url: 'https://blog.rust-lang.org/feed.xml', category: 'Programming Languages' },
            { url: 'https://nodejs.org/en/feed/blog.xml', category: 'Programming Languages' },
            { url: 'https://blog.golang.org/feed.atom', category: 'Programming Languages' },
            
            // Mobile Development
            { url: 'https://android-developers.googleblog.com/feeds/posts/default', category: 'Mobile Development' },
            { url: 'https://developer.apple.com/news/rss/news.rss', category: 'Mobile Development' },
        ];

        // Keyword scoring for content relevance
        this.keywordScores = {
            // High importance keywords
            'artificial intelligence': 25, 'machine learning': 25, 'deep learning': 20,
            'breakthrough': 20, 'innovation': 18, 'revolutionary': 18,
            'cybersecurity': 20, 'data science': 20, 'cloud computing': 18,
            
            // Programming languages
            'javascript': 20, 'python': 20, 'java': 20, 'react': 18, 'nodejs': 18,
            'typescript': 15, 'golang': 15, 'rust': 15, 'kotlin': 15,
            
            // Career related
            'internship': 22, 'job market': 18, 'tech career': 18, 'coding interview': 20,
            'system design': 18, 'leetcode': 15,
            
            // Technologies
            'blockchain': 18, 'quantum computing': 25, 'iot': 15, 'ar': 15, 'vr': 15,
            'aws': 20, 'azure': 20, 'kubernetes': 18, 'docker': 18,
            
            // Companies
            'google': 12, 'microsoft': 12, 'amazon': 12, 'meta': 12, 'apple': 12,
            'openai': 15, 'github': 12, 'stackoverflow': 15,
            
            // General
            'open source': 15, 'tutorial': 10, 'guide': 10, 'free': 12,
            'startup': 12, 'funding': 15, 'ipo': 15, 'acquisition': 15
        };

        // Source credibility scoring
        this.sourceScores = {
            'techcrunch.com': 18, 'theverge.com': 18, 'arstechnica.com': 16,
            'stackoverflow.blog': 20, 'github.blog': 18, 'ai.googleblog.com': 18,
            'engineering.fb.com': 18, 'netflixtechblog.com': 18,
            'aws.amazon.com': 16, 'azure.microsoft.com': 16, 'cloud.google.com': 16,
            'openai.com': 18, 'developer.mozilla.org': 16, 'web.dev': 16
        };
    }

    // Smart content categorization
    categorizeContent(title, summary) {
        const text = `${title} ${summary}`.toLowerCase();
        
        // Define category patterns
        const categoryPatterns = {
            'AI & Machine Learning': /\b(ai|artificial intelligence|machine learning|deep learning|neural network|tensorflow|pytorch|chatgpt|llm|computer vision|nlp|gpt|bert|transformer)\b/,
            'Web Development': /\b(react|vue|angular|javascript|typescript|html|css|frontend|backend|web development|node\.?js|express|next\.?js)\b/,
            'Mobile Development': /\b(android|ios|flutter|react native|swift|kotlin|mobile app|xamarin)\b/,
            'Data Science & Analytics': /\b(data science|big data|analytics|pandas|numpy|matplotlib|jupyter|kaggle|data visualization|statistics)\b/,
            'Cybersecurity': /\b(cybersecurity|security|hacking|vulnerability|encryption|malware|phishing|breach|penetration testing)\b/,
            'Cloud Computing': /\b(aws|azure|gcp|cloud computing|serverless|lambda|ec2|s3|kubernetes|docker)\b/,
            'DevOps & Infrastructure': /\b(devops|ci\/cd|jenkins|github actions|terraform|ansible|docker|kubernetes|infrastructure)\b/,
            'Blockchain & Crypto': /\b(blockchain|cryptocurrency|bitcoin|ethereum|defi|nft|web3|smart contract|crypto)\b/,
            'Programming Languages': /\b(python|java|javascript|c\+\+|golang|rust|kotlin|swift|programming language|compiler)\b/,
            'Tech Internships': /\b(internship|job|career|interview|coding interview|leetcode|system design|tech career|remote work)\b/,
            'Quantum Computing': /\b(quantum computing|iot|edge computing|ar|vr|metaverse|robotics|autonomous|5g)\b/,
            'Startup & Entrepreneurship': /\b(startup|funding|ipo|acquisition|unicorn|venture capital|investment|business)\b/
        };

        // Find matching category
        for (const [category, pattern] of Object.entries(categoryPatterns)) {
            if (pattern.test(text)) {
                return category;
            }
        }

        return 'Tech Industry News'; // Default category
    }

    // Calculate content importance score
    calculateImportanceScore(title, summary, link, category) {
        let score = 0;
        const text = `${title} ${summary}`.toLowerCase();
        
        // Base category scores
        const categoryScores = {
            'AI & Machine Learning': 25,
            'Tech Internships': 22,
            'Software Development': 20,
            'Data Science & Analytics': 20,
            'Quantum Computing': 20,
            'Cybersecurity': 18,
            'Web Development': 18,
            'Cloud Computing': 18,
            'DevOps & Infrastructure': 16,
            'Mobile Development': 16,
            'Blockchain & Crypto': 15,
            'Programming Languages': 15,
            'Tech Industry News': 12,
            'Startup & Entrepreneurship': 14
        };
        
        score += categoryScores[category] || 10;
        
        // Keyword scoring
        for (const [keyword, points] of Object.entries(this.keywordScores)) {
            if (text.includes(keyword)) {
                score += title.toLowerCase().includes(keyword) ? points * 1.5 : points;
            }
        }
        
        // Source credibility bonus
        for (const [source, points] of Object.entries(this.sourceScores)) {
            if (link.includes(source)) {
                score += points;
                break;
            }
        }
        
        return Math.round(score);
    }

    // Enhanced image fetching
    async getImageUrl(articleUrl, title) {
        // Try to get OpenGraph image
        try {
            const { data } = await axios.get(articleUrl, { timeout: 5000 });
            const $ = cheerio.load(data);
            const imageUrl = $('meta[property="og:image"]').attr('content') || 
                            $('meta[name="twitter:image"]').attr('content');
            if (imageUrl) return imageUrl;
        } catch (error) {
            // Ignore scraping errors
        }

        // Fallback to Unsplash
        if (this.unsplashKey) {
            try {
                const response = await axios.get('https://api.unsplash.com/search/photos', {
                    params: { query: title, per_page: 1, orientation: 'landscape' },
                    headers: { Authorization: `Client-ID ${this.unsplashKey}` },
                    timeout: 5000
                });
                return response.data.results[0]?.urls?.regular || null;
            } catch (error) {
                // Ignore Unsplash errors
            }
        }

        return null;
    }

    // Fetch from RSS feeds
    async fetchFromRSSFeeds() {
        console.log('🚀 Starting RSS feed fetch...');
        let totalNewItems = 0;
        
        for (const feed of this.rssFeeds) {
            try {
                console.log(`📡 Fetching: ${feed.category}`);
                const parsedFeed = await this.parser.parseURL(feed.url);
                
                let feedNewItems = 0;
                for (const item of parsedFeed.items.slice(0, 5)) { // Limit per feed
                    // Process RSS item with content cleaning
                    const processedItem = ContentProcessor.processRSSItem(item, feed.category);
                    
                    if (!processedItem) continue; // Skip invalid/low-quality items
                    
                    const existingContent = await Content.findOne({ link: processedItem.link });
                    
                    if (!existingContent) {
                        const detectedCategory = this.categorizeContent(
                            processedItem.title, 
                            processedItem.summary
                        );
                        const finalCategory = detectedCategory || feed.category;
                        
                        const score = this.calculateImportanceScore(
                            processedItem.title,
                            processedItem.summary,
                            processedItem.link,
                            finalCategory
                        );
                        
                        const imageUrl = processedItem.imageUrl || 
                                       await this.getImageUrl(processedItem.link, processedItem.title);
                        
                        const newContent = new Content({
                            title: processedItem.title,
                            summary: processedItem.summary,
                            link: processedItem.link,
                            category: finalCategory,
                            score: score + processedItem.qualityScore, // Boost quality content
                            imageUrl: imageUrl,
                            metadata: processedItem.metadata // Store reading time, key points etc.
                        });
                        
                        await newContent.save();
                        feedNewItems++;
                        totalNewItems++;
                    }
                }
                
                if (feedNewItems > 0) {
                    console.log(`✅ Added ${feedNewItems} items from ${feed.category}`);
                }
                
                // Rate limiting
                await new Promise(resolve => setTimeout(resolve, 200));
                
            } catch (error) {
                console.error(`❌ Error fetching ${feed.category}:`, error.message);
            }
        }
        
        console.log(`🎉 RSS fetch complete! Added ${totalNewItems} total items.`);
        return totalNewItems;
    }

    // Fetch from News API
    async fetchFromNewsAPI() {
        if (!this.apiKey) {
            console.log('⚠️ NewsAPI key not found, skipping NewsAPI fetch');
            return 0;
        }

        console.log('📰 Starting NewsAPI fetch...');
        
        const techQueries = [
            'software engineering',
            'tech internships 2025',
            'machine learning breakthrough',
            'cybersecurity news',
            'cloud computing trends',
            'web development 2025'
        ];
        
        let totalNewItems = 0;
        
        for (const query of techQueries) {
            try {
                const response = await axios.get('https://newsapi.org/v2/everything', {
                    params: {
                        q: query,
                        language: 'en',
                        sortBy: 'publishedAt',
                        pageSize: 3, // Limit per query
                        apiKey: this.apiKey
                    },
                    timeout: 10000
                });
                
                for (const article of response.data.articles) {
                    const existingContent = await Content.findOne({ link: article.url });
                    
                    if (!existingContent && article.title && article.url) {
                        const category = this.categorizeContent(article.title, article.description || '');
                        const score = this.calculateImportanceScore(
                            article.title, 
                            article.description || '', 
                            article.url, 
                            category
                        );
                        
                        const newContent = new Content({
                            title: article.title.substring(0, 200),
                            summary: (article.description || 'No summary available.').substring(0, 500),
                            link: article.url,
                            category: category,
                            score: score,
                            imageUrl: article.urlToImage
                        });
                        
                        await newContent.save();
                        totalNewItems++;
                    }
                }
                
                // Rate limiting for API
                await new Promise(resolve => setTimeout(resolve, 1000));
                
            } catch (error) {
                console.error(`Error fetching NewsAPI for "${query}":`, error.message);
            }
        }
        
        console.log(`📰 NewsAPI fetch complete! Added ${totalNewItems} items.`);
        return totalNewItems;
    }

    // Combined fetch method
    async fetchAllNews() {
        console.log('🔄 Starting comprehensive news fetch...');
        
        try {
            const [rssCount, newsApiCount] = await Promise.all([
                this.fetchFromRSSFeeds(),
                this.fetchFromNewsAPI()
            ]);
            
            const totalItems = rssCount + newsApiCount;
            console.log(`✨ News fetch complete! Total new items: ${totalItems}`);
            
            return {
                success: true,
                rssItems: rssCount,
                newsApiItems: newsApiCount,
                totalItems: totalItems
            };
            
        } catch (error) {
            console.error('❌ Error in comprehensive news fetch:', error);
            throw error;
        }
    }

    // Cleanup old content (keep last 1000 items)
    async cleanupOldContent() {
        try {
            const totalCount = await Content.countDocuments();
            if (totalCount > 1000) {
                const itemsToDelete = totalCount - 1000;
                const oldItems = await Content.find()
                    .sort({ createdAt: 1 })
                    .limit(itemsToDelete)
                    .select('_id');
                
                await Content.deleteMany({
                    _id: { $in: oldItems.map(item => item._id) }
                });
                
                console.log(`🧹 Cleaned up ${itemsToDelete} old news items`);
            }
        } catch (error) {
            console.error('Error cleaning up old content:', error);
        }
    }
}

module.exports = new NewsService();

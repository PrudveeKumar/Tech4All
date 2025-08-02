// backend/scripts/quickContentFix.js
// Quick script to immediately fix long summaries in database

const mongoose = require('mongoose');
const Content = require('../models/contentModel');
require('dotenv').config();

const quickFix = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ Connected to MongoDB');

        // Find articles with very long summaries
        const longSummaries = await Content.find({
            $or: [
                { 'summary': { $regex: /.{400,}/ } }, // Longer than 400 chars
                { 'summary': { $regex: /\s{3,}/ } }   // Multiple consecutive spaces
            ]
        });

        console.log(`🔍 Found ${longSummaries.length} articles with long summaries`);

        for (const article of longSummaries) {
            try {
                // Extract first 2-3 sentences or 200 characters, whichever is shorter
                let summary = article.summary
                    .replace(/\s+/g, ' ')  // Replace multiple spaces with single space
                    .trim();

                // Try to get first few sentences
                const sentences = summary.split(/[.!?]+/);
                let shortSummary = '';

                for (const sentence of sentences) {
                    const trimmed = sentence.trim();
                    if (trimmed.length < 10) continue; // Skip very short fragments
                    
                    const potential = shortSummary + (shortSummary ? '. ' : '') + trimmed;
                    if (potential.length <= 200) {
                        shortSummary = potential;
                    } else {
                        break;
                    }
                }

                // If no good summary, just truncate at word boundary
                if (!shortSummary || shortSummary.length < 50) {
                    shortSummary = summary.substring(0, 200);
                    const lastSpace = shortSummary.lastIndexOf(' ');
                    if (lastSpace > 150) {
                        shortSummary = shortSummary.substring(0, lastSpace);
                    }
                    shortSummary += '...';
                } else {
                    shortSummary += '.';
                }

                // Update the article
                await Content.findByIdAndUpdate(article._id, {
                    summary: shortSummary
                });

                console.log(`✅ Fixed: ${article.title.substring(0, 50)}...`);

            } catch (error) {
                console.error(`❌ Error fixing article ${article._id}:`, error.message);
            }
        }

        console.log('🎉 Quick fix completed!');
        await mongoose.connection.close();

    } catch (error) {
        console.error('❌ Error:', error);
    }
};

quickFix();

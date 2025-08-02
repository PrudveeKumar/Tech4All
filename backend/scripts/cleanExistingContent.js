// backend/scripts/cleanExistingContent.js
const mongoose = require('mongoose');
const Content = require('../models/contentModel');
const ContentProcessor = require('../utils/contentProcessor');
require('dotenv').config();

class DatabaseContentCleaner {
    
    async connectDB() {
        try {
            await mongoose.connect(process.env.MONGO_URI);
            console.log('✅ Connected to MongoDB');
        } catch (error) {
            console.error('❌ MongoDB connection failed:', error);
            process.exit(1);
        }
    }

    async cleanExistingContent() {
        console.log('🧹 Starting database content cleanup...');
        
        try {
            // Get all content with long summaries or poor formatting
            const problematicContent = await Content.find({
                $or: [
                    { 'summary': { $regex: /.{500,}/ } }, // Long summaries
                    { 'summary': { $regex: /\s{3,}/ } },   // Multiple spaces
                    { 'summary': { $regex: /<[^>]*>/ } },  // HTML tags
                    { 'metadata': { $exists: false } }     // Missing metadata
                ]
            });

            console.log(`📊 Found ${problematicContent.length} articles to clean`);

            let cleaned = 0;
            let removed = 0;

            for (const article of problematicContent) {
                try {
                    // Clean the content
                    const cleanTitle = ContentProcessor.cleanTitle(article.title);
                    const cleanSummary = ContentProcessor.extractSummary(article.summary, 300);
                    const metadata = ContentProcessor.extractMetadata(article.summary);
                    const qualityScore = ContentProcessor.assessContentQuality(
                        cleanTitle, 
                        cleanSummary, 
                        article.link
                    );

                    // Remove very low quality content
                    if (qualityScore < 30 || cleanSummary.length < 50) {
                        await Content.findByIdAndDelete(article._id);
                        removed++;
                        console.log(`🗑️ Removed low-quality article: ${article.title.substring(0, 50)}...`);
                        continue;
                    }

                    // Update with cleaned content
                    await Content.findByIdAndUpdate(article._id, {
                        title: cleanTitle,
                        summary: cleanSummary,
                        metadata: metadata,
                        score: Math.max(article.score, qualityScore) // Keep higher score
                    });

                    cleaned++;
                    
                    if (cleaned % 10 === 0) {
                        console.log(`📝 Cleaned ${cleaned} articles so far...`);
                    }

                } catch (error) {
                    console.error(`❌ Error processing article ${article._id}:`, error.message);
                }
            }

            console.log(`✅ Cleanup complete!`);
            console.log(`📊 Statistics:`);
            console.log(`   - Articles cleaned: ${cleaned}`);
            console.log(`   - Articles removed: ${removed}`);
            console.log(`   - Total processed: ${cleaned + removed}`);

        } catch (error) {
            console.error('❌ Error during cleanup:', error);
        }
    }

    async removeDuplicates() {
        console.log('🔍 Removing duplicate articles...');
        
        try {
            const duplicates = await Content.aggregate([
                {
                    $group: {
                        _id: { link: "$link" },
                        ids: { $push: "$_id" },
                        count: { $sum: 1 }
                    }
                },
                {
                    $match: { count: { $gt: 1 } }
                }
            ]);

            let duplicatesRemoved = 0;

            for (const duplicate of duplicates) {
                // Keep the first one, remove the rest
                const idsToRemove = duplicate.ids.slice(1);
                await Content.deleteMany({ _id: { $in: idsToRemove } });
                duplicatesRemoved += idsToRemove.length;
            }

            console.log(`🗑️ Removed ${duplicatesRemoved} duplicate articles`);

        } catch (error) {
            console.error('❌ Error removing duplicates:', error);
        }
    }

    async optimizeDatabase() {
        console.log('⚡ Optimizing database...');
        
        try {
            // Remove very old articles (keep only last 2 months)
            const twoMonthsAgo = new Date();
            twoMonthsAgo.setMonth(twoMonthsAgo.getMonth() - 2);

            const oldArticlesCount = await Content.countDocuments({
                createdAt: { $lt: twoMonthsAgo }
            });

            if (oldArticlesCount > 0) {
                await Content.deleteMany({
                    createdAt: { $lt: twoMonthsAgo }
                });
                console.log(`🗑️ Removed ${oldArticlesCount} old articles (>2 months)`);
            }

            // Keep only top 1000 articles by score
            const totalCount = await Content.countDocuments();
            if (totalCount > 1000) {
                const articlesToKeep = await Content.find()
                    .sort({ score: -1, createdAt: -1 })
                    .limit(1000)
                    .select('_id');

                const keepIds = articlesToKeep.map(article => article._id);
                
                const removedCount = await Content.deleteMany({
                    _id: { $nin: keepIds }
                });

                console.log(`🗑️ Removed ${removedCount.deletedCount} low-scored articles`);
            }

        } catch (error) {
            console.error('❌ Error optimizing database:', error);
        }
    }

    async run() {
        await this.connectDB();
        
        console.log('🚀 Starting comprehensive database cleanup...\n');
        
        // Step 1: Clean existing content
        await this.cleanExistingContent();
        console.log('');
        
        // Step 2: Remove duplicates
        await this.removeDuplicates();
        console.log('');
        
        // Step 3: Optimize database
        await this.optimizeDatabase();
        console.log('');
        
        console.log('🎉 Database cleanup completed successfully!');
        
        // Show final statistics
        const finalCount = await Content.countDocuments();
        const avgScore = await Content.aggregate([
            { $group: { _id: null, avgScore: { $avg: "$score" } } }
        ]);
        
        console.log('📊 Final Database Statistics:');
        console.log(`   - Total articles: ${finalCount}`);
        console.log(`   - Average score: ${Math.round(avgScore[0]?.avgScore || 0)}`);
        
        await mongoose.connection.close();
        console.log('👋 Database connection closed');
    }
}

// Run the cleanup if called directly
if (require.main === module) {
    const cleaner = new DatabaseContentCleaner();
    cleaner.run().catch(console.error);
}

module.exports = DatabaseContentCleaner;

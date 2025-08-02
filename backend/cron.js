// cron.js
const cron = require('node-cron');
const { fetchFromRSS, fetchFromNewsAPI } = require('./services/sourcingService');
const { fetchEnhancedRSSFeeds, fetchSpecializedTechNews } = require('./services/enhancedNewsService');
const { fetchAndCacheJobs } = require('./services/jobService');
const { runAllCompanyScrapers } = require('./services/companyScraperService');
const { fetchJobsFromJsearch } = require('./services/jsearchService');
const { deleteOldInternships, runComprehensiveCleanup, cleanupOrphanedBookmarks } = require('./services/cleanupService');
const { runPlatformScrapers } = require('./services/platformScraperService');

// Schedule tasks to be run on the server.
const setupCronJobs = () => {
    // Enhanced hourly news fetch for CSE students
    cron.schedule('0 * * * *', async () => {
        console.log('🔄 Running enhanced hourly cron job: Comprehensive tech news fetch...');
        try {
            // Fetch from enhanced RSS feeds (30+ sources)
            await fetchEnhancedRSSFeeds();
            
            // Fetch specialized tech news via API
            await fetchSpecializedTechNews();
            
            // Keep original sources for backup
            fetchFromRSS();
            fetchFromNewsAPI();
            
            console.log('✅ Enhanced hourly news fetch completed successfully!');
        } catch (error) {
            console.error('❌ Error in enhanced news fetch:', error);
        }
    });

    // Every 4 hours - job sourcing
    cron.schedule('0 */4 * * *', () => {
        console.log('💼 Running scheduled job fetch...');
        fetchAndCacheJobs();
    });

    // Daily at 3 AM - comprehensive data collection
    cron.schedule('0 3 * * *', async () => {
        console.log('🌅 --- Running Daily Comprehensive Data Sourcing ---');
        try {
            // 1. Enhanced news collection
            console.log('📰 Phase 1: Enhanced News Collection');
            await fetchEnhancedRSSFeeds();
            await fetchSpecializedTechNews();
            
            // 2. Company internship scrapers
            console.log('🏢 Phase 2: Company Internship Scrapers');
            await runAllCompanyScrapers();
            
            // 3. JSearch API for broad job coverage
            console.log('🔍 Phase 3: JSearch API Integration');
            await fetchJobsFromJsearch();
            
            // 4. Platform-specific scrapers
            console.log('🌐 Phase 4: Platform-Specific Scrapers');
            await runPlatformScrapers();
            
            console.log('🎉 --- Daily Comprehensive Data Sourcing Complete ---');
        } catch (error) {
            console.error('❌ Error in daily data sourcing:', error);
        }
    });

    // Daily at 2 AM - comprehensive cleanup of old data (preserving bookmarked content)
    cron.schedule('0 2 * * *', async () => {
        console.log('🧹 --- Running Daily Comprehensive Cleanup ---');
        try {
            await runComprehensiveCleanup();
            await cleanupOrphanedBookmarks();
        } catch (error) {
            console.error('❌ Error in daily cleanup:', error);
        }
    });

    // Weekly on Sunday at 1 AM - comprehensive cleanup and maintenance
    cron.schedule('0 1 * * 0', async () => {
        console.log('🔧 --- Running Weekly Maintenance ---');
        try {
            // Clean up old content (older than 30 days) but preserve bookmarked items
            const Content = require('./models/contentModel');
            const Bookmark = require('./models/bookmarkModel');
            const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
            
            // Get all bookmarked content IDs to preserve them
            const bookmarkedContent = await Bookmark.find({ 
                itemType: 'news' 
            }).distinct('itemId');
            
            const deletedContent = await Content.deleteMany({
                createdAt: { $lt: thirtyDaysAgo },
                score: { $lt: 10 }, // Only delete low-score content
                _id: { $nin: bookmarkedContent } // Preserve bookmarked content
            });
            
            console.log(`🗑️ Weekly cleanup: Deleted ${deletedContent.deletedCount} old, low-score content items (preserved ${bookmarkedContent.length} bookmarked items)`);
            
            // Run comprehensive cleanup for any missed items
            await runComprehensiveCleanup();
            await cleanupOrphanedBookmarks();
            
            // Update content scores based on engagement (if you add analytics later)
            console.log('📊 Content score recalculation completed');
            
        } catch (error) {
            console.error('❌ Error in weekly maintenance:', error);
        }
    });

    console.log('⚡ Enhanced cron jobs set up successfully for comprehensive CSE content!');
    
    // Initial fetch when server starts (optional - remove if not needed)
    // setTimeout(async () => {
    //     console.log('🚀 Running initial enhanced news fetch...');
    //     await fetchEnhancedRSSFeeds();
    // }, 5000);
};

module.exports = setupCronJobs;
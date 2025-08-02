// cron.js - Optimized News Automation
const cron = require('node-cron');
const newsService = require('./services/newsService');
const { fetchAndCacheJobs } = require('./services/jobService');
const { runAllCompanyScrapers } = require('./services/companyScraperService');
const { fetchJobsFromJsearch } = require('./services/jsearchService');
const { deleteOldInternships } = require('./services/cleanupService');
const { runPlatformScrapers } = require('./services/platformScraperService');

const setupCronJobs = () => {
    console.log('🕐 Setting up optimized cron jobs...');

    // Enhanced news fetch every 4 hours (more efficient)
    cron.schedule('0 */4 * * *', async () => {
        console.log('⏰ Running scheduled news fetch (every 4 hours)...');
        try {
            const result = await newsService.fetchAllNews();
            console.log('✅ Scheduled news fetch completed:', result);
        } catch (error) {
            console.error('❌ Scheduled news fetch failed:', error);
        }
    });

    // Job scraping every 6 hours
    cron.schedule('0 */6 * * *', async () => {
        console.log('💼 Running job scraping (every 6 hours)...');
        try {
            await fetchAndCacheJobs();
            await fetchJobsFromJsearch();
            console.log('✅ Job scraping completed');
        } catch (error) {
            console.error('❌ Job scraping failed:', error);
        }
    });

    // Company portals scraping daily at 1 AM
    cron.schedule('0 1 * * *', async () => {
        console.log('🏢 Running company portals scraping (daily at 1 AM)...');
        try {
            await runAllCompanyScrapers();
            console.log('✅ Company scraping completed');
        } catch (error) {
            console.error('❌ Company scraping failed:', error);
        }
    });

    // Platform scraping daily at 3 AM
    cron.schedule('0 3 * * *', async () => {
        console.log('🌐 Running platform scraping (daily at 3 AM)...');
        try {
            await runPlatformScrapers();
            console.log('✅ Platform scraping completed');
        } catch (error) {
            console.error('❌ Platform scraping failed:', error);
        }
    });

    // Cleanup old data daily at 2 AM
    cron.schedule('0 2 * * *', async () => {
        console.log('🧹 Running daily cleanup (2 AM)...');
        try {
            await newsService.cleanupOldContent();
            await deleteOldInternships();
            console.log('✅ Daily cleanup completed');
        } catch (error) {
            console.error('❌ Daily cleanup failed:', error);
        }
    });

    // Weekly comprehensive update on Sundays at midnight
    cron.schedule('0 0 * * 0', async () => {
        console.log('📊 Running weekly comprehensive update (Sunday midnight)...');
        try {
            const result = await newsService.fetchAllNews();
            await fetchAndCacheJobs();
            await runAllCompanyScrapers();
            console.log('✅ Weekly update completed:', result);
        } catch (error) {
            console.error('❌ Weekly update failed:', error);
        }
    });

    console.log('✅ Optimized cron jobs configured successfully');
    console.log('📰 News fetch: Every 4 hours');
    console.log('💼 Job scraping: Every 6 hours');
    console.log('🏢 Company scraping: Daily at 1 AM');
    console.log('🌐 Platform scraping: Daily at 3 AM');
    console.log('🧹 Cleanup: Daily at 2 AM');
    console.log('📊 Weekly update: Sunday midnight');
};

module.exports = setupCronJobs;

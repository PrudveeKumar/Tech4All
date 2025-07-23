// cron.js
const cron = require('node-cron');
const { fetchFromRSS, fetchFromNewsAPI } = require('./services/sourcingService');

// Schedule tasks to be run on the server.
const setupCronJobs = () => {
    // Runs every hour at the 0th minute (e.g., 1:00, 2:00, etc.)
    cron.schedule('0 * * * *', () => {
        console.log('Running hourly cron job: Fetching from RSS and NewsAPI...');
        fetchFromRSS();
        fetchFromNewsAPI();
    });

    console.log('Cron jobs set up successfully.');
};

module.exports = setupCronJobs;
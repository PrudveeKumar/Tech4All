// In services/sourcingService.js
const Job = require('../models/jobModel');
const axios = require('axios');

const fetchAndCacheJobs = async () => {
    console.log('Starting job fetch from JSearch API...');
    
    // 1. Define all the queries you want to search for
    const searchQueries = [
        'Software Engineer, India',
        'Frontend Developer, Remote',
        'Data Scientist, India',
        'Backend Developer, Bangalore',
        'DevOps Engineer, Hyderabad',
        'Product Manager, India'
    ];

    for (const query of searchQueries) {
        console.log(`Fetching jobs for query: "${query}"`);
        try {
            const options = {
                method: 'GET',
                url: 'https://jsearch.p.rapidapi.com/search',
                params: {
                    query: query,
                    num_pages: '1',
                    //date_posted: 'today'
                },
                headers: {
                'X-RapidAPI-Key': process.env.JSEARCH_API_KEY,
                    'X-RapidAPI-Host': 'jsearch.p.rapidapi.com'
                }
            };

            const response = await axios.request(options);
            const jobs = response.data.data;

            if (jobs && jobs.length > 0) {
                for (const job of jobs) {
                    if (!job.job_id) continue; // Skip jobs without an ID
                    await Job.findOneAndUpdate(
                        { job_id: job.job_id },
                        { /* ... your mapping logic ... */ },
                        { upsert: true }
                    );
                }
                console.log(`Cached ${jobs.length} jobs for "${query}".`);
            }

            // 2. Add a short delay between each API call to respect rate limits
            await new Promise(resolve => setTimeout(resolve, 2000)); // 2-second delay

        } catch (error) {
            console.error(`Error fetching jobs for query "${query}":`, error.message);
        }
    }
};

module.exports = { fetchAndCacheJobs };

/* // In services/sourcingService.js
    for fetching multiple pages of jobs from nserach api , use to populate the database with all the jobs,
    then go with daily posted jobs to stay updated

    
const fetchAndCacheJobs = async () => {
    console.log('Starting job fetch from JSearch API...');
    
    const searchQueries = [
        'Software Engineer, India',
        'Frontend Developer, Remote',
        'Data Scientist, India',
    ];

    for (const query of searchQueries) {
        console.log(`--- Fetching all pages for query: "${query}" ---`);
        
        // Loop through pages, starting from page 1
        for (let pageNum = 1; pageNum <= 10; pageNum++) { // Limit to 10 pages to be safe
            try {
                const options = {
                    method: 'GET',
                    url: 'https://jsearch.p.rapidapi.com/search',
                    params: {
                        query: query,
                        page: pageNum.toString(), // Use the 'page' parameter
                        date_posted: 'month' // Widen the date range to get more pages
                    },
                    headers: {
                        'X-RapidAPI-Key': process.env.RAPIDAPI_KEY,
                        'X-RapidAPI-Host': 'jsearch.p.rapidapi.com'
                    }
                };

                const response = await axios.request(options);
                const jobs = response.data.data;

                // If the page has no jobs, stop fetching for this query
                if (!jobs || jobs.length === 0) {
                    console.log(`No more jobs found for "${query}" at page ${pageNum}. Moving to next query.`);
                    break; 
                }
                
                // ... your existing logic to save jobs to the database ...
                // (findOneAndUpdate with upsert:true)

                console.log(`Cached ${jobs.length} jobs for "${query}", page ${pageNum}.`);

                // Add a short delay between each page fetch
                await new Promise(resolve => setTimeout(resolve, 2000));

            } catch (error) {
                console.error(`Error on page ${pageNum} for query "${query}":`, error.message);
                break; // Stop on error and move to the next query
            }
        }
    }
};
*/
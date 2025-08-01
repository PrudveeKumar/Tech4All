// services/jsearchService.js
const axios = require('axios');
const Internship = require('../models/internshipsModel'); // Your Mongoose model

// The list of queries to search for
const cseSearchQueries = [
    'Software Engineer Intern, India', 'SDE Intern, India', 'Backend Developer Intern, India',
    'Frontend Developer Intern, India', 'Full Stack Developer Intern, India', 'Web Developer Intern, India',
    'Mobile App Development Intern, India', 'Data Scientist Intern, India', 'Data Analyst Intern, India',
    'Machine Learning Intern, India', 'AI Intern, India', 'DevOps Intern, India',
    'Cloud Computing Intern, India', 'Cyber Security Intern, India', 'Game Developer Intern, India',
    'Computer Science Internship, India', 'IT Internship, India', 'Tech Internship, Remote India'
];

const fetchJobsFromJsearch = async () => {
    console.log('Starting comprehensive internship fetch from JSearch API...');

    for (const query of cseSearchQueries) {
        try {
            console.log(`Fetching internships for query: "${query}"`);
            const options = {
                method: 'GET',
                url: 'https://jsearch.p.rapidapi.com/search',
                params: {
                    query: query,
                    page: '1',
                    num_pages: '1' // Fetching the first page is enough for recent listings
                },
                headers: {
                    'X-RapidAPI-Key': process.env.RAPIDAPI_KEY,
                    'X-RapidAPI-Host': 'jsearch.p.rapidapi.com'
                }
            };

            const response = await axios.request(options);
            const jobs = response.data.data;

            if (!jobs || jobs.length === 0) continue;

            let newCount = 0;
            for (const job of jobs) {
                // Skip if essential data is missing
                if (!job.job_id || !job.job_apply_link) continue;
                
                const result = await Internship.updateOne(
                    { jobId: `jsearch_${job.job_id}` },
                    {
                        $setOnInsert: {
                            jobId: `jsearch_${job.job_id}`,
                            title: job.job_title,
                            companyName: job.employer_name,
                            companyLogoUrl: job.employer_logo,
                            location: job.job_city || job.job_country || 'Not specified',
                            locationType: job.job_is_remote ? 'Remote' : 'Offline',
                            description: job.job_description,
                            applyLink: job.job_apply_link,
                            postedAt: job.job_posted_at_datetime_utc,
                            source: 'JSearch'
                        }
                    },
                    { upsert: true }
                );
                
                if (result.upsertedCount > 0) {
                    newCount++;
                }
            }
            if (newCount > 0) {
                console.log(`JSearch: Saved ${newCount} new internships for "${query}".`);
            }

            // Delay between queries to respect rate limits
            await new Promise(resolve => setTimeout(resolve, 2000));

        } catch (error) {
            console.error(`Error fetching from JSearch for query "${query}": ${error.message}`);
        }
    }
    console.log('JSearch fetching complete.');
};

module.exports = { fetchJobsFromJsearch };
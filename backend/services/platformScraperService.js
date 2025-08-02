// services/platformScraperService.js
const puppeteer = require('puppeteer');
const Internship = require('../models/internshipsModel'); // Your Mongoose model

// --- Helper Function to Save to DB ---
// This prevents duplicate code in each scraper
const saveInternships = async (internships) => {
    let newCount = 0;
    for (const intern of internships) {
        if (!intern.jobId) continue;
        const result = await Internship.updateOne({ jobId: intern.jobId }, { $setOnInsert: intern }, { upsert: true });
        if (result.upsertedCount > 0) {
            newCount++;
        }
    }
    return newCount;
};

// --- Scraper for Internshala ---
const scrapeInternshala = async (browser) => {
    const page = await browser.newPage();
    try {
        console.log('Scraping Internshala...');
        await page.goto('https://internshala.com/internships/computer-science-internship/', { waitUntil: 'networkidle2' });
        await page.waitForSelector('.internship_meta');

        const internships = await page.$$eval('.internship_meta', cards => {
            return cards.map(card => {
                const title = card.querySelector('.heading_4_5 a')?.innerText;
                const companyName = card.querySelector('.heading_6 a')?.innerText.trim();
                const applyLink = 'https://internshala.com' + card.querySelector('.heading_4_5 a')?.getAttribute('href');
                const location = card.querySelector('#location_names span a')?.innerText;
                const applyDeadline = card.querySelector('.apply_by .item_body')?.innerText;

                return {
                    title,
                    companyName,
                    applyLink,
                    location,
                    locationType: location?.toLowerCase() === 'remote' ? 'Remote' : 'Offline',
                    applyDeadline,
                    jobId: `internshala_${card.id}`,
                    source: 'Internshala'
                };
            });
        });
        const count = await saveInternships(internships);
        console.log(`Internshala: Found and saved ${count} new internships.`);
    } catch (e) { console.error('Error scraping Internshala:', e.message); } finally { await page.close(); }
};

// --- Scraper for Unstop ---
const scrapeUnstop = async (browser) => {
    const page = await browser.newPage();
    try {
        console.log('Scraping Unstop...');
        await page.goto('https://unstop.com/internships', { waitUntil: 'networkidle2' });
        await page.waitForSelector('a.listing_container');
        
        const internships = await page.$$eval('a.listing_container', listings => {
            return listings.map(listing => {
                const title = listing.querySelector('h2')?.innerText;
                const companyName = listing.querySelector('h3')?.innerText;
                const applyLink = listing.href;
                const location = listing.querySelector('span')?.innerText;

                return {
                    title,
                    companyName,
                    applyLink,
                    location,
                    locationType: location?.toLowerCase().includes('remote') ? 'Remote' : 'Offline',
                    jobId: `unstop_${listing.href.split('/').pop()}`,
                    source: 'Unstop'
                };
            });
        });
        const count = await saveInternships(internships);
        console.log(`Unstop: Found and saved ${count} new internships.`);
    } catch (e) { console.error('Error scraping Unstop:', e.message); } finally { await page.close(); }
};

// --- Scraper for Wellfound (handles infinite scroll) ---
const scrapeWellfound = async (browser) => {
    const page = await browser.newPage();
    try {
        console.log('Scraping Wellfound...');
        await page.goto('https://wellfound.com/jobs?job_type=internship', { waitUntil: 'networkidle2' });

        // --- Infinite Scroll Logic ---
        let previousHeight;
        for (let i = 0; i < 5; i++) { // Scroll 5 times to load a good number of jobs
            previousHeight = await page.evaluate('document.body.scrollHeight');
            await page.evaluate('window.scrollTo(0, document.body.scrollHeight)');
            await page.waitForFunction(`document.body.scrollHeight > ${previousHeight}`);
            await new Promise(resolve => setTimeout(resolve, 1000)); // Wait for content to load
        }
        
        const internships = await page.$$eval('div[data-test="JobListing"]', listings => {
            return listings.map(listing => {
                const title = listing.querySelector('a[data-test="JobListing_Title"]')?.innerText;
                const companyName = listing.querySelector('a[data-test="StartupResult_Name"]')?.innerText;
                const applyLink = listing.querySelector('a[data-test="JobListing_Title"]')?.href;
                const location = listing.querySelector('div[data-test="JobListing_Location"]')?.innerText;

                return {
                    title,
                    companyName,
                    applyLink,
                    location,
                    locationType: location?.toLowerCase().includes('remote') ? 'Remote' : 'Offline',
                    jobId: `wellfound_${applyLink?.split('?job_id=')[1]}`,
                    source: 'Wellfound'
                };
            });
        });
        const count = await saveInternships(internships);
        console.log(`Wellfound: Found and saved ${count} new internships.`);
    } catch (e) { console.error('Error scraping Wellfound:', e.message); } finally { await page.close(); }
};


// --- Main function to run all scrapers ---
const runPlatformScrapers = async () => {
    const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
    
    await scrapeInternshala(browser);
    await scrapeUnstop(browser);
    await scrapeWellfound(browser);
    
    await browser.close();
    console.log('All platform scrapers have finished.');
};

module.exports = { runPlatformScrapers };
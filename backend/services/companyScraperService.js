// services/companyScraperService.js
const puppeteer = require('puppeteer');
const Internship = require('../models/internshipsModel'); // Your Mongoose model

// --- Helper Function to Save to DB ---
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

// --- Scraper for Google Careers ---
const scrapeGoogle = async (browser) => {
    const page = await browser.newPage();
    try {
        console.log('Scraping Google...');
        await page.goto('https://www.google.com/about/careers/applications/jobs/results/?degree=BACHELORS&degree=MASTERS&employment_type=INTERN', { waitUntil: 'networkidle2' });
        const internships = await page.$$eval('.sp-card', cards => cards.map(c => ({
            title: c.querySelector('.sp-card-title')?.innerText,
            applyLink: c.href,
            location: Array.from(c.querySelectorAll('.sp-card-location-item')).map(el => el.innerText).join(', '),
            companyName: 'Google',
            companyLogoUrl: 'https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_272x92dp.png',
            jobId: `google_${c.href.split('/jobs/')[1]?.split('/')[0]}`,
            source: 'Google Careers'
        })));
        const count = await saveInternships(internships);
        console.log(`Google: Found and saved ${count} new internships.`);
    } catch (e) { console.error('Error scraping Google:', e.message); } finally { await page.close(); }
};

// --- Scraper for Microsoft Careers ---
const scrapeMicrosoft = async (browser) => {
    const page = await browser.newPage();
    try {
        console.log('Scraping Microsoft...');
        await page.goto('https://jobs.careers.microsoft.com/global/en/search?role=Internship', { waitUntil: 'networkidle2' });
        await page.waitForSelector('.ms-List-cell');
        const internships = await page.$$eval('.ms-List-cell', cells => cells.map(c => ({
            title: c.querySelector('a h2')?.innerText,
            applyLink: c.querySelector('a')?.href,
            location: c.querySelector('.ms-BasicList-item-meta span')?.innerText,
            companyName: 'Microsoft',
            companyLogoUrl: 'https://img-prod-cms-rt-microsoft-com.akamaized.net/cms/api/am/imageFileData/RE1Mu3b?ver=5c31',
            jobId: `microsoft_${c.querySelector('a')?.href.split('/').pop()}`,
            source: 'Microsoft Careers'
        })));
        const count = await saveInternships(internships);
        console.log(`Microsoft: Found and saved ${count} new internships.`);
    } catch (e) { console.error('Error scraping Microsoft:', e.message); } finally { await page.close(); }
};

// --- Scraper for Amazon Jobs ---
const scrapeAmazon = async (browser) => {
    const page = await browser.newPage();
    try {
        console.log('Scraping Amazon...');
        await page.goto('https://www.amazon.jobs/en/search?base_query=&category=software-development&job_type=Internship', { waitUntil: 'networkidle2' });
        const internships = await page.$$eval('.job-tile', tiles => tiles.map(t => ({
            title: t.querySelector('.job-title')?.innerText,
            applyLink: t.querySelector('a')?.href,
            location: t.querySelector('.location-and-id')?.innerText.split('|')[0].trim(),
            companyName: 'Amazon',
            companyLogoUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
            jobId: `amazon_${t.getAttribute('data-job-id')}`,
            source: 'Amazon Jobs'
        })));
        const count = await saveInternships(internships);
        console.log(`Amazon: Found and saved ${count} new internships.`);
    } catch (e) { console.error('Error scraping Amazon:', e.message); } finally { await page.close(); }
};

// --- Scraper for Flipkart ---
const scrapeFlipkart = async (browser) => {
    const page = await browser.newPage();
    try {
        console.log('Scraping Flipkart...');
        await page.goto('https://www.flipkartcareers.com/#!/service/student', { waitUntil: 'networkidle2' });
        const internships = await page.$$eval('.position-row', rows => rows.map(r => ({
            title: r.querySelector('.title')?.innerText,
            applyLink: r.querySelector('.btn-apply')?.href,
            location: r.querySelector('.location')?.innerText,
            companyName: 'Flipkart',
            companyLogoUrl: 'https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/fk-logo-f6f38d.svg',
            jobId: `flipkart_${r.querySelector('.title')?.innerText.replace(/\s+/g, '-')}`,
            source: 'Flipkart Careers'
        })));
        const count = await saveInternships(internships);
        console.log(`Flipkart: Found and saved ${count} new internships.`);
    } catch (e) { console.error('Error scraping Flipkart:', e.message); } finally { await page.close(); }
};

// --- Scraper for TCS, Infosys, IBM, Adobe, etc. ---
// Note: These companies use complex job portals (like Workday, Oracle Taleo).
// A more generic approach is needed. This will search their portals for "intern" roles.
const scrapeGenericPortal = async (browser, companyName, url, logoUrl, source) => {
    const page = await browser.newPage();
    try {
        console.log(`Scraping ${companyName}...`);
        await page.goto(url, { waitUntil: 'networkidle2' });
        // This is a simplified pattern; actual selectors will vary wildly.
        // The real challenge is that these portals are often JavaScript-heavy SPAs.
        // A full implementation requires deep inspection and handling for each portal.
        // This example assumes a simple list structure for demonstration.
        const internships = await page.$$eval('a[href*="job"]', links => links.map(a => {
            if (a.innerText.toLowerCase().includes('intern')) {
                return {
                    title: a.innerText,
                    applyLink: a.href,
                    location: 'Multiple Locations', // Often not easily available on list view
                    companyName: companyName,
                    companyLogoUrl: logoUrl,
                    jobId: `${source}_${a.href.split('/').pop()}`,
                    source: source
                };
            }
            return null;
        })).then(results => results.filter(r => r)); // Filter out nulls
        const count = await saveInternships(internships);
        console.log(`${companyName}: Found and saved ${count} new internships.`);
    } catch (e) { console.error(`Error scraping ${companyName}:`, e.message); } finally { await page.close(); }
};


// --- Main function to run all scrapers ---
const runAllCompanyScrapers = async () => {
    const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
    
    // Run scrapers for simpler sites
    await scrapeGoogle(browser);
    await scrapeMicrosoft(browser);
    await scrapeAmazon(browser);
    await scrapeFlipkart(browser);

    // Run scrapers for complex job portals
    // Note: These URLs lead to the general search pages. The effectiveness of this generic
    // scraper on these complex sites is limited without custom logic for each one.
    await scrapeGenericPortal(browser, 'TCS', 'https://www.tcs.com/careers/india/tcs-bpsc-hiring-yo-p-2024', 'https://www.tcs.com/content/dam/global-tcs/en/images/header/tcs-logo-1.svg', 'TCS Careers');
    await scrapeGenericPortal(browser, 'Infosys', 'https://career.infosys.com/joblist', 'https://www.infosys.com/content/dam/infosys-web/en/global-resource/media-resources/infosys-logo-jpeg.jpg', 'Infosys Careers');
    await scrapeGenericPortal(browser, 'JPMorgan Chase', 'https://jpmc.fa.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001/requisitions?keyword=intern', 'https://www.jpmorganchase.com/content/dam/jpmc/jpmorgan-chase-and-co/logos/jpmc-logo-rgb.svg', 'JPMorgan Careers');
    await scrapeGenericPortal(browser, 'Goldman Sachs', 'https://www.goldmansachs.com/careers/students/programs/index.html', 'https://www.goldmansachs.com/gs-logo.svg', 'Goldman Sachs Careers');
    await scrapeGenericPortal(browser, 'IBM', 'https://www.ibm.com/careers/search?query=intern', 'https://www.ibm.com/brand/experience-guides/developer/8f4e3cc2b5d52354a6d43e8c62397c5f/logo_ibm_regular.svg', 'IBM Careers');
    await scrapeGenericPortal(browser, 'Adobe', 'https://careers.adobe.com/us/en/search-results?keywords=intern', 'https://www.adobe.com/content/dam/cc/icons/Adobe_Corporate_Horizontal_Red_HEX.svg', 'Adobe Careers');
    
    await browser.close();
    console.log('All company scrapers have finished.');
};

module.exports = { runAllCompanyScrapers };
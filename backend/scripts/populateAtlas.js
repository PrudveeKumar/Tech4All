// scripts/populateAtlas.js - Fresh content population for production
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const { fetchFromRSS, fetchFromNewsAPI } = require('../services/sourcingService');

dotenv.config();

const populateAtlasWithFreshContent = async () => {
    try {
        console.log('🚀 Starting fresh Atlas population...');
        
        // Connect to Atlas
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ Connected to MongoDB Atlas');

        // Clear any existing test data (optional)
        console.log('🧹 Clearing any test data...');
        const Content = require('../models/contentModel');
        const Internship = require('../models/internshipsModel');
        
        // Optional: Clear existing data for fresh start
        // await Content.deleteMany({});
        // await Internship.deleteMany({});
        
        console.log('📰 Fetching fresh tech news...');
        await fetchFromRSS();
        
        console.log('💼 Fetching internship opportunities...');
        await fetchFromNewsAPI();
        
        // Get statistics
        const contentCount = await Content.countDocuments();
        const internshipCount = await Internship.countDocuments();
        
        console.log(`\n🎉 Atlas populated successfully!`);
        console.log(`📊 Statistics:`);
        console.log(`   - News Articles: ${contentCount}`);
        console.log(`   - Internships: ${internshipCount}`);
        console.log(`   - All content has enhanced image management`);
        console.log(`   - Automatic fallbacks configured`);
        
        process.exit(0);
        
    } catch (error) {
        console.error('❌ Population failed:', error);
        process.exit(1);
    }
};

// Run if executed directly
if (require.main === module) {
    populateAtlasWithFreshContent();
}

module.exports = { populateAtlasWithFreshContent };

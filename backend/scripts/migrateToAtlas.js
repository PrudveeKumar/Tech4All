// scripts/migrateToAtlas.js - Migration script for MongoDB Atlas
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Content = require('../models/contentModel');
const Internship = require('../models/internshipsModel');
const imageService = require('../services/imageService');

dotenv.config();

const migrateToAtlas = async () => {
    try {
        console.log('🚀 Starting migration to MongoDB Atlas...');
        
        // Connect to database
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ Connected to MongoDB Atlas');

        // Migrate Content documents
        await migrateContentImages();
        
        // Migrate Internship documents
        await migrateInternshipLogos();
        
        console.log('🎉 Migration completed successfully!');
        process.exit(0);
        
    } catch (error) {
        console.error('❌ Migration failed:', error);
        process.exit(1);
    }
};

const migrateContentImages = async () => {
    console.log('\n📰 Migrating content images...');
    
    const contents = await Content.find({
        $or: [
            { 'images.primary.url': { $exists: false } },
            { 'images.primary.url': null }
        ]
    });
    
    console.log(`Found ${contents.length} content items to migrate`);
    let migrated = 0;
    
    for (let content of contents) {
        try {
            // Enhanced image processing for existing content
            const imageData = await imageService.getContentImage({
                title: content.title,
                category: content.category,
                imageUrl: content.imageUrl // Use existing imageUrl if available
            });
            
            // Update with new image structure
            content.images = imageData;
            
            // Enhance metadata if missing
            if (!content.metadata) {
                content.metadata = {};
            }
            
            if (!content.metadata.wordCount) {
                content.metadata.wordCount = (content.summary || '').split(' ').length;
            }
            
            if (!content.metadata.readingTime) {
                content.metadata.readingTime = Math.max(1, Math.ceil(content.metadata.wordCount / 200));
            }
            
            if (content.metadata.hasLongContent === undefined) {
                content.metadata.hasLongContent = (content.summary || '').length > 500;
            }
            
            // Add source information if missing
            if (!content.source && content.link) {
                try {
                    const url = new URL(content.link);
                    content.source = {
                        domain: url.hostname,
                        credibilityScore: 5
                    };
                } catch (err) {
                    console.log(`Invalid URL for content: ${content.title}`);
                }
            }
            
            await content.save();
            migrated++;
            
            if (migrated % 10 === 0) {
                console.log(`  Migrated ${migrated}/${contents.length} content items...`);
            }
            
        } catch (error) {
            console.error(`Failed to migrate content "${content.title}":`, error.message);
        }
    }
    
    console.log(`✅ Successfully migrated ${migrated} content items`);
};

const migrateInternshipLogos = async () => {
    console.log('\n💼 Migrating internship company logos...');
    
    const internships = await Internship.find({
        $or: [
            { 'company.logo.primary.url': { $exists: false } },
            { 'company.logo.primary.url': null }
        ]
    });
    
    console.log(`Found ${internships.length} internships to migrate`);
    let migrated = 0;
    
    for (let internship of internships) {
        try {
            // Migrate legacy fields to new structure
            if (internship.companyName && !internship.company?.name) {
                internship.company = internship.company || {};
                internship.company.name = internship.companyName;
            }
            
            // Enhanced logo processing
            if (internship.companyName || internship.company?.name) {
                const companyName = internship.company?.name || internship.companyName;
                
                const logoData = await imageService.getCompanyLogo(
                    companyName,
                    internship.company?.website
                );
                
                internship.company = internship.company || {};
                internship.company.logo = logoData;
                
                // If we had a legacy logo URL, use it as primary
                if (internship.companyLogoUrl && !logoData.primary.url) {
                    internship.company.logo.primary.url = internship.companyLogoUrl;
                    internship.company.logo.primary.alt = `${companyName} logo`;
                }
            }
            
            // Migrate other legacy fields
            if (internship.applyLink && !internship.application?.applyLink) {
                internship.application = internship.application || {};
                internship.application.applyLink = internship.applyLink;
            }
            
            if (internship.applyDeadline && !internship.application?.deadline) {
                internship.application = internship.application || {};
                internship.application.deadline = internship.applyDeadline;
            }
            
            if (internship.locationType && !internship.location?.workMode) {
                internship.location = internship.location || {};
                internship.location.workMode = internship.locationType.toLowerCase();
            }
            
            // Initialize analytics if missing
            if (!internship.analytics) {
                internship.analytics = {
                    views: 0,
                    clicks: 0,
                    applications: 0,
                    bookmarks: 0
                };
            }
            
            // Initialize quality score if missing
            if (!internship.quality) {
                internship.quality = {
                    score: 50,
                    verified: false
                };
            }
            
            await internship.save();
            migrated++;
            
            if (migrated % 5 === 0) {
                console.log(`  Migrated ${migrated}/${internships.length} internships...`);
            }
            
        } catch (error) {
            console.error(`Failed to migrate internship "${internship.title}":`, error.message);
        }
    }
    
    console.log(`✅ Successfully migrated ${migrated} internships`);
};

// Run migration if this file is executed directly
if (require.main === module) {
    migrateToAtlas();
}

module.exports = { migrateToAtlas, migrateContentImages, migrateInternshipLogos };

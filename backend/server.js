// server.js
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const mongoose = require('mongoose');
const setupCronJobs = require('./cron');
const { fetchFromRSS, fetchFromNewsAPI } = require('./services/sourcingService');
// Load env vars
dotenv.config();

// Connect to Database
const connectDB = async () => {
    try {
        console.log('Attempting to connect to MongoDB...');
        console.log('MONGO_URI:', process.env.MONGO_URI ? 'Set' : 'Not set');
        
        const conn = await mongoose.connect(process.env.MONGO_URI, {
            // Atlas-optimized settings
            maxPoolSize: parseInt(process.env.MONGO_POOL_SIZE) || 20,
            minPoolSize: parseInt(process.env.MONGO_MIN_POOL_SIZE) || 5,
            maxIdleTimeMS: 30000,
            serverSelectionTimeoutMS: 5000,
            socketTimeoutMS: 45000,
            
            // Connection settings
            retryWrites: true
        });
        
        console.log(`MongoDB Connected: ${conn.connection.host}`);
        
        // Set up connection event listeners
        mongoose.connection.on('error', (err) => {
            console.error('MongoDB connection error:', err);
        });
        
        mongoose.connection.on('disconnected', () => {
            console.log('MongoDB disconnected. Attempting to reconnect...');
        });
        
        mongoose.connection.on('reconnected', () => {
            console.log('MongoDB reconnected');
        });
        
    } catch (err) {
        console.error('Database connection failed:', err.message);
        process.exit(1); // Exit process with failure
    }
};

connectDB();
setupCronJobs();
const app = express();

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173', 'https://accounts.google.com'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
})); // Enable CORS for all routes
app.use(express.json()); // To accept JSON data in the body

// Define Routes
app.use('/api/content', require('./routes/contentRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/chat', require('./routes/chatRoutes'));
app.use('/api/jobs', require('./routes/jobRoutes.js'));
app.use('/api/internships', require('./routes/internshipRoutes'));
app.use('/api/bookmarks', require('./routes/bookmarkRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));
//fetchFromRSS();
//fetchFromNewsAPI();
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
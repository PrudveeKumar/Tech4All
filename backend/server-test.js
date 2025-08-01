// Super minimal test server
const express = require('express');
const cors = require('cors');

const app = express();

// CORS configuration
const corsOptions = {
    origin: ['http://localhost:3000', 'http://localhost:5173', 'http://127.0.0.1:5173', 'https://accounts.google.com'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
    optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.options('*', cors(corsOptions));

// Body parsing middleware
app.use(express.json());

// Test route
app.get('/test', (req, res) => {
    res.json({ message: 'CORS test successful!' });
});

app.post('/api/users/auth/google', (req, res) => {
    console.log('Received Google auth request:', req.body);
    res.json({ message: 'Google auth endpoint working', data: req.body });
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Test server started on port ${PORT}`);
});

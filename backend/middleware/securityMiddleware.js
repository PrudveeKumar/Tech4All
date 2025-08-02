const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
// Remove problematic mongo-sanitize and xss-clean for now due to Express 5 compatibility
// const mongoSanitize = require('express-mongo-sanitize');
// const xss = require('xss-clean');

// Rate limiting
const createRateLimiter = (windowMs, max, message) => {
    return rateLimit({
        windowMs,
        max,
        message: {
            error: message
        },
        standardHeaders: true,
        legacyHeaders: false,
    });
};

// General rate limit
const generalLimiter = createRateLimiter(
    15 * 60 * 1000, // 15 minutes
    100, // limit each IP to 100 requests per windowMs
    'Too many requests from this IP, please try again later'
);

// Strict rate limit for auth routes
const authLimiter = createRateLimiter(
    15 * 60 * 1000, // 15 minutes
    5, // limit each IP to 5 requests per windowMs
    'Too many authentication attempts, please try again later'
);

// Security middleware setup
const securityMiddleware = [
    helmet({
        contentSecurityPolicy: false, // Disable CSP for API server
        crossOriginEmbedderPolicy: false, // Allow embedding
        crossOriginResourcePolicy: { policy: "cross-origin" }, // Allow cross-origin requests
    }),
    // mongoSanitize(), // Temporarily disabled due to Express 5 compatibility
    // xss(), // Temporarily disabled due to Express 5 compatibility
];

module.exports = {
    generalLimiter,
    authLimiter,
    securityMiddleware
};

// controllers/userController.js
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/userModel');
const { OAuth2Client } = require('google-auth-library');
// Generate JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

// @desc    Register new user
// @route   POST /api/users/register
const registerUser = async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: 'Please add all fields' });
    }

    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
        return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = await User.create({
        name,
        email,
        password: hashedPassword,
        isOAuthUser: false,
    });

    if (user) {
        res.status(201).json({
            _id: user.id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id),
        });
    } else {
        res.status(400).json({ message: 'Invalid user data' });
    }
};

// @desc    Authenticate a user
// @route   POST /api/users/login
const loginUser = async (req, res) => {
    const { email, password } = req.body;

    // Check for user email
    const user = await User.findOne({ email });

    // Check password
    if (user && (await bcrypt.compare(password, user.password))) {
        res.json({
            _id: user.id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id),
        });
    } else {
        res.status(400).json({ message: 'Invalid credentials' });
    }
};

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
const googleAuth = async (req, res) => {
    const { name, email, access_token } = req.body;
    
    console.log('Google auth request received:', { 
        name: name ? 'present' : 'missing',
        email: email ? 'present' : 'missing',
        access_token: access_token ? 'present' : 'missing'
    });
    
    if (!name || !email || !access_token) {
        return res.status(400).json({ message: 'Name, email, and access token are required' });
    }
    
    try {
        // Verify the access token with Google
        const ticket = await client.getTokenInfo(access_token);
        
        if (!ticket.email || ticket.email !== email) {
            return res.status(400).json({ message: 'Invalid token' });
        }

        console.log('Token verified successfully for:', email);

        // Find user in DB or create a new one (upsert)
        const user = await User.findOneAndUpdate(
            { email: email },
            { 
                $setOnInsert: {
                    name: name,
                    email: email,
                    isOAuthUser: true,
                    // We don't set a password for OAuth users
                }
            },
            { upsert: true, new: true, runValidators: true }
        );

        console.log('User created/found:', user._id);

        // Send back our own JWT
        res.json({
            _id: user.id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id), // Your existing JWT generator
        });

    } catch (error) {
        console.error("Google Auth Error:", error);
        res.status(400).json({ 
            message: 'Google authentication failed',
            error: error.message 
        });
    }
};

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('-password');
        
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            picture: user.picture,
            bio: user.bio,
            phone: user.phone,
            location: user.location,
            jobTitle: user.jobTitle,
            company: user.company,
            experience: user.experience,
            skills: user.skills,
            interests: user.interests,
            socialLinks: user.socialLinks,
            education: user.education,
            preferences: user.preferences,
            profileVisibility: user.profileVisibility,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt
        });
    } catch (error) {
        console.error('Get profile error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Update basic fields if provided
        user.name = req.body.name || user.name;
        user.email = req.body.email || user.email;
        user.picture = req.body.picture || user.picture;

        // Update extended profile fields
        if (req.body.bio !== undefined) user.bio = req.body.bio;
        if (req.body.phone !== undefined) user.phone = req.body.phone;
        if (req.body.location) user.location = { ...user.location, ...req.body.location };
        if (req.body.jobTitle !== undefined) user.jobTitle = req.body.jobTitle;
        if (req.body.company !== undefined) user.company = req.body.company;
        if (req.body.experience !== undefined) user.experience = req.body.experience;
        if (req.body.skills) user.skills = req.body.skills;
        if (req.body.interests) user.interests = req.body.interests;
        if (req.body.socialLinks) user.socialLinks = { ...user.socialLinks, ...req.body.socialLinks };
        if (req.body.education) user.education = { ...user.education, ...req.body.education };
        if (req.body.preferences) user.preferences = { ...user.preferences, ...req.body.preferences };
        if (req.body.profileVisibility !== undefined) user.profileVisibility = req.body.profileVisibility;

        // If password is being updated
        if (req.body.password) {
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(req.body.password, salt);
        }

        const updatedUser = await user.save();

        res.json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            picture: updatedUser.picture,
            bio: updatedUser.bio,
            phone: updatedUser.phone,
            location: updatedUser.location,
            jobTitle: updatedUser.jobTitle,
            company: updatedUser.company,
            experience: updatedUser.experience,
            skills: updatedUser.skills,
            interests: updatedUser.interests,
            socialLinks: updatedUser.socialLinks,
            education: updatedUser.education,
            preferences: updatedUser.preferences,
            profileVisibility: updatedUser.profileVisibility,
            token: generateToken(updatedUser._id),
        });
    } catch (error) {
        console.error('Update profile error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};


module.exports = { registerUser, loginUser, googleAuth, getUserProfile, updateUserProfile };
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = express.Router();
const User = require('../models/User');

// Demo users for when MongoDB is not available
const demoUsers = {
    'admin': {
        password: 'admin123',
        user: {
            id: '1',
            username: 'admin',
            email: 'admin@sap.com',
            role: 'admin',
            company: 'SAP SE',
            department: 'IT Administration'
        }
    },
    'user': {
        password: 'user123',
        user: {
            id: '2',
            username: 'user',
            email: 'user@sap.com',
            role: 'user',
            company: 'SAP SE',
            department: 'Sales'
        }
    }
};

// Login endpoint
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: 'Username and password are required' });
        }

        // Check demo users first (faster)
        const demoUser = demoUsers[username];
        if (demoUser && demoUser.password === password) {
            const token = jwt.sign(
                demoUser.user,
                process.env.JWT_SECRET,
                { expiresIn: '24h' }
            );

            return res.json({
                message: 'Login successful (Demo Mode)',
                token,
                user: demoUser.user
            });
        }

        // If not a demo user, try MongoDB (if available)
        try {
            const user = await User.findOne({ $or: [{ username }, { email: username }] }).maxTimeMS(1000);

            if (user) {
                const isValidPassword = await bcrypt.compare(password, user.password);

                if (!isValidPassword) {
                    return res.status(401).json({ message: 'Invalid credentials' });
                }

                const token = jwt.sign(
                    {
                        id: user._id,
                        username: user.username,
                        email: user.email,
                        role: user.role,
                        company: user.company,
                        department: user.department
                    },
                    process.env.JWT_SECRET,
                    { expiresIn: '24h' }
                );

                return res.json({
                    message: 'Login successful',
                    token,
                    user: {
                        id: user._id,
                        username: user.username,
                        email: user.email,
                        role: user.role,
                        company: user.company,
                        department: user.department
                    }
                });
            }
        } catch (dbError) {
            console.log('MongoDB query failed:', dbError.message);
        }

        // If we get here, credentials are invalid
        return res.status(401).json({ message: 'Invalid credentials' });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Server error during login' });
    }
});

// Register endpoint
router.post('/register', async (req, res) => {
    try {
        const { username, email, password, company, department } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        // Check if user exists
        const existingUser = await User.findOne({ $or: [{ username }, { email }] });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const newUser = new User({
            username,
            email,
            password: hashedPassword,
            role: 'user', // Default role
            company: company || 'SAP SE',
            department: department || 'General'
        });

        await newUser.save();

        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ message: 'Server error during registration' });
    }
});

module.exports = router;

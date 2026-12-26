const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Image = require('../models/Image');
const authMiddleware = require('../middleware/auth');
const adminMiddleware = require('../middleware/admin');
const multer = require('multer');
const bcrypt = require('bcryptjs');

// Configure multer for memory storage
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Protect all admin routes
router.use(authMiddleware);
router.use(adminMiddleware);

// Get all users
router.get('/users', async (req, res) => {
    try {
        const users = await User.find({}, '-password'); // Exclude password
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching users' });
    }
});

// Create a new user
router.post('/users', async (req, res) => {
    try {
        const { username, email, password, role, company, department } = req.body;

        // Check if user exists
        const existingUser = await User.findOne({ $or: [{ username }, { email }] });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({
            username,
            email,
            password: hashedPassword,
            role: role || 'user',
            company,
            department
        });

        await newUser.save();
        res.status(201).json({ message: 'User created successfully', user: { username, email, role } });
    } catch (error) {
        res.status(500).json({ message: 'Error creating user' });
    }
});

// Delete a user
router.delete('/users/:id', async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting user' });
    }
});

// Upload an image
router.post('/images', upload.single('image'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No image file provided' });
        }

        const newImage = new Image({
            name: req.file.originalname,
            data: req.file.buffer,
            contentType: req.file.mimetype,
            uploadedBy: req.user.id
        });

        await newImage.save();
        res.status(201).json({ message: 'Image uploaded successfully', imageId: newImage._id });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error uploading image' });
    }
});

// Get all images (metadata only)
router.get('/images', async (req, res) => {
    try {
        const images = await Image.find({}, 'name contentType uploadedBy createdAt');
        res.json(images);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching images' });
    }
});

module.exports = router;

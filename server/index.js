const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const authRoutes = require('./routes/auth');
const dashboardRoutes = require('./routes/dashboard');
const mongoose = require('mongoose');
const adminRoutes = require('./routes/admin');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/admin', adminRoutes);

// MongoDB Connection with fast-fail configuration
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/sap-dashboard';
mongoose.connect(MONGO_URI, {
  serverSelectionTimeoutMS: 2000, // Fail fast after 2 seconds
  bufferCommands: false // Disable buffering to fail immediately
})
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => {
    console.log('⚠️  MongoDB not available - using demo mode');
    console.log('   To use MongoDB, please start MongoDB service');
  });

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date() });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV}`);
});

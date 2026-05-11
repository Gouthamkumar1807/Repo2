const express = require('express');
const router = express.Router();
const adminAuth = require('../redux/actions/adminAuth'); // Import the middleware

// Protect this route with adminAuth middleware
router.get('/admin-panel', adminAuth, (req, res) => {
    res.json({ message: 'Welcome to the Admin Panel!' });
});

module.exports = router;

const express = require('express');
const path = require('path');
const tours = require('./tours');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend
app.use(express.static(path.join(__dirname, 'public')));

// Health Check API
app.get('/api/health', (req, res) => {
    res.json({
        status: 'success',
        application: 'Flying Ruby Tours & Travels',
        message: 'Server is running successfully'
    });
});

// Get All Tour Packages
app.get('/api/tours', (req, res) => {
    res.json({
        status: 'success',
        count: tours.length,
        data: tours
    });
});

// Submit Booking Enquiry API
app.post('/api/bookings', (req, res) => {
    try {
        const {
            name,
            email,
            phone,
            destination,
            travelDate,
            message
        } = req.body;

        // Required field validation
        if (!name || !email || !phone || !destination || !travelDate) {
            return res.status(400).json({
                status: 'error',
                message: 'Please fill in all required fields.'
            });
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                status: 'error',
                message: 'Please enter a valid email address.'
            });
        }

        // Phone validation
        if (String(phone).trim().length < 7 ||
            String(phone).trim().length > 20) {
            return res.status(400).json({
                status: 'error',
                message: 'Please enter a valid phone number.'
            });
        }

        // Temporary enquiry acknowledgement
        console.log('New Booking Enquiry:', {
            name,
            email,
            phone,
            destination,
            travelDate,
            message: message || ''
        });

        return res.status(201).json({
            status: 'success',
            message: 'Your travel enquiry has been received successfully!',
            data: {
                name,
                destination,
                travelDate
            }
        });

    } catch (error) {
        console.error('Booking API Error:', error);

        res.status(500).json({
            status: 'error',
            message: 'Internal server error. Please try again.'
        });
    }
});

// Start Server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Flying Ruby running on port ${PORT}`);
});
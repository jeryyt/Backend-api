const express = require('express');
const { body, validationResult } = require('express-validator');
const Feedback = require('../models/Feedback');

const router = express.Router();

// Validation middleware
const validateFeedback = [
    body('name')
        .trim()
        .isLength({ min: 2, max: 50 })
        .withMessage('Name must be between 2 and 50 characters')
        .matches(/^[a-zA-Z\s]+$/)
        .withMessage('Name can only contain letters and spaces'),
    
    body('email')
        .isEmail()
        .normalizeEmail()
        .withMessage('Please provide a valid email address'),
    
    body('feedbackText')
        .trim()
        .isLength({ min: 10, max: 1000 })
        .withMessage('Feedback must be between 10 and 1000 characters')
];

// POST /feedback - Add new feedback
router.post('/', validateFeedback, async (req, res) => {
    try {
        // Check for validation errors
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: errors.array()
            });
        }

        const { name, email, feedbackText } = req.body;

        // Create new feedback
        const feedback = new Feedback({
            name,
            email,
            feedbackText
        });

        // Save to database
        const savedFeedback = await feedback.save();

        res.status(201).json({
            success: true,
            message: 'Feedback submitted successfully',
            data: {
                id: savedFeedback._id,
                name: savedFeedback.name,
                email: savedFeedback.email,
                feedbackText: savedFeedback.feedbackText,
                createdAt: savedFeedback.createdAt
            }
        });

    } catch (error) {
        console.error('Error submitting feedback:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to submit feedback',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
        });
    }
});

// GET /feedback - Get all feedback
router.get('/', async (req, res) => {
    try {
        // Get query parameters for pagination and sorting
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const sortBy = req.query.sortBy || 'createdAt';
        const sortOrder = req.query.sortOrder === 'asc' ? 1 : -1;

        // Validate pagination parameters
        if (page < 1 || limit < 1 || limit > 100) {
            return res.status(400).json({
                success: false,
                message: 'Invalid pagination parameters. Page and limit must be positive numbers, limit cannot exceed 100.'
            });
        }

        // Calculate skip value for pagination
        const skip = (page - 1) * limit;

        // Build sort object
        const sort = {};
        sort[sortBy] = sortOrder;

        // Get feedback with pagination and sorting
        const feedback = await Feedback.find()
            .sort(sort)
            .skip(skip)
            .limit(limit)
            .select('-__v'); // Exclude version key

        // Get total count for pagination info
        const total = await Feedback.countDocuments();

        // Calculate pagination info
        const totalPages = Math.ceil(total / limit);
        const hasNextPage = page < totalPages;
        const hasPrevPage = page > 1;

        res.json({
            success: true,
            message: 'Feedback retrieved successfully',
            data: feedback,
            pagination: {
                currentPage: page,
                totalPages,
                totalItems: total,
                itemsPerPage: limit,
                hasNextPage,
                hasPrevPage
            }
        });

    } catch (error) {
        console.error('Error retrieving feedback:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve feedback',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
        });
    }
});

// GET /feedback/:id - Get specific feedback by ID
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        // Validate MongoDB ObjectId
        if (!id.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid feedback ID format'
            });
        }

        const feedback = await Feedback.findById(id).select('-__v');

        if (!feedback) {
            return res.status(404).json({
                success: false,
                message: 'Feedback not found'
            });
        }

        res.json({
            success: true,
            message: 'Feedback retrieved successfully',
            data: feedback
        });

    } catch (error) {
        console.error('Error retrieving feedback:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve feedback',
            error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
        });
    }
});

module.exports = router;

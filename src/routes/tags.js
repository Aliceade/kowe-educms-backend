const express = require('express');
const router = express.Router();

const tagController = require('../controllers/tagController');
const { authenticate, authorize } = require('../middleware/auth');

// Create tag
router.post('/', authenticate, authorize('admin', 'editor'), tagController.createTag);

// Get all tags
router.get('/', tagController.getTags);

// Delete tag
router.delete('/:id', authenticate, authorize('admin'), tagController.deleteTag);

module.exports = router;
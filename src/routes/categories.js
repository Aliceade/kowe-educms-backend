const express = require('express');
const router = express.Router();

const categoryController = require('../controllers/categoryController');
const { authenticate, authorize } = require('../middleware/auth');

// Create
router.post('/', authenticate, authorize('admin', 'editor'), categoryController.createCategory);

// Get all
router.get('/', categoryController.getCategories);

// Update
router.put('/:id', authenticate, authorize('admin', 'editor'), categoryController.updateCategory);

// Delete
router.delete('/:id', authenticate, authorize('admin'), categoryController.deleteCategory);

module.exports = router;
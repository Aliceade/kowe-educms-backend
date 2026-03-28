const express = require('express');
const router = express.Router();

const postController = require('../controllers/postController');
const { authenticate, authorize } = require('../middleware/auth');

// Create post
router.post('/', authenticate, authorize('admin', 'editor', 'author',), postController.createPost);

// Get all posts
router.get('/', postController.getPosts);

// Get single post
router.get('/:id', postController.getPost);

// Update post
router.put('/:id', authenticate, authorize('admin', 'editor', 'author', ), postController.updatePost);

// Delete post
router.delete('/:id', authenticate, authorize('admin', 'editor',), postController.deletePost);

module.exports = router;
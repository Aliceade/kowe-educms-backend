const express = require('express');
const router = express.Router();

const commentController = require('../controllers/commentController');
const { authenticate, authorize } = require('../middleware/auth');

// Create comment or reply
router.post('/', authenticate, commentController.createComment);

// Get comments for a post
router.get('/post/:postId', commentController.getCommentsByPost);

// Approve comment
router.put('/:id/approve', authenticate, authorize('admin', 'editor'), commentController.approveComment);

// Delete comment
router.delete('/:id', authenticate, authorize('admin', 'editor'), commentController.deleteComment);

module.exports = router;
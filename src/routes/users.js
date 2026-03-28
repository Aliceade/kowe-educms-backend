const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');

// Only admin can see all users
router.get('/', authenticate, authorize('admin'), (req, res) => {
  res.json({ message: 'All users data (admin only)' });
});

// Admin + editor can manage users
router.delete('/:id', authenticate, authorize('admin', 'editor'), (req, res) => {
  res.json({ message: 'User deleted' });
});

module.exports = router;
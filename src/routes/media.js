const express = require('express');
const router = express.Router();

const mediaController = require('../controllers/mediaController');
const { authenticate } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Upload file
router.post('/', authenticate, upload.single('file'), mediaController.uploadFile);

// Get files
router.get('/', authenticate, mediaController.getMedia);

module.exports = router;
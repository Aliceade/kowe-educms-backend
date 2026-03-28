const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const authRoutes = require('./routes/auth');
const postRoutes = require('./routes/posts');
const categoryRoutes = require('./routes/categories');
const tagRoutes = require('./routes/tags');

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/tags', tagRoutes);

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'KOWE EduCMS API 🚀' });
});

//comment routes
const commentRoutes = require('./routes/comments');

app.use('/api/comments', commentRoutes);

//media route
const mediaRoutes = require('./routes/media');

app.use('/api/media', mediaRoutes);

// Serve uploaded files
app.use('/uploads', express.static('uploads'));

module.exports = app;
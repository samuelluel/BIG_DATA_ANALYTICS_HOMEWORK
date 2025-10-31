/**
 * Piazza Coursework Backend
 * Express + MongoDB + JWT
 * OAuth2-style token endpoint (password grant) issuing JWT access_token
 */
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const { connectDB } = require('./config/db');
const authRoutes = require('./routes/auth.routes');
const postRoutes = require('./routes/post.routes');
const topicRoutes = require('./routes/topic.routes');

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Health
app.get('/health', (req,res)=> res.json({ ok: true, time: new Date().toISOString() }));

// Routes
app.use('/auth', authRoutes);
app.use('/oauth', authRoutes); // token endpoint exposed under /oauth/token
app.use('/posts', postRoutes);
app.use('/topics', topicRoutes);

// 404
app.use((req,res)=> res.status(404).json({ error: 'Not Found' }));

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  const code = err.status || 500;
  res.status(code).json({ error: err.message || 'Server error' });
});

const PORT = process.env.PORT || 8080;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Piazza API listening on port ${PORT}`));
}).catch(err => {
  console.error('DB connection failed', err);
  process.exit(1);
});

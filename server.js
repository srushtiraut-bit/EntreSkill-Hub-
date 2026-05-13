require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./db');

const app = express();

// ── Connect to Database ─────────────────────────────────────
connectDB();

// ── Core Middleware ─────────────────────────────────────────
app.use(cors({
  origin: [
    'http://localhost:3000',
    'https://entreskill-hub.vercel.app',
    /\.vercel\.app$/,
  ],
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Rate Limiter ────────────────────────────────────────────
const rateLimiter = require('./server/middleware/rateLimiter');
app.use(rateLimiter);

// ── API Routes ──────────────────────────────────────────────
app.use('/api/auth',      require('./server/routes/auth.routes'));
app.use('/api/users',     require('./server/routes/user.routes'));
app.use('/api/skills',    require('./server/routes/skill.routes'));
app.use('/api/ideas',     require('./server/routes/idea.routes'));
app.use('/api/roadmaps',  require('./server/routes/roadmap.routes'));
app.use('/api/resources', require('./server/routes/resource.routes'));
app.use('/api/mentors',   require('./server/routes/mentor.routes'));
app.use('/api/admin',     require('./server/routes/admin.routes'));
app.use('/api/feedback', require('./server/routes/feedback.routes'));
app.use('/api/sessions', require('./server/routes/session.routes'));

// ── Health Check ────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'EntreSkill Hub API is running',
    environment: process.env.NODE_ENV,
    timestamp: new Date().toISOString(),
  });
});

// ── 404 Handler ─────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.originalUrl} not found` });
});

// ── Global Error Handler ────────────────────────────────────
const errorHandler = require('./server/middleware/errorHandler');
app.use(errorHandler);

// ── Start Server ────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📦 Environment: ${process.env.NODE_ENV}`);
});

// keep alive ping every 14 minutes
if (process.env.NODE_ENV === 'production') {
  setInterval(async () => {
    try {
      const https = require('https')
      https.get('https://entreskill-hub-j62w.onrender.com/api/health')
    } catch (e) {}
  }, 14 * 60 * 1000)
}
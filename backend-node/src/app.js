const express = require('express');
const cors = require('cors');
const path = require('path');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const logger = require('./utils/logger');
const { authLimiter, apiLimiter } = require('./middleware/rateLimiter');

// ─── Route imports ────────────────────────────────────────────────────────────
const authRouter          = require('./routes/auth');
const albumsRouter        = require('./routes/albums');
const photosRouter        = require('./routes/photos');
const categoriesRouter    = require('./routes/categories');
const portfolioRouter     = require('./routes/publicPortfolio');
const likesRouter         = require('./routes/likes');
const commentsRouter      = require('./routes/comments');
const searchRouter        = require('./routes/search');

const app = express();

// ─── CORS ──────────────────────────────────────────────────────────────────
app.use(cors({
  origin: ['http://localhost:4200', 'http://localhost:35941'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}));

// ─── Body Parsing ──────────────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── Request Logger ────────────────────────────────────────────────────────
app.use((req, res, next) => {
  logger.debug(`${req.method} ${req.originalUrl}`);
  next();
});

// ─── Static Files ──────────────────────────────────────────────────────────
const uploadsDir = path.join(__dirname, '..', 'uploads');
app.use('/uploads', express.static(uploadsDir));

// ─── Swagger Docs ─────────────────────────────────────────────────────────
const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: { title: 'Photography Platform API', version: '1.0.0' },
    components: {
      securitySchemes: {
        bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      },
    },
    security: [{ bearerAuth: [] }],
    servers: [{ url: 'http://localhost:5000' }],
  },
  apis: ['./src/routes/*.js'],
});
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// ─── Rate Limiting ─────────────────────────────────────────────────────────
app.use('/api/auth', authLimiter);
app.use('/api', apiLimiter);

// ─── API Routes ────────────────────────────────────────────────────────────
app.use('/api/auth',       authRouter);
app.use('/api/albums',     albumsRouter);
app.use('/api/photos',     photosRouter);
app.use('/api/categories', categoriesRouter);
app.use('/api/portfolio',  portfolioRouter);
app.use('/api/likes',      likesRouter);
app.use('/api/comments',   commentsRouter);
app.use('/api/search',     searchRouter);

// Keep old /api/portfolio/albums path working (angular still uses it)
app.use('/api/portfolio/albums', albumsRouter);

// ─── 404 ───────────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.path} not found` });
});

// ─── Error handler ─────────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  logger.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Internal server error' });
});

module.exports = app;

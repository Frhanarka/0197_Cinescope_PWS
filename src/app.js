
const express = require('express');
const cors = require('cors');
const path = require('path');
const swaggerSpec = require('./docs/swagger');

const { success } = require('./utils/response');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json({ limit: '1mb' }));

// ==========================================
// SWAGGER DOCUMENTATION
// ==========================================

// Swagger OpenAPI JSON
app.get('/api-docs/swagger.json', (req, res) => {
  res.json(swaggerSpec);
});

// Swagger UI Static Assets
// Express otomatis mengarahkan /api-docs ke /api-docs/
app.use(
  '/api-docs',
  express.static(
    path.join(__dirname, '../public/api-docs'),
    {
      index: 'index.html',
      redirect: true
    }
  )
);

// ==========================================
// HEALTH CHECK
// ==========================================

app.get('/api/health', (req, res) =>
  success(res, { status: 'ok' }, 'CineScope API berjalan')
);

// ==========================================
// API ROUTES
// ==========================================

app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/genres', require('./routes/genre.routes'));
app.use('/api/movies', require('./routes/movie.routes'));
app.use('/api/tmdb', require('./routes/tmdb.routes'));

// Modul berikutnya dipasang di sini:
// app.use('/api/watchlist', ...);
// app.use('/api/reviews', ...);
// app.use('/api/users', ...);

// ==========================================
// ERROR HANDLING
// ==========================================

app.use(notFound);
app.use(errorHandler);

module.exports = app;


const express = require('express');
const cors = require('cors');
const path = require('path');
const swaggerSpec = require('./docs/swagger');

const { success } = require('./utils/response');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json({ limit: '1mb' }));

// Swagger UI Static Assets
app.use(
  '/api-docs',
  express.static(path.join(__dirname, '../public/api-docs'))
);

// Swagger OpenAPI JSON
app.get('/api-docs/swagger.json', (req, res) => {
  res.json(swaggerSpec);
});

// Swagger Documentation
app.get('/api-docs', (req, res) => {
  res.sendFile(
    path.join(__dirname, '../public/api-docs/index.html')
  );
});

app.get('/api-docs/', (req, res) => {
  res.redirect('/api-docs');
});

// Health Check
app.get('/api/health', (req, res) =>
  success(res, { status: 'ok' }, 'CineScope API berjalan')
);

// API Routes
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/genres', require('./routes/genre.routes'));
app.use('/api/movies', require('./routes/movie.routes'));
app.use('/api/tmdb', require('./routes/tmdb.routes'));

// Modul berikutnya dipasang di sini:
// app.use('/api/watchlist', ...);
// app.use('/api/reviews', ...);
// app.use('/api/users', ...);

app.use(notFound);
app.use(errorHandler);

module.exports = app;

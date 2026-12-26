
const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',

    info: {
      title: 'CineScope API',
      version: '1.0.0',
      description:
        'Dokumentasi REST API CineScope menggunakan Express dan PostgreSQL.'
    },

    servers: [
      {
        url: '/api',
        description: 'CineScope API Server'
      }
    ],

    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Masukkan JWT Access Token.'
        }
      }
    }
  },

  apis: ['./src/routes/*.js']
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;

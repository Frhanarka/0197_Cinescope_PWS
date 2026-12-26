const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'CineScope API',
      version: '1.0.0',
      description:
        'Dokumentasi REST API untuk aplikasi CineScope.'
    },
     servers: [
      {
        url: 'http://localhost:4000',
        description: 'Development Server'
      }
    ],
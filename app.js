const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const errorHandler = require('./middlewares/errorHandler');
const notFound = require('./middlewares/notFound');

// Importar rotas
const apiRoutes = require('./routes');

const app = express();

// Middlewares de segurança e parsing
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rotas
app.get('/', (req, res) => {
  res.json({
    message: 'API está funcionando!',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      users: '/api/users'
    }
  });
});

app.use('/api', apiRoutes);

// Middlewares de erro (devem ser os últimos)
app.use(notFound);
app.use(errorHandler);

module.exports = app;


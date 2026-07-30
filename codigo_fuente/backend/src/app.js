const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const authRoutes = require('./routes/auth.routes');
const clienteRoutes = require('./routes/cliente.routes');
const { notFound, errorHandler } = require('./middleware/error.middleware');
const { successResponse } = require('./utils/response');

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/api/status', (req, res) => {
  return successResponse(res, 200, 'Servicio web activo', {
    evidencia: 'GA7-220501096-AA5-EV03',
    proyecto: 'Diseño y desarrollo de servicios web - proyecto',
    modulo: 'Gestión de usuarios y clientes'
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/clientes', clienteRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;

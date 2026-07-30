const { errorResponse } = require('../utils/response');

function notFound(req, res) {
  return errorResponse(res, 404, 'Ruta no encontrada', {
    ruta: req.originalUrl,
    metodo: req.method
  });
}

function errorHandler(err, req, res, next) {
  console.error('Error interno:', err.message);
  return errorResponse(res, 500, 'Error interno del servidor');
}

module.exports = {
  notFound,
  errorHandler
};

function successResponse(res, statusCode, mensaje, data = null) {
  return res.status(statusCode).json({
    ok: true,
    mensaje,
    data
  });
}

function errorResponse(res, statusCode, mensaje, errores = null) {
  const response = {
    ok: false,
    mensaje
  };

  if (errores) {
    response.errores = errores;
  }

  return res.status(statusCode).json(response);
}

module.exports = {
  successResponse,
  errorResponse
};

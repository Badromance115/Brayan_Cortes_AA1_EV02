const { successResponse, errorResponse } = require('../utils/response');
const { validarUsuarioRegistro } = require('../utils/validators');
const { registerUser, loginUser } = require('../services/auth.service');

function register(req, res) {
  const errores = validarUsuarioRegistro(req.body);

  if (errores.length > 0) {
    return errorResponse(res, 400, 'Datos inválidos para el registro.', errores);
  }

  const result = registerUser(req.body.usuario.trim(), req.body.password.trim());

  if (result.error) {
    return errorResponse(res, result.statusCode, result.mensaje);
  }

  return successResponse(res, 201, 'Usuario registrado correctamente.', result.usuario);
}

function login(req, res) {
  const errores = validarUsuarioRegistro(req.body);

  if (errores.length > 0) {
    return errorResponse(res, 400, 'Datos inválidos para el inicio de sesión.', errores);
  }

  const result = loginUser(req.body.usuario.trim(), req.body.password.trim());

  if (result.error) {
    return errorResponse(res, result.statusCode, result.mensaje);
  }

  return successResponse(res, 200, 'Autenticación satisfactoria.', result.usuario);
}

module.exports = {
  register,
  login
};

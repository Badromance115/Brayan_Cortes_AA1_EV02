const { successResponse, errorResponse } = require('../utils/response');
const { validarCliente } = require('../utils/validators');
const clienteService = require('../services/cliente.service');

function getAll(req, res) {
  const clientes = clienteService.getAllClientes();
  return successResponse(res, 200, 'Clientes consultados correctamente.', clientes);
}

function getById(req, res) {
  const cliente = clienteService.getClienteById(req.params.id);

  if (!cliente) {
    return errorResponse(res, 404, 'Cliente no encontrado.');
  }

  return successResponse(res, 200, 'Cliente consultado correctamente.', cliente);
}

function create(req, res) {
  const errores = validarCliente(req.body);

  if (errores.length > 0) {
    return errorResponse(res, 400, 'Datos inválidos para crear el cliente.', errores);
  }

  const result = clienteService.createCliente(req.body);

  if (result.error) {
    return errorResponse(res, result.statusCode, result.mensaje);
  }

  return successResponse(res, 201, 'Cliente creado correctamente.', result.cliente);
}

function update(req, res) {
  const errores = validarCliente(req.body);

  if (errores.length > 0) {
    return errorResponse(res, 400, 'Datos inválidos para actualizar el cliente.', errores);
  }

  const result = clienteService.updateCliente(req.params.id, req.body);

  if (result.error) {
    return errorResponse(res, result.statusCode, result.mensaje);
  }

  return successResponse(res, 200, 'Cliente actualizado correctamente.', result.cliente);
}

function remove(req, res) {
  const result = clienteService.deleteCliente(req.params.id);

  if (result.error) {
    return errorResponse(res, result.statusCode, result.mensaje);
  }

  return successResponse(res, 200, 'Cliente eliminado correctamente.', result.cliente);
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove
};

const { readDb, writeDb, getNextId } = require('./db.service');

function getAllClientes() {
  const db = readDb();
  return db.clientes;
}

function getClienteById(id) {
  const db = readDb();
  return db.clientes.find(cliente => Number(cliente.id) === Number(id));
}

function createCliente(data) {
  const db = readDb();
  const correoExists = db.clientes.find(cliente => cliente.correo.toLowerCase() === data.correo.toLowerCase());

  if (correoExists) {
    return {
      error: true,
      statusCode: 409,
      mensaje: 'El correo ya está registrado en otro cliente.'
    };
  }

  const newCliente = {
    id: getNextId(db.clientes),
    nombre: data.nombre.trim(),
    correo: data.correo.trim(),
    telefono: data.telefono.trim(),
    direccion: data.direccion.trim(),
    estado: data.estado || 'activo'
  };

  db.clientes.push(newCliente);
  writeDb(db);

  return {
    error: false,
    cliente: newCliente
  };
}

function updateCliente(id, data) {
  const db = readDb();
  const index = db.clientes.findIndex(cliente => Number(cliente.id) === Number(id));

  if (index === -1) {
    return {
      error: true,
      statusCode: 404,
      mensaje: 'Cliente no encontrado.'
    };
  }

  const correoExists = db.clientes.find(cliente =>
    cliente.correo.toLowerCase() === data.correo.toLowerCase() && Number(cliente.id) !== Number(id)
  );

  if (correoExists) {
    return {
      error: true,
      statusCode: 409,
      mensaje: 'El correo ya está registrado en otro cliente.'
    };
  }

  const updatedCliente = {
    ...db.clientes[index],
    nombre: data.nombre.trim(),
    correo: data.correo.trim(),
    telefono: data.telefono.trim(),
    direccion: data.direccion.trim(),
    estado: data.estado || db.clientes[index].estado
  };

  db.clientes[index] = updatedCliente;
  writeDb(db);

  return {
    error: false,
    cliente: updatedCliente
  };
}

function deleteCliente(id) {
  const db = readDb();
  const cliente = db.clientes.find(item => Number(item.id) === Number(id));

  if (!cliente) {
    return {
      error: true,
      statusCode: 404,
      mensaje: 'Cliente no encontrado.'
    };
  }

  db.clientes = db.clientes.filter(item => Number(item.id) !== Number(id));
  writeDb(db);

  return {
    error: false,
    cliente
  };
}

module.exports = {
  getAllClientes,
  getClienteById,
  createCliente,
  updateCliente,
  deleteCliente
};

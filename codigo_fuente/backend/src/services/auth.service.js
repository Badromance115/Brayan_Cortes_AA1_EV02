const { readDb, writeDb, getNextId } = require('./db.service');

function registerUser(usuario, password) {
  const db = readDb();
  const userExists = db.usuarios.find(item => item.usuario.toLowerCase() === usuario.toLowerCase());

  if (userExists) {
    return {
      error: true,
      statusCode: 409,
      mensaje: 'El usuario ya se encuentra registrado.'
    };
  }

  const newUser = {
    id: getNextId(db.usuarios),
    usuario,
    password,
    fechaRegistro: new Date().toISOString()
  };

  db.usuarios.push(newUser);
  writeDb(db);

  return {
    error: false,
    usuario: {
      id: newUser.id,
      usuario: newUser.usuario,
      fechaRegistro: newUser.fechaRegistro
    }
  };
}

function loginUser(usuario, password) {
  const db = readDb();
  const user = db.usuarios.find(item => item.usuario === usuario && item.password === password);

  if (!user) {
    return {
      error: true,
      statusCode: 401,
      mensaje: 'Error en la autenticación.'
    };
  }

  return {
    error: false,
    usuario: {
      id: user.id,
      usuario: user.usuario
    }
  };
}

module.exports = {
  registerUser,
  loginUser
};

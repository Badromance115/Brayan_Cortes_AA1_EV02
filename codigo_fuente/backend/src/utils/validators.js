function validarTexto(valor, nombreCampo) {
  if (!valor || String(valor).trim() === '') {
    return `El campo ${nombreCampo} es obligatorio.`;
  }
  return null;
}

function validarCorreo(correo) {
  const error = validarTexto(correo, 'correo');
  if (error) return error;

  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regex.test(correo)) {
    return 'El correo no tiene un formato válido.';
  }

  return null;
}

function validarUsuarioRegistro(body) {
  const errores = [];
  const usuarioError = validarTexto(body.usuario, 'usuario');
  const passwordError = validarTexto(body.password, 'contraseña');

  if (usuarioError) errores.push(usuarioError);
  if (passwordError) errores.push(passwordError);
  if (body.password && String(body.password).length < 6) {
    errores.push('La contraseña debe tener mínimo 6 caracteres.');
  }

  return errores;
}

function validarCliente(body) {
  const errores = [];

  const nombreError = validarTexto(body.nombre, 'nombre');
  const correoError = validarCorreo(body.correo);
  const telefonoError = validarTexto(body.telefono, 'telefono');
  const direccionError = validarTexto(body.direccion, 'direccion');

  if (nombreError) errores.push(nombreError);
  if (correoError) errores.push(correoError);
  if (telefonoError) errores.push(telefonoError);
  if (direccionError) errores.push(direccionError);

  return errores;
}

module.exports = {
  validarUsuarioRegistro,
  validarCliente
};

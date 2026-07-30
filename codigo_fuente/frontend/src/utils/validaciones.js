// Función centralizada para validar el formulario de clientes.
// Mantener las reglas en un archivo separado mejora la organización del código.
export function validarCliente(cliente) {
  const errores = {};
  const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const soloNumeros = /^[0-9]+$/;

  if (!cliente.nombre.trim()) {
    errores.nombre = 'El nombre es obligatorio.';
  } else if (cliente.nombre.trim().length < 3) {
    errores.nombre = 'El nombre debe tener mínimo 3 caracteres.';
  } else if (cliente.nombre.trim().length > 80) {
    errores.nombre = 'El nombre no debe superar 80 caracteres.';
  }

  if (!cliente.correo.trim()) {
    errores.correo = 'El correo es obligatorio.';
  } else if (!correoValido.test(cliente.correo)) {
    errores.correo = 'Ingrese un correo válido.';
  } else if (cliente.correo.length > 120) {
    errores.correo = 'El correo no debe superar 120 caracteres.';
  }

  if (!cliente.telefono.trim()) {
    errores.telefono = 'El teléfono es obligatorio.';
  } else if (!soloNumeros.test(cliente.telefono)) {
    errores.telefono = 'El teléfono solo debe contener números.';
  } else if (cliente.telefono.length < 7 || cliente.telefono.length > 30) {
    errores.telefono = 'El teléfono debe tener entre 7 y 30 números.';
  }

  if (!cliente.direccion.trim()) {
    errores.direccion = 'La dirección es obligatoria.';
  } else if (cliente.direccion.trim().length > 160) {
    errores.direccion = 'La dirección no debe superar 160 caracteres.';
  }

  return errores;
}

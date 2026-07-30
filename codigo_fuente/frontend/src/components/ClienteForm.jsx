import { useEffect, useState } from 'react';
import { validarCliente } from '../utils/validaciones.js';

const estadoInicial = {
  id: '',
  nombre: '',
  correo: '',
  telefono: '',
  direccion: '',
};

function ClienteForm({ clienteEditando, onGuardar, onCancelar }) {
  const [cliente, setCliente] = useState(estadoInicial);
  const [errores, setErrores] = useState({});

  // Cuando se selecciona un cliente para editar, se cargan sus datos en el formulario.
  useEffect(() => {
    if (clienteEditando) {
      setCliente(clienteEditando);
      setErrores({});
    }
  }, [clienteEditando]);

  function manejarCambio(evento) {
    const { name, value } = evento.target;
    setCliente((datosActuales) => ({
      ...datosActuales,
      [name]: value,
    }));
  }

  function manejarEnvio(evento) {
    evento.preventDefault();

    const erroresValidacion = validarCliente(cliente);
    setErrores(erroresValidacion);

    if (Object.keys(erroresValidacion).length > 0) {
      return;
    }

    onGuardar({
      ...cliente,
      nombre: cliente.nombre.trim(),
      correo: cliente.correo.trim(),
      telefono: cliente.telefono.trim(),
      direccion: cliente.direccion.trim(),
    });

    setCliente(estadoInicial);
  }

  function limpiarFormulario() {
    setCliente(estadoInicial);
    setErrores({});
    onCancelar();
  }

  return (
    <section className="panel" aria-labelledby="formulario-cliente">
      <h2 id="formulario-cliente">
        {cliente.id ? 'Editar cliente' : 'Registrar cliente'}
      </h2>
      <p className="texto-apoyo">
        Complete los campos del formulario. Los datos son validados antes de guardar.
      </p>

      <form className="formulario" onSubmit={manejarEnvio} noValidate>
        <div className="campo">
          <label htmlFor="nombre">Nombre</label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            value={cliente.nombre}
            onChange={manejarCambio}
            placeholder="Ejemplo: Cliente React"
          />
          {errores.nombre && <small className="error">{errores.nombre}</small>}
        </div>

        <div className="campo">
          <label htmlFor="correo">Correo</label>
          <input
            id="correo"
            name="correo"
            type="email"
            value={cliente.correo}
            onChange={manejarCambio}
            placeholder="cliente@email.com"
          />
          {errores.correo && <small className="error">{errores.correo}</small>}
        </div>

        <div className="campo">
          <label htmlFor="telefono">Teléfono</label>
          <input
            id="telefono"
            name="telefono"
            type="text"
            value={cliente.telefono}
            onChange={manejarCambio}
            placeholder="3001234567"
          />
          {errores.telefono && <small className="error">{errores.telefono}</small>}
        </div>

        <div className="campo">
          <label htmlFor="direccion">Dirección</label>
          <input
            id="direccion"
            name="direccion"
            type="text"
            value={cliente.direccion}
            onChange={manejarCambio}
            placeholder="Calle 10 # 20-30"
          />
          {errores.direccion && <small className="error">{errores.direccion}</small>}
        </div>

        <div className="acciones-formulario">
          <button type="submit" className="boton boton-principal">
            {cliente.id ? 'Actualizar' : 'Guardar'}
          </button>
          {cliente.id && (
            <button type="button" className="boton boton-secundario" onClick={limpiarFormulario}>
              Cancelar
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default ClienteForm;

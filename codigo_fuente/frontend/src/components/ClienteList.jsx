function ClienteList({ clientes, onEditar, onEliminar }) {
  if (clientes.length === 0) {
    return <p className="sin-registros">No se encontraron clientes registrados.</p>;
  }

  return (
    <section aria-labelledby="listado-clientes">
      <h2 id="listado-clientes">Listado de clientes</h2>
      <div className="tabla-contenedor">
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Correo</th>
              <th>Teléfono</th>
              <th>Dirección</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {clientes.map((cliente) => (
              <tr key={cliente.id}>
                <td>{cliente.nombre}</td>
                <td>{cliente.correo}</td>
                <td>{cliente.telefono}</td>
                <td>{cliente.direccion}</td>
                <td className="acciones-tabla">
                  <button className="boton boton-editar" onClick={() => onEditar(cliente)}>
                    Editar
                  </button>
                  <button className="boton boton-eliminar" onClick={() => onEliminar(cliente.id)}>
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ClienteList;

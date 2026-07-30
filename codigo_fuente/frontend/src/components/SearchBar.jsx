function SearchBar({ terminoBusqueda, onBuscar }) {
  return (
    <div className="buscador">
      <label htmlFor="busqueda">Buscar cliente</label>
      <input
        id="busqueda"
        type="search"
        value={terminoBusqueda}
        placeholder="Buscar por nombre, correo o teléfono"
        onChange={(evento) => onBuscar(evento.target.value)}
      />
    </div>
  );
}

export default SearchBar;

import Header from './components/Header.jsx';
import DashboardStats from './components/DashboardStats.jsx';
import SearchBar from './components/SearchBar.jsx';
import ClienteForm from './components/ClienteForm.jsx';
import ClienteList from './components/ClienteList.jsx';
import ChecklistFrontend from './components/ChecklistFrontend.jsx';
import Footer from './components/Footer.jsx';
import { useClientes } from './hooks/useClientes.js';

function App() {
  const {
    clientesFiltrados,
    clienteEditando,
    terminoBusqueda,
    mensaje,
    setTerminoBusqueda,
    guardarCliente,
    editarCliente,
    eliminarCliente,
    cancelarEdicion,
    totalClientes,
  } = useClientes();

  return (
    <div className="app">
      <Header />

      <main className="contenedor principal">
        <section className="panel hero" aria-labelledby="titulo-proyecto">
          <div>
            <p className="etiqueta">Proyecto formativo</p>
            <h2 id="titulo-proyecto">Módulo frontend para gestión de clientes</h2>
            <p>
              Interfaz web desarrollada con React JS para consultar, registrar,
              editar, eliminar y filtrar clientes. El módulo aplica componentes
              reutilizables, eventos, validaciones y almacenamiento local.
            </p>
          </div>
        </section>

        <DashboardStats totalClientes={totalClientes} />

        {mensaje.texto && (
          <div className={`alerta alerta-${mensaje.tipo}`} role="alert">
            {mensaje.texto}
          </div>
        )}

        <section className="grid-dos-columnas">
          <ClienteForm
            clienteEditando={clienteEditando}
            onGuardar={guardarCliente}
            onCancelar={cancelarEdicion}
          />

          <div className="panel">
            <SearchBar
              terminoBusqueda={terminoBusqueda}
              onBuscar={setTerminoBusqueda}
            />
            <ClienteList
              clientes={clientesFiltrados}
              onEditar={editarCliente}
              onEliminar={eliminarCliente}
            />
          </div>
        </section>

        <ChecklistFrontend />
      </main>

      <Footer />
    </div>
  );
}

export default App;

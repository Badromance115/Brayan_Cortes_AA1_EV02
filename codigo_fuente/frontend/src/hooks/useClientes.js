import { useEffect, useMemo, useState } from 'react';
import { clientesIniciales } from '../data/clientesIniciales.js';

const STORAGE_KEY = 'clientes-aa4-ev03';

export function useClientes() {
  const [clientes, setClientes] = useState(() => {
    const clientesGuardados = localStorage.getItem(STORAGE_KEY);
    return clientesGuardados ? JSON.parse(clientesGuardados) : clientesIniciales;
  });

  const [clienteEditando, setClienteEditando] = useState(null);
  const [terminoBusqueda, setTerminoBusqueda] = useState('');
  const [mensaje, setMensaje] = useState({ tipo: '', texto: '' });

  // Se sincroniza el estado con localStorage para conservar datos al recargar.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(clientes));
  }, [clientes]);

  const clientesFiltrados = useMemo(() => {
    const busqueda = terminoBusqueda.toLowerCase().trim();

    if (!busqueda) {
      return clientes;
    }

    return clientes.filter((cliente) =>
      cliente.nombre.toLowerCase().includes(busqueda) ||
      cliente.correo.toLowerCase().includes(busqueda) ||
      cliente.telefono.includes(busqueda)
    );
  }, [clientes, terminoBusqueda]);

  function guardarCliente(cliente) {
    if (cliente.id) {
      setClientes((listaActual) =>
        listaActual.map((item) => (item.id === cliente.id ? cliente : item))
      );
      setClienteEditando(null);
      setMensaje({ tipo: 'exito', texto: 'Cliente actualizado correctamente.' });
      return;
    }

    const nuevoCliente = {
      ...cliente,
      id: crypto.randomUUID(),
    };

    setClientes((listaActual) => [nuevoCliente, ...listaActual]);
    setMensaje({ tipo: 'exito', texto: 'Cliente registrado correctamente.' });
  }

  function editarCliente(cliente) {
    setClienteEditando(cliente);
    setMensaje({ tipo: 'info', texto: 'Modo edición activado.' });
  }

  function eliminarCliente(id) {
    const confirmar = window.confirm('¿Desea eliminar este cliente?');

    if (!confirmar) {
      return;
    }

    setClientes((listaActual) => listaActual.filter((cliente) => cliente.id !== id));
    setMensaje({ tipo: 'exito', texto: 'Cliente eliminado correctamente.' });
  }

  function cancelarEdicion() {
    setClienteEditando(null);
    setMensaje({ tipo: 'info', texto: 'Edición cancelada.' });
  }

  return {
    clientesFiltrados,
    clienteEditando,
    terminoBusqueda,
    mensaje,
    setTerminoBusqueda,
    guardarCliente,
    editarCliente,
    eliminarCliente,
    cancelarEdicion,
    totalClientes: clientes.length,
  };
}

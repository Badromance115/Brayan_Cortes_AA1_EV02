function DashboardStats({ totalClientes }) {
  return (
    <section className="estadisticas" aria-label="Resumen del módulo">
      <article className="tarjeta-estadistica">
        <span>Total clientes</span>
        <strong>{totalClientes}</strong>
      </article>
      <article className="tarjeta-estadistica">
        <span>Frontend</span>
        <strong>React</strong>
      </article>
      <article className="tarjeta-estadistica">
        <span>Estado</span>
        <strong>Probado</strong>
      </article>
    </section>
  );
}

export default DashboardStats;

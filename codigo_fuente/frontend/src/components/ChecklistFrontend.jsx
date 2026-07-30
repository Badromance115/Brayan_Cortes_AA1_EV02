const items = [
  'Componentes React organizados y reutilizables',
  'Eventos onChange, onSubmit y onClick implementados',
  'Validaciones de campos obligatorios y formato de correo',
  'Estado administrado con useState y hook personalizado',
  'Código comentado y con nombres claros',
  'Diseño adaptable para escritorio y móvil',
];

function ChecklistFrontend() {
  return (
    <section className="panel checklist" aria-labelledby="lista-chequeo">
      <h2 id="lista-chequeo">Lista de chequeo del frontend</h2>
      <ul>
        {items.map((item) => (
          <li key={item}>✓ {item}</li>
        ))}
      </ul>
    </section>
  );
}

export default ChecklistFrontend;

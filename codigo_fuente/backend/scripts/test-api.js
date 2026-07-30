const BASE_URL = 'http://localhost:3000';

async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });

  const data = await response.json();
  console.log(`\n${options.method || 'GET'} ${path} -> ${response.status}`);
  console.log(JSON.stringify(data, null, 2));
}

async function run() {
  await request('/api/status');

  await request('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ usuario: `brayan${Date.now()}`, password: 'Clave123' })
  });

  await request('/api/clientes');

  await request('/api/clientes', {
    method: 'POST',
    body: JSON.stringify({
      nombre: 'Cliente Prueba',
      correo: `cliente${Date.now()}@example.com`,
      telefono: '3100000000',
      direccion: 'Bogota, Colombia',
      estado: 'activo'
    })
  });
}

run().catch(error => {
  console.error('Error probando la API:', error.message);
});

require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log('========================================');
  console.log('Servicio web GA7-220501096-AA5-EV03 iniciado');
  console.log(`URL base: http://localhost:${PORT}`);
  console.log('Modulo: Servicios web para proyecto formativo');
  console.log('========================================');
});

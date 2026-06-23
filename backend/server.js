// import 'dotenv/config';
// import app from './src/app.js';
// import { checkInfraConnections } from '#core/loaders/connections';

// const PORT = process.env.PORT || 3000;

// // Só sobe o servidor se toda a infraestrutura (PostgreSQL, MinIO, Redis) estiver OK
// checkInfraConnections()
//   .then(() => {
//     app.listen(PORT, () => {
//       console.log('===================================================');
//       console.log(`🚀 API do Portal SEDUC rodando na porta ${PORT}`);
//       console.log(`📚 Swagger: http://localhost:${PORT}/docs`);
//       console.log('===================================================');
//     });
//   })
//   .catch((error) => {
//     console.error('❌ Falha crítica de infraestrutura. O servidor não será iniciado.');
//     console.error(error.message);
//     process.exit(1);
//   });

import 'dotenv/config';
import app from './src/app.js'; 

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
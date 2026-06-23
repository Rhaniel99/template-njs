import express from 'express';
import initMiddlewares from './core/loaders/middlewares.js';
import setupSwagger from './core/docs/swagger.js';
import registerRoutes from './routes/index.js';
import { errorHandler } from '#middleware/errors/index.js';

const app = express();

// 1. Configurações Globais (CORS, Helmet, JSON)
initMiddlewares(app);

// 2. Documentação
setupSwagger(app);

// 3. Rotas
registerRoutes(app);

// 4. Tratamento de Erros
app.use(errorHandler);

export default app;
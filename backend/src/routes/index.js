import { Router } from 'express';
import authRoutes from '#modules/auth/auth.routes';
import usuarioRoutes from '#modules/usuario/usuario.routes';

const router = Router();

router.get('/health', (req, res) => {
  return res.json({
    success: true,
    message: 'API funcionando',
  });
});

export default function registerRoutes(app) {
  app.use(router);
  app.use('/api/auth', authRoutes);
  app.use('/api/usuario', usuarioRoutes);
}
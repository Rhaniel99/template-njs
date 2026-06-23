import * as service from './auth.service.js';
import { asyncHandler } from '#lib/errors';
import { cookieConfig } from '#config/redis';

export const login = asyncHandler(async (req, res) => {
  const { sessionId, usuario } = await service.login(req.body);

  res.cookie(cookieConfig.name, sessionId, cookieConfig.options);

  return res.json({ success: true, usuario });
});

export const logout = asyncHandler(async (req, res) => {
  const sessionId = req.cookies?.[cookieConfig.name];

  // Invalida a sessão no Redis
  await service.logout(sessionId);

  // Remove o cookie do browser
  res.clearCookie(cookieConfig.name, { path: '/' });

  return res.json({ success: true, message: 'Logout realizado com sucesso' });
});

export const me = asyncHandler(async (req, res) => {
  const data = await service.me(req.usuario.id_usuario);
  return res.json(data);
});
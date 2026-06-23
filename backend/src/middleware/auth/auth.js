import jwt from 'jsonwebtoken';
import { getRedisClient } from '#core/loaders/redis';
import { redisConfig, cookieConfig } from '#config/redis';

const JWT_SECRET = process.env.JWT_SECRET;

/**
 * Middleware de autenticação via cookie + sessão Redis.
 *
 * Fluxo:
 * 1. Lê o sessionId do cookie HttpOnly
 * 2. Busca o JWT associado no Redis (se não existir → sessão expirada/inválida)
 * 3. Verifica a assinatura e expiração do JWT
 * 4. Injeta req.usuario com os dados decodificados
 */
export default async function authMiddleware(req, res, next) {
  const sessionId = req.cookies?.[cookieConfig.name];

  if (!sessionId) {
    return res.status(401).json({ success: false, message: 'Não autenticado' });
  }

  // Busca o token no Redis
  const redis = getRedisClient();
  const chave = `${redisConfig.sessionPrefix}${sessionId}`;
  const token = await redis.get(chave);

  if (!token) {
    // Sessão não encontrada ou expirada — limpa o cookie órfão
    res.clearCookie(cookieConfig.name, { path: '/' });
    return res.status(401).json({ success: false, message: 'Sessão expirada ou inválida' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.usuario = decoded;

    // Renova o TTL a cada request autenticado (sliding session)
    await redis.expire(chave, redisConfig.sessionTTL);

    return next();
  } catch {
    // JWT inválido (adulterado) — remove a sessão do Redis e o cookie
    await redis.del(chave);
    res.clearCookie(cookieConfig.name, { path: '/' });
    return res.status(401).json({ success: false, message: 'Sessão inválida' });
  }
}
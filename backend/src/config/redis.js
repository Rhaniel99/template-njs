export const redisConfig = {
  host: process.env.REDIS_HOST || 'localhost',
  port: Number(process.env.REDIS_PORT) || 6379,
  password: process.env.REDIS_PASSWORD || undefined,
  sessionPrefix: 'session:',

  // TTL em segundos — igual ao tempo de vida da sessão (8h)
  sessionTTL: 8 * 60 * 60,
};

// Configurações do cookie HttpOnly enviado ao browser
export const cookieConfig = {
  name: process.env.COOKIE_NAME || 'sid',

  options: {
    httpOnly: true,                                    // Não acessível via JS no browser
    secure: process.env.NODE_ENV === 'production',    // HTTPS apenas em produção
    sameSite: process.env.NODE_ENV === 'production'   // CSRF protection
      ? 'strict'
      : 'lax',
    maxAge: 8 * 60 * 60 * 1000,                      // 8h em milissegundos
    path: '/',
  },
};
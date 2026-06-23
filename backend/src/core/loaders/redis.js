import Redis from 'ioredis';
import { redisConfig } from '#config/redis';

let client = null;

export function getRedisClient() {
  if (client) return client;

  client = new Redis({
    host: redisConfig.host,
    port: redisConfig.port,
    password: redisConfig.password,
    lazyConnect: true,          
    maxRetriesPerRequest: 3,
    retryStrategy: (times) => {
      const delay = Math.min(100 * 2 ** times, 3000);
      console.warn(`[Redis] Tentativa de reconexão #${times} em ${delay}ms`);
      return delay;
    },
  });

  client.on('connect', () => console.log('✅ Redis: Conexão estabelecida.'));
  client.on('error', (err) => console.error('[Redis] Erro de conexão:', err.message));

  return client;
}

// Usado no checkInfraConnections do loader de boot
export async function conectarRedis() {
  const redis = getRedisClient();
  await redis.connect();
  await redis.ping(); // Confirma que o servidor respondeu
}
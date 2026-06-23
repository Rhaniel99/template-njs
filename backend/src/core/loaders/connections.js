import sequelize from '#database/sequelize';
import { minioClient, BUCKET_NAME } from '#storage/minio';
import { conectarRedis } from './redis.js';

export async function checkInfraConnections() {
  console.log('⏳ Verificando infraestrutura (PostgreSQL, MinIO e Redis)...');

  // 1. Verifica PostgreSQL
  await sequelize.authenticate();
  console.log('✅ PostgreSQL: Conexão estabelecida.');

  // 2. Verifica MinIO
  const bucketExiste = await minioClient.bucketExists(BUCKET_NAME);
  if (!bucketExiste) {
    console.log(`⚠️  MinIO: Bucket '${BUCKET_NAME}' não existe. Criando...`);
    await minioClient.makeBucket(BUCKET_NAME, 'us-east-1');
  }
  console.log(`✅ MinIO: Bucket '${BUCKET_NAME}' pronto.`);

  // 3. Verifica Redis
  await conectarRedis();
  console.log('✅ Redis: Conexão estabelecida.');
}
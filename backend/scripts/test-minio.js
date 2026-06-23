import 'dotenv/config'; // Garante que as variáveis do .env sejam carregadas
import { minioClient, BUCKET_NAME } from '../src/core/storage/minio.js';

async function testConnection() {
  console.log('🔍 Iniciando teste de conexão com MinIO...');
  console.log(`📡 Endpoint: ${process.env.ENDPOINT}`);
  console.log(`📦 Bucket: ${BUCKET_NAME}`);

  try {
    // 1. Verificar se o bucket existe
    const exists = await minioClient.bucketExists(BUCKET_NAME);
    if (exists) {
      console.log(`✅ Bucket "${BUCKET_NAME}" encontrado.`);
    } else {
      console.log(`⚠️ Bucket "${BUCKET_NAME}" não existe. Tentando criar...`);
      await minioClient.makeBucket(BUCKET_NAME);
      console.log(`✅ Bucket "${BUCKET_NAME}" criado com sucesso.`);
    }

    // 2. Tentar um upload de teste (Buffer simples simulando imagem)
    console.log('📤 Fazendo upload de um arquivo de teste...');
    const testBuffer = Buffer.from('Teste de conexão MinIO Seduc');
    const fileName = `testes/conexao-${Date.now()}.txt`;
    
    await minioClient.putObject(BUCKET_NAME, fileName, testBuffer, testBuffer.length, {
      'Content-Type': 'text/plain',
    });
    console.log(`✅ Upload realizado: ${fileName}`);

    // 3. Listar arquivos no bucket
    console.log('📂 Listando arquivos no bucket:');
    const objectsStream = minioClient.listObjects(BUCKET_NAME, '', true);
    
    let count = 0;
    objectsStream.on('data', (obj) => {
      count++;
      console.log(`  - [${count}] ${obj.name} (${obj.size} bytes)`);
    });

    objectsStream.on('error', (err) => {
      throw err;
    });

    objectsStream.on('end', () => {
      console.log('\n✨ Teste finalizado com sucesso!');
      process.exit(0);
    });

  } catch (error) {
    console.error('\n❌ Erro ao conectar com o MinIO:');
    console.error(error.message);
    process.exit(1);
  }
}

testConnection();
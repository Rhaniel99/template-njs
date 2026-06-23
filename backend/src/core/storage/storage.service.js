import { minioClient, BUCKET_NAME } from './minio.js';
import { Client } from 'minio'; // Importamos o Client aqui também
import crypto from 'crypto';

// Fazemos o parse da URL pública que está no .env (ex: http://getag.local:9000)
const PUBLIC_URL = process.env.MINIO_PUBLIC_URL || `http://localhost:${process.env.MINIO_PORT}`;
const publicUrlObj = new URL(PUBLIC_URL);

// Criamos um "Cliente Exclusivo" só para assinar as URLs matematicamente.
// Como isso é offline, ele não vai dar erro de EHOSTUNREACH.
const signingClient = new Client({
  endPoint: publicUrlObj.hostname,
  port: parseInt(publicUrlObj.port) || undefined,
  useSSL: publicUrlObj.protocol === 'https:',
  accessKey: process.env.ACCESSKEY,
  secretKey: process.env.SECRETKEY,
});

export async function uploadParaMinio(file, pasta = 'geral') {
  if (!file) return null;

  const extensao = file.originalname.split('.').pop();
  const nomeArquivo = `${pasta}/${crypto.randomUUID()}.${extensao}`;

  // O upload continua usando o cliente interno (127.0.0.1) que é rápido e não falha
  await minioClient.putObject(
    BUCKET_NAME,
    nomeArquivo,
    file.buffer,
    file.size,
    { 'Content-Type': file.mimetype }
  );

  return nomeArquivo;
}

export async function gerarUrlPrivada(caminhoNoBanco, expiraEm = 3600) {
  if (!caminhoNoBanco) return null;
  if (caminhoNoBanco.startsWith('http')) return caminhoNoBanco;

  try {
    // Usamos o nosso Signing Client para gerar a URL nativamente com o host getag.local
    // Assim, não precisamos adulterar a URL manualmente depois e a assinatura bate 100%!
    const url = await signingClient.presignedGetObject(
      BUCKET_NAME, 
      caminhoNoBanco, 
      expiraEm
    );

    return url;
  } catch (err) {
    console.error('Erro ao gerar URL assinada:', err);
    return null;
  }
}
import { Client } from 'minio';
import { minioConfig } from '#config/storage'; 

function validarConfigMinio() {
  const { endPoint, useSSL, accessKey, secretKey, port } = minioConfig;
  const config = {
    endPoint,
    useSSL,
    accessKey,
    secretKey,
  };

  if (port !== undefined && port !== null && port !== '') {
    const parsedPort = Number(port);
    config.port = Number.isNaN(parsedPort) ? port : parsedPort;
  }

  return config;
}

export const minioClient = new Client(validarConfigMinio());

export const BUCKET_NAME = minioConfig.bucket;
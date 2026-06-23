export const minioConfig = {
  endPoint: process.env.ENDPOINT,
  port: Number(process.env.MINIO_PORT),
  useSSL: process.env.SSL === 'true',
  accessKey: process.env.ACCESSKEY,
  secretKey: process.env.SECRETKEY,
  bucket: process.env.BUCKET,
};


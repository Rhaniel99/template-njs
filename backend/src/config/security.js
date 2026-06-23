import helmet from 'helmet';

const CONFIG_CORS = process.env.CONFIG_CORS || '*';

export const helmetOptions = {
  contentSecurityPolicy: false,
  crossOriginOpenerPolicy: false, 
};

export const corsOptions = {
  origin: CONFIG_CORS === '*' ? true : CONFIG_CORS.split(','),
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  credentials: true,
  optionsSuccessStatus: 200
};
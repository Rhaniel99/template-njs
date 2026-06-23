import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import compression from 'compression';
import { corsOptions, helmetOptions } from '#config/security';

export default (app) => {
  const logFormat = process.env.LOG || 'dev';

  app.use(morgan(logFormat));
  app.use(compression());
  app.use(helmet(helmetOptions));
  app.use(cors(corsOptions));
  app.use(express.json());
  app.use(cookieParser());
};
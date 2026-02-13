import express, { type Express } from 'express';
import cors from 'cors';
import { routes } from '../api/routes/index.js';
import { errorHandler } from '../api/middleware/error-handler.js';

export function loadExpress(app: Express): void {
  app.use(cors());
  app.use(express.json());

  app.use('/api', routes);

  app.use(errorHandler);
}

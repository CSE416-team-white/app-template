import { type Express } from 'express';
import { loadExpress } from './express.js';
import { loadMongoose } from './mongoose.js';

export async function loadAll(app: Express): Promise<void> {
  await loadMongoose();
  loadExpress(app);
  console.log('All loaders finished');
}

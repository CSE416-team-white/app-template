import express from 'express';
import { config } from './config/index.js';
import { loadAll } from './loaders/index.js';

async function start() {
  const app = express();

  await loadAll(app);

  app.listen(config.port, () => {
    console.log(`Server running on http://localhost:${config.port}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

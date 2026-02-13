import mongoose from 'mongoose';
import { config } from '../config/index.js';

export async function loadMongoose(): Promise<void> {
  await mongoose.connect(config.mongodbUri);
  console.log('Connected to MongoDB');
}

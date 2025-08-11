import dotenv from 'dotenv';
dotenv.config();
import mongoose from 'mongoose';
import app from './app.js';
import logger from './utils/logger.js';

const PORT = process.env.PORT || 8080;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/workforcepro';

mongoose.set('strictQuery', true);
mongoose.connect(MONGODB_URI).then(() => {
  logger.info('MongoDB connected');
  app.listen(PORT, () => logger.info(`Server listening on port ${PORT}`));
}).catch((err) => {
  logger.error('Mongo connection error', err);
  process.exit(1);
});

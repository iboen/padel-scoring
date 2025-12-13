import cors from 'cors';
import express from 'express';
import authRoutes from './routes/authRoutes';

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.status(200).json({ status: 'ok', service: 'padel-backend', uptime: process.uptime() });
  });

  app.use('/auth', authRoutes);
  return app;
}

const app = createApp();
export default app;

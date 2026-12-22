import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import { createApp } from './app';

async function startE2eServer(): Promise<void> {
  process.env.NODE_ENV = 'test';
  process.env.JWT_SECRET = process.env.JWT_SECRET || 'eparnio-e2e-secret-key-at-least-32-chars!!';
  process.env.FRONTEND_URL = process.env.FRONTEND_URL || 'http://127.0.0.1:5174';
  delete process.env.REGISTRATION_INVITE_CODE;

  const port = Number(process.env.PORT) || 4100;
  const mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri());

  const app = createApp();
  const server = app.listen(port, '127.0.0.1', () => {
    // eslint-disable-next-line no-console
    console.log(`[e2e-backend] Listening on http://127.0.0.1:${port}`);
  });

  const shutdown = async () => {
    server.close();
    await mongoose.disconnect();
    await mongoServer.stop();
    process.exit(0);
  };

  process.on('SIGINT', () => void shutdown());
  process.on('SIGTERM', () => void shutdown());
}

void startE2eServer();

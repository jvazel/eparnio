import { createApp } from './app';
import { connectDB } from './config/db';
import { env } from './config/env';
import { logger } from './utils/logger';

async function bootstrap(): Promise<void> {
  await connectDB();
  logger.info('MongoDB connecté avec succès');

  const app = createApp();
  app.listen(env.PORT, () => {
    logger.info('Serveur Eparnio API démarré', { port: env.PORT });
  });
}

bootstrap().catch((error: unknown) => {
  logger.error('Échec du démarrage du serveur Eparnio', {
    errorMessage: error instanceof Error ? error.message : String(error)
  });
  process.exit(1);
});

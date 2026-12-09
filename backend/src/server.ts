import { createApp } from './app';
import { connectDB, disconnectDB } from './config/db';
import { env } from './config/env';
import { closeAllRealtimeClients } from './services/realtime.service';
import { logger } from './utils/logger';

async function bootstrap(): Promise<void> {
  await connectDB();
  logger.info('MongoDB connecté avec succès');

  const app = createApp();
  const server = app.listen(env.PORT, () => {
    logger.info('Serveur Eparnio API démarré', { port: env.PORT });
  });

  let isShuttingDown = false;
  const shutdown = (signal: NodeJS.Signals): void => {
    if (isShuttingDown) return;
    isShuttingDown = true;
    logger.info('Arrêt propre du serveur Eparnio demandé', { signal });

    closeAllRealtimeClients();

    const forceExitTimer = setTimeout(() => {
      logger.error('Timeout arrêt propre atteint, fermeture forcée');
      process.exit(1);
    }, 10_000);
    forceExitTimer.unref();

    server.close(async () => {
      try {
        await disconnectDB();
        logger.info('Serveur HTTP et connexion MongoDB fermés proprement');
        clearTimeout(forceExitTimer);
        process.exit(0);
      } catch (error: unknown) {
        logger.error('Erreur lors de la fermeture de MongoDB', {
          errorMessage: error instanceof Error ? error.message : String(error)
        });
        clearTimeout(forceExitTimer);
        process.exit(1);
      }
    });
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

bootstrap().catch((error: unknown) => {
  logger.error('Échec du démarrage du serveur Eparnio', {
    errorMessage: error instanceof Error ? error.message : String(error)
  });
  process.exit(1);
});

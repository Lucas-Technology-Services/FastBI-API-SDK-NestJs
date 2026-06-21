import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { Logger } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule, { logger: ['log', 'warn', 'error'] });

  app.enableCors();

  const port = process.env.PORT ?? 3001;
  await app.listen(port);

  logger.log(`FastBI SDK dev server running on http://localhost:${port}`);
  logger.log(`FastBI API target: ${process.env.FASTBI_BASE_URL}`);
}

bootstrap().catch((err) => {
  console.error('Failed to start dev server:', err);
  process.exit(1);
});

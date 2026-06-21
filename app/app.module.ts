import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { FastBIModule } from '../src';
import { HealthController } from './controllers/health.controller';
import { KPIsController } from './controllers/kpis.controller';
import {
  SchedulesController,
  RunsController,
  JobsController,
} from './controllers/reports.controller';
import { ConnectionsController } from './controllers/connections.controller';
import { AIController } from './controllers/ai.controller';
import { MCPController } from './controllers/mcp.controller';
import { StreamController } from './controllers/stream.controller';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    FastBIModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        baseUrl: config.getOrThrow<string>('FASTBI_BASE_URL'),
        clientId: config.getOrThrow<string>('FASTBI_CLIENT_ID'),
        secret: config.getOrThrow<string>('FASTBI_SECRET'),
        tokenRefreshMarginSeconds: 60,
        timeoutMs: 15_000,
      }),
    }),
  ],
  controllers: [
    HealthController,
    KPIsController,
    SchedulesController,
    RunsController,
    JobsController,
    ConnectionsController,
    AIController,
    MCPController,
    StreamController,
  ],
})
export class AppModule {}

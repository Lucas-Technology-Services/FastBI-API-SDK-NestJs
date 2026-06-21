/**
 * Example 09 — Async Module Configuration
 *
 * Shows how to configure FastBIModule using forRootAsync, which is the
 * recommended approach for production apps where credentials come from
 * a ConfigService, secrets manager, or environment variable at runtime.
 */

import { Module, Injectable } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import {
  FastBIModule,
  KPIsService,
  StreamService,
  StreamEvent,
  KPIStreamPayload,
} from '../src';

@Injectable()
class IntegrationDemo {
  constructor(
    private readonly kpis: KPIsService,
    private readonly stream: StreamService,
  ) {}

  async run() {
    // All SDK services are available once FastBIModule is imported.
    const page = await this.kpis.list({
      organization_name: 'my-org',
      limit: 5,
      offset: 0,
    });
    console.log(`Loaded ${page.data.length} KPIs from FastBI`);

    // Subscribe to live KPI changes
    const stop = await this.stream.subscribe<KPIStreamPayload>(
      ['kpi'],
      (event: StreamEvent<KPIStreamPayload>) => {
        console.log(`KPI ${event.payload.code}: ${event.payload.current_value}`);
      },
    );

    await new Promise((res) => setTimeout(res, 5_000));
    stop();
  }
}

/**
 * Production-style module: credentials loaded from ConfigService.
 * Replace ConfigModule with your own secret manager integration.
 */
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
        tokenRefreshMarginSeconds: 90,
        timeoutMs: 15_000,
      }),
    }),
  ],
  providers: [IntegrationDemo],
})
class AppModule {}

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  await app.get(IntegrationDemo).run();
  await app.close();
}

bootstrap().catch(console.error);

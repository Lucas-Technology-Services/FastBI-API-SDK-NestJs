/**
 * Example 04 — Real-time Streaming (SSE)
 *
 * Demonstrates Server-Sent Events for:
 *   - Multi-topic subscription (KPI + anomaly events)
 *   - Per-KPI subscription
 *   - Live metrics snapshot polling
 *   - Aggregation pipeline creation and streaming
 */

import { Module, Injectable, OnApplicationShutdown } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import {
  FastBIModule,
  StreamService,
  KPIStreamPayload,
  AnomalyPayload,
  StreamEvent,
} from '../src';

const ORG = 'acme-corp';

@Injectable()
class StreamingDemo implements OnApplicationShutdown {
  private cleanups: Array<() => void> = [];

  constructor(private readonly stream: StreamService) {}

  async run() {
    // 1. Check streaming health before subscribing
    const health = await this.stream.getHealth();
    console.log('Streaming health:', health.status, '| topics:', health.topics);

    // 2. Subscribe to KPI + anomaly events (multi-topic)
    const unsubAll = await this.stream.subscribe<KPIStreamPayload>(
      ['kpi', 'anomaly'],
      (event: StreamEvent<KPIStreamPayload>) => {
        if (event.type === 'kpi.updated') {
          const p = event.payload;
          console.log(
            `[KPI] ${p.code}: ${p.previous_value} → ${p.current_value}` +
              ` (deviation: ${p.deviation}, status: ${p.status})`,
          );
        } else if (event.type === 'anomaly.detected') {
          const p = event.payload as unknown as AnomalyPayload;
          console.warn(
            `[ANOMALY] ${p.metric_name}: expected ${p.expected_value}, ` +
              `got ${p.actual_value} (z-score: ${p.deviation_zscore.toFixed(2)})`,
          );
        }
      },
      (err) => console.error('SSE error:', err),
    );
    this.cleanups.push(unsubAll);

    // 3. Subscribe to a specific KPI by code
    const unsubKPI = await this.stream.subscribeToKPI<KPIStreamPayload>(
      'REVENUE_GROWTH_RATE',
      (event) => {
        console.log(`[KPI stream] REVENUE_GROWTH_RATE value: ${event.payload.current_value}`);
      },
    );
    this.cleanups.push(unsubKPI);

    // 4. Subscribe to anomalies scoped to one organization
    const unsubAnomalies = await this.stream.subscribeToAnomalies<AnomalyPayload>(
      ORG,
      (event) => {
        const p = event.payload;
        console.log(`[ORG ANOMALY] metric=${p.metric_name} confidence=${p.confidence}`);
      },
    );
    this.cleanups.push(unsubAnomalies);

    // 5. Create an aggregation pipeline (tumbling 60-second window over KPI values)
    const { pipeline_id } = await this.stream.createPipeline({
      name: 'kpi-60s-sum',
      source_topic: 'kpi',
      field: 'payload.current_value',
      aggregation: 'sum',
      window: { type: 'tumbling', size_seconds: 60 },
    });
    console.log('Pipeline created:', pipeline_id);

    // 6. Stream pipeline results
    const unsubPipeline = await this.stream.subscribeToPipeline(
      'kpi-60s-sum',
      (event) => {
        console.log(`[PIPELINE] 60s sum: ${JSON.stringify(event.payload)}`);
      },
    );
    this.cleanups.push(unsubPipeline);

    // 7. Take an instant metrics snapshot (REST, not SSE)
    const snapshot = await this.stream.getMetricsSnapshot();
    console.log(
      `[METRICS] ${snapshot.requests_per_minute} req/min | p95: ${snapshot.p95_latency_ms}ms`,
    );

    // Keep alive for 30 seconds to receive events, then shut down
    await new Promise((res) => setTimeout(res, 30_000));
  }

  onApplicationShutdown() {
    this.cleanups.forEach((fn) => fn());
  }
}

@Module({
  imports: [
    FastBIModule.forRoot({
      baseUrl: process.env.FASTBI_BASE_URL ?? 'http://localhost:3050',
      clientId: process.env.FASTBI_CLIENT_ID ?? '',
      secret: process.env.FASTBI_SECRET ?? '',
    }),
  ],
  providers: [StreamingDemo],
})
class AppModule {}

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  await app.get(StreamingDemo).run();
  await app.close();
}

bootstrap().catch(console.error);

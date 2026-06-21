import { DynamicModule, Global, Module, Provider } from '@nestjs/common';
import { FastBIConfig, FASTBI_CONFIG } from './fastbi.config';
import { AuthService } from './auth/auth.service';
import { FastBIClient } from './http/fastbi.client';
import { KPIsService } from './kpis/kpis.service';
import { SchedulesService } from './reports/schedules.service';
import { RunsService } from './reports/runs.service';
import { NarrativesService } from './reports/narratives.service';
import { JobsService } from './reports/jobs.service';
import { KnowledgeBaseService } from './reports/knowledge-base.service';
import { ArtifactsService } from './reports/artifacts.service';
import { ConnectionsService } from './connections/connections.service';
import { DashboardsService } from './dashboards/dashboards.service';
import { StreamService } from './stream/stream.service';
import { AnalyticsService } from './analytics/analytics.service';
import { AIService } from './ai/ai.service';
import { MCPService } from './mcp/mcp.service';
import { SalesService } from './sales/sales.service';
import { MLService } from './ml/ml.service';
import { AccountingService } from './accounting/accounting.service';

const SERVICES = [
  AuthService,
  FastBIClient,
  KPIsService,
  SchedulesService,
  RunsService,
  NarrativesService,
  JobsService,
  KnowledgeBaseService,
  ArtifactsService,
  ConnectionsService,
  DashboardsService,
  StreamService,
  AnalyticsService,
  AIService,
  MCPService,
  SalesService,
  MLService,
  AccountingService,
];

export interface FastBIAsyncOptions {
  useFactory: (...args: unknown[]) => FastBIConfig | Promise<FastBIConfig>;
  inject?: unknown[];
  imports?: unknown[];
}

@Global()
@Module({})
export class FastBIModule {
  static forRoot(config: FastBIConfig): DynamicModule {
    const configProvider: Provider = {
      provide: FASTBI_CONFIG,
      useValue: config,
    };
    return {
      module: FastBIModule,
      providers: [configProvider, ...SERVICES],
      exports: SERVICES,
    };
  }

  static forRootAsync(options: FastBIAsyncOptions): DynamicModule {
    const configProvider: Provider = {
      provide: FASTBI_CONFIG,
      useFactory: options.useFactory,
      inject: (options.inject as never[]) ?? [],
    };
    return {
      module: FastBIModule,
      imports: (options.imports as never[]) ?? [],
      providers: [configProvider, ...SERVICES],
      exports: SERVICES,
    };
  }
}

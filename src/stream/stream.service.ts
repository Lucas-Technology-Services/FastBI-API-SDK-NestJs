import { Injectable, Inject, Logger, OnModuleDestroy } from '@nestjs/common';
import EventSource from 'eventsource';
import { FastBIClient } from '../http/fastbi.client';
import { AuthService } from '../auth/auth.service';
import { FastBIConfig, FASTBI_CONFIG } from '../fastbi.config';
import { UUID } from '../common/types';
import {
  StreamTopic,
  StreamEvent,
  SSEEventHandler,
  SSEErrorHandler,
  CreatePipelineRequest,
  PipelineResult,
  TriggerAnomalyScanRequest,
  AnomalyDetectionResponse,
  StartReportJobRequest,
  ReportJobStatus,
  MetricsSnapshot,
  StreamHealthResponse,
} from './stream.types';

@Injectable()
export class StreamService implements OnModuleDestroy {
  private readonly logger = new Logger(StreamService.name);
  private readonly openConnections = new Set<EventSource>();

  constructor(
    private readonly client: FastBIClient,
    private readonly authService: AuthService,
    @Inject(FASTBI_CONFIG) private readonly config: FastBIConfig,
  ) {}

  // ─── SSE helpers ──────────────────────────────────────────────────────────

  private async openSSE(
    path: string,
    params?: Record<string, string>,
  ): Promise<EventSource> {
    const token = await this.authService.getToken();
    const url = new URL(
      path,
      this.config.baseUrl,
    );
    if (params) {
      Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
    }
    const es = new EventSource(url.toString(), {
      headers: { Authorization: `Bearer ${token}` },
    });
    this.openConnections.add(es);
    es.addEventListener('close', () => this.openConnections.delete(es));
    return es;
  }

  /**
   * Subscribe to real-time events.
   * Returns a cleanup function that closes the SSE connection.
   */
  async subscribe<T = Record<string, unknown>>(
    topics: StreamTopic[],
    handler: SSEEventHandler<T>,
    onError?: SSEErrorHandler,
  ): Promise<() => void> {
    const es = await this.openSSE('/api/v1/stream/events', {
      topics: topics.join(','),
    });

    es.onmessage = (msg) => {
      try {
        const event = JSON.parse(msg.data) as StreamEvent<T>;
        handler(event);
      } catch {
        this.logger.warn('Failed to parse SSE message');
      }
    };

    if (onError) {
      es.onerror = onError;
    } else {
      es.onerror = () => this.logger.error('SSE connection error');
    }

    return () => {
      es.close();
      this.openConnections.delete(es);
    };
  }

  /** Subscribe to a single KPI by code. */
  async subscribeToKPI<T = Record<string, unknown>>(
    code: string,
    handler: SSEEventHandler<T>,
  ): Promise<() => void> {
    const es = await this.openSSE(`/api/v1/stream/kpis/${encodeURIComponent(code)}`);
    es.onmessage = (msg) => {
      try {
        handler(JSON.parse(msg.data) as StreamEvent<T>);
      } catch {
        this.logger.warn('Failed to parse KPI SSE message');
      }
    };
    return () => {
      es.close();
      this.openConnections.delete(es);
    };
  }

  /** Stream anomalies for a specific organization. */
  async subscribeToAnomalies<T = Record<string, unknown>>(
    organization_name: string,
    handler: SSEEventHandler<T>,
  ): Promise<() => void> {
    const es = await this.openSSE(
      `/api/v1/stream/anomalies/${encodeURIComponent(organization_name)}`,
    );
    es.onmessage = (msg) => {
      try {
        handler(JSON.parse(msg.data) as StreamEvent<T>);
      } catch {
        this.logger.warn('Failed to parse anomaly SSE message');
      }
    };
    return () => {
      es.close();
      this.openConnections.delete(es);
    };
  }

  /** Stream report generation progress for a job. */
  async subscribeToReportJob<T = Record<string, unknown>>(
    job_id: UUID,
    handler: SSEEventHandler<T>,
  ): Promise<() => void> {
    const es = await this.openSSE(`/api/v1/stream/reports/${job_id}`);
    es.onmessage = (msg) => {
      try {
        handler(JSON.parse(msg.data) as StreamEvent<T>);
      } catch {
        this.logger.warn('Failed to parse report SSE message');
      }
    };
    return () => {
      es.close();
      this.openConnections.delete(es);
    };
  }

  /** Stream run state transitions. */
  async subscribeToRunState<T = Record<string, unknown>>(
    created_at: string,
    handler: SSEEventHandler<T>,
  ): Promise<() => void> {
    const es = await this.openSSE(
      `/api/v1/stream/reports/runs/${encodeURIComponent(created_at)}`,
    );
    es.onmessage = (msg) => {
      try {
        handler(JSON.parse(msg.data) as StreamEvent<T>);
      } catch {
        this.logger.warn('Failed to parse run state SSE message');
      }
    };
    return () => {
      es.close();
      this.openConnections.delete(es);
    };
  }

  /** Stream live pipeline aggregation results. */
  async subscribeToPipeline<T = Record<string, unknown>>(
    pipeline_name: string,
    handler: SSEEventHandler<T>,
  ): Promise<() => void> {
    const es = await this.openSSE(
      `/api/v1/stream/pipelines/${encodeURIComponent(pipeline_name)}`,
    );
    es.onmessage = (msg) => {
      try {
        handler(JSON.parse(msg.data) as StreamEvent<T>);
      } catch {
        this.logger.warn('Failed to parse pipeline SSE message');
      }
    };
    return () => {
      es.close();
      this.openConnections.delete(es);
    };
  }

  // ─── REST operations ──────────────────────────────────────────────────────

  async getHealth(): Promise<StreamHealthResponse> {
    const res = await this.client.get<StreamHealthResponse>('/api/v1/stream/health');
    return res.data;
  }

  async triggerAnomalyScan(
    dto: TriggerAnomalyScanRequest,
  ): Promise<AnomalyDetectionResponse> {
    const res = await this.client.post<AnomalyDetectionResponse>(
      '/api/v1/stream/anomalies/trigger',
      dto,
    );
    return res.data;
  }

  async createPipeline(
    dto: CreatePipelineRequest,
  ): Promise<{ pipeline_id: string; message: string }> {
    const res = await this.client.post<{ pipeline_id: string; message: string }>(
      '/api/v1/stream/pipelines',
      dto,
    );
    return res.data;
  }

  async listPipelines(): Promise<{ name: string; source_topic: string }[]> {
    const res = await this.client.get<{ name: string; source_topic: string }[]>(
      '/api/v1/stream/pipelines',
    );
    return res.data;
  }

  async getPipelineResult(name: string): Promise<PipelineResult> {
    const res = await this.client.get<PipelineResult>(
      `/api/v1/stream/pipelines/${encodeURIComponent(name)}/result`,
    );
    return res.data;
  }

  async stopPipeline(name: string): Promise<void> {
    await this.client.delete(
      `/api/v1/stream/pipelines/${encodeURIComponent(name)}`,
    );
  }

  async getMetricsSnapshot(): Promise<MetricsSnapshot> {
    const res = await this.client.get<MetricsSnapshot>(
      '/api/v1/stream/metrics/snapshot',
    );
    return res.data;
  }

  async startReportJob(
    dto: StartReportJobRequest,
  ): Promise<{ job_id: UUID }> {
    const res = await this.client.post<{ job_id: UUID }>(
      '/api/v1/stream/reports/generate',
      dto,
    );
    return res.data;
  }

  async getReportJobStatus(job_id: UUID): Promise<ReportJobStatus> {
    const res = await this.client.get<ReportJobStatus>(
      `/api/v1/stream/reports/${job_id}/status`,
    );
    return res.data;
  }

  onModuleDestroy(): void {
    this.openConnections.forEach((es) => es.close());
    this.openConnections.clear();
  }
}

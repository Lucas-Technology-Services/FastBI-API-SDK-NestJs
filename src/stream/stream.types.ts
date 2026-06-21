import { RFC3339, UUID } from '../common/types';

export type StreamTopic =
  | '*'
  | 'kpi'
  | 'anomaly'
  | 'metrics'
  | 'pipeline'
  | 'report';

export type StreamEventType =
  | 'kpi.created'
  | 'kpi.updated'
  | 'anomaly.detected'
  | 'pipeline.result'
  | 'report.progress'
  | 'report.completed'
  | 'metric.tick';

export interface StreamEvent<T = Record<string, unknown>> {
  id: string;
  topic: StreamTopic;
  type: StreamEventType;
  payload: T;
  timestamp: RFC3339;
  tenant_id?: string;
}

export interface KPIStreamPayload {
  kpi_id: UUID;
  code: string;
  current_value: number;
  previous_value: number;
  deviation: number;
  status: 'green' | 'yellow' | 'red';
  organization_id: UUID;
}

export interface AnomalyPayload {
  organization_id: UUID;
  metric_name: string;
  dimension_name?: string;
  dimension_value?: string;
  expected_value: number;
  actual_value: number;
  deviation_zscore: number;
  anomaly_method: 'zscore' | 'iqr' | 'moving_average';
  confidence: number;
  detected_at: RFC3339;
}

export interface ReportProgressPayload {
  job_id: UUID;
  progress: number;
  message: string;
  stage: string;
  timestamp: RFC3339;
}

export interface ReportCompletedPayload {
  job_id: UUID;
  progress: 100;
  result: Record<string, unknown>;
  timestamp: RFC3339;
}

export interface MetricsSnapshot {
  requests_per_minute: number;
  error_rate: number;
  p50_latency_ms: number;
  p95_latency_ms: number;
  p99_latency_ms: number;
  status_codes: Record<string, number>;
  top_paths: { path: string; count: number }[];
  active_connections: number;
  timestamp: RFC3339;
}

export interface CreatePipelineRequest {
  name?: string;
  source_topic: string;
  field: string;
  aggregation: 'sum' | 'avg' | 'count' | 'min' | 'max';
  window: {
    type: 'tumbling' | 'sliding';
    size_seconds: number;
    step_seconds?: number;
  };
}

export interface PipelineResult {
  pipeline_id: string;
  window_start: RFC3339;
  window_end: RFC3339;
  value: number;
  count: number;
  computed_at: RFC3339;
}

export interface TriggerAnomalyScanRequest {
  org_id: UUID;
  values: number[];
  threshold?: number;
}

export interface AnomalyDetectionResponse {
  organization_id: UUID;
  anomalies: {
    method: string;
    detected: boolean;
    confidence: number;
    zscore?: number;
  }[];
  timestamp: RFC3339;
}

export interface StartReportJobRequest {
  organization_name: string;
  schedule_name?: string;
  template_name?: string;
}

export interface ReportJobStatus {
  job_id: UUID;
  status: string;
  progress: number;
  stage: string;
  updated_at: RFC3339;
}

export interface StreamHealthResponse {
  status: 'ok' | 'degraded';
  active_connections: number;
  topics: string[];
}

export type SSEEventHandler<T = Record<string, unknown>> = (
  event: StreamEvent<T>,
) => void;

export type SSEErrorHandler = (error: Event) => void;

// Module
export { FastBIModule } from './fastbi.module';
export type { FastBIAsyncOptions } from './fastbi.module';
export { FASTBI_CONFIG } from './fastbi.config';
export type { FastBIConfig } from './fastbi.config';

// Common
export type { PaginatedResponse, ErrorResponse, PaginationParams, RFC3339, UUID } from './common/types';

// Auth
export { AuthService } from './auth/auth.service';
export type {
  GenerateTokenRequest,
  TokenResponse,
  ValidateTokenRequest,
  ValidateTokenResponse,
} from './auth/auth.types';

// HTTP Client
export { FastBIClient } from './http/fastbi.client';

// KPIs
export { KPIsService } from './kpis/kpis.service';
export type {
  CreateKPIRequest,
  UpdateKPIRequest,
  KPI,
  KPIHistoryEntry,
  ListKPIsParams,
  KPICategory,
  KPIUnit,
  KPIStatus,
  AggregationType,
  ComparisonOperator,
  AlertSeverity,
  ReportingPeriod,
} from './kpis/kpis.types';

// Reports
export { SchedulesService } from './reports/schedules.service';
export { RunsService } from './reports/runs.service';
export { NarrativesService } from './reports/narratives.service';
export { JobsService } from './reports/jobs.service';
export { KnowledgeBaseService } from './reports/knowledge-base.service';
export { ArtifactsService } from './reports/artifacts.service';
export type {
  CreateScheduleRequest,
  UpdateScheduleRequest,
  ReportSchedule,
  ListSchedulesParams,
  Cadence,
  ExportFormat,
  Language,
  CreateRunRequest,
  TransitionRequest,
  ReportRun,
  RunStatus,
  StageEntry,
  ListRunsParams,
  ReportJob,
  JobStatus,
  JobMetrics,
  ListJobsParams,
  GenerateNarrativeRequest,
  NarrativeSectionRequest,
  NarrativeResult,
  NarrativeSection,
  SectionType,
  Claim,
  ApproveReviewRequest,
  RejectReviewRequest,
  OverrideSectionRequest,
  ReportReview,
  ReviewStatus,
  SectionOverride,
  ReviewDetails,
  KnowledgeBaseParams,
  KnowledgeBaseSource,
  ArtifactInfo,
  ArtifactFormat,
} from './reports/reports.types';

// Connections
export { ConnectionsService } from './connections/connections.service';
export type {
  RegisterConnectionRequest,
  Connection,
  ConnectionStats,
  ExecuteQueryRequest,
  QueryResponse,
  BatchExecuteRequest,
  BatchExecuteResponse,
  SaveQueryRequest,
  SavedQuery,
  ListConnectionsParams,
  DatabaseType,
} from './connections/connections.types';

// Dashboards
export { DashboardsService } from './dashboards/dashboards.service';
export type {
  CreateTemplateRequest,
  DashboardTemplate,
  ListTemplatesParams,
  CreateDashboardRequest,
  Dashboard,
  ListDashboardsParams,
  AddWidgetRequest,
  UpdateWidgetRequest,
  DashboardWidget,
  WidgetType,
} from './dashboards/dashboards.types';

// Streaming
export { StreamService } from './stream/stream.service';
export type {
  StreamTopic,
  StreamEventType,
  StreamEvent,
  KPIStreamPayload,
  AnomalyPayload,
  ReportProgressPayload,
  ReportCompletedPayload,
  MetricsSnapshot,
  CreatePipelineRequest,
  PipelineResult,
  TriggerAnomalyScanRequest,
  AnomalyDetectionResponse,
  StartReportJobRequest,
  ReportJobStatus,
  StreamHealthResponse,
  SSEEventHandler,
  SSEErrorHandler,
} from './stream/stream.types';

// Analytics
export { AnalyticsService } from './analytics/analytics.service';
export type {
  AnalyticsParams,
  RevenueInsights,
  ProductMixRequest,
  ForecastRequest,
} from './analytics/analytics.service';

// AI
export { AIService } from './ai/ai.service';
export type { AIParams } from './ai/ai.service';

// MCP (Multi-Agent Coordinator)
export { MCPService } from './mcp/mcp.service';
export type {
  MCPAnalyticsRequest,
  MCPExecuteGoalRequest,
  MCPRouteQueryRequest,
  MCPSkillMatch,
  MCPRebuildResponse,
} from './mcp/mcp.service';

// Sales
export { SalesService } from './sales/sales.service';
export type {
  SalesAskRequest,
  SalesContextRequest,
  SalesPredictRequest,
} from './sales/sales.service';

// Machine Learning
export { MLService } from './ml/ml.service';
export type {
  TrainModelRequest,
  PredictRequest,
  BatchPredictRequest,
  ModelInfo,
} from './ml/ml.service';

// Accounting
export { AccountingService } from './accounting/accounting.service';
export type {
  CreateAccountingTemplateRequest,
  AccountingTemplate,
  CreateWorkflowRequest,
  AccountingWorkflow,
  ComplianceCalendarEntry,
} from './accounting/accounting.service';

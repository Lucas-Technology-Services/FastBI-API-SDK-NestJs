import { PaginationParams, UUID, RFC3339 } from '../common/types';


export type ExportFormat = 'pdf' | 'xlsx' | 'csv';
export type Language = 'en' | 'pt-BR';
export type Cadence = 'daily' | 'weekly' | 'monthly' | 'quarterly';

export interface CreateScheduleRequest {
  organization_name: string;
  name: string;
  template_name?: string;
  cron_expression?: string;
  cadence?: Cadence;
  timezone: string;
  export_format?: ExportFormat;
  language?: Language;
  distribution_list_id?: UUID;
  is_active?: boolean;
}

export interface UpdateScheduleRequest {
  organization_name: string;
  name?: string;
  cron_expression?: string;
  cadence?: Cadence;
  timezone?: string;
  export_format?: ExportFormat;
  language?: Language;
  is_active?: boolean;
}

export interface ReportSchedule {
  id: UUID;
  organization_id: UUID;
  name: string;
  cron_expression: string;
  timezone: string;
  export_format: ExportFormat;
  language: Language;
  is_active: boolean;
  next_run_at: RFC3339;
  last_run_at?: RFC3339;
  created_at: RFC3339;
  updated_at: RFC3339;
}

export interface ListSchedulesParams extends PaginationParams {
  organization_name: string;
  is_active?: boolean;
}


export type RunStatus =
  | 'scheduled'
  | 'queued'
  | 'generating'
  | 'review_pending'
  | 'approved'
  | 'formatting'
  | 'exporting'
  | 'distributing'
  | 'delivered'
  | 'failed'
  | 'retrying'
  | 'dead_lettered';

export interface CreateRunRequest {
  organization_name: string;
  schedule_name?: string;
  job_created_at?: RFC3339;
  metadata?: Record<string, unknown>;
}

export interface TransitionRequest {
  to_status: RunStatus;
  metadata?: Record<string, unknown>;
  error_details?: string;
}

export interface StageEntry {
  id: UUID;
  run_id: UUID;
  status: RunStatus;
  entered_at: RFC3339;
  exited_at?: RFC3339;
  duration_ms?: number;
  metadata?: Record<string, unknown>;
}

export interface ReportRun {
  id: UUID;
  organization_id: UUID;
  schedule_id?: UUID;
  job_id?: UUID;
  status: RunStatus;
  current_stage: RunStatus;
  stage_started_at?: RFC3339;
  stage_metadata?: Record<string, unknown>;
  stage_timeline: StageEntry[];
  created_at: RFC3339;
  delivered_at?: RFC3339;
  error_details?: string;
}

export interface ListRunsParams extends PaginationParams {
  organization_name: string;
  status?: RunStatus;
}


export type JobStatus =
  | 'queued'
  | 'processing'
  | 'completed'
  | 'failed'
  | 'retrying'
  | 'dead_lettered';

export interface ReportJob {
  id: UUID;
  status: JobStatus;
  priority: number;
  created_at: RFC3339;
  updated_at: RFC3339;
  error_details?: string;
}

export interface JobMetrics {
  queue_depth: number;
  dead_letter_count: number;
  processing_count: number;
  failed_last_hour: number;
}

export interface ListJobsParams extends PaginationParams {
  status?: JobStatus;
}


export type SectionType =
  | 'revenue'
  | 'kpi'
  | 'trend'
  | 'anomaly'
  | 'executive'
  | 'summary';

export interface NarrativeSectionRequest {
  section_id: string;
  title: string;
  query_hint?: string;
  section_type: SectionType;
}

export interface GenerateNarrativeRequest {
  run_id: UUID;
  organization_name: string;
  sections: NarrativeSectionRequest[];
  top_k: number;
  lookback_days: number;
}

export interface Claim {
  text: string;
  source_ref: string;
  value?: number;
  verified: boolean;
  confidence: number;
}

export interface NarrativeSection {
  section_id: string;
  section_title: string;
  text: string;
  citations: Claim[];
  data_integrity_score: number;
  is_flagged: boolean;
  flag_reason?: string;
}

export interface NarrativeResult {
  run_id: UUID;
  organization_name: string;
  sections: NarrativeSection[];
  overall_integrity_score: number;
  flagged_count: number;
  generated_at: RFC3339;
}


export type ReviewStatus = 'pending' | 'approved' | 'rejected' | 'overridden';

export interface ApproveReviewRequest {
  organization_name: string;
  reviewer_email: string;
  comments?: string;
}

export interface RejectReviewRequest {
  organization_name: string;
  reviewer_email: string;
  comments: string;
}

export interface OverrideSectionRequest {
  organization_name: string;
  override_by_email: string;
  override_text: string;
  override_reason?: string;
}

export interface ReportReview {
  id: UUID;
  run_id: UUID;
  organization_id: UUID;
  reviewer_id: UUID;
  status: ReviewStatus;
  reviewed_at?: RFC3339;
  comments?: string;
  created_at: RFC3339;
}

export interface SectionOverride {
  id: UUID;
  run_id: UUID;
  organization_id: UUID;
  section_id: string;
  original_text: string;
  override_text: string;
  override_by: UUID;
  override_reason?: string;
  overridden_at: RFC3339;
}

export interface ReviewDetails {
  run_id: UUID;
  run_status: RunStatus;
  sections: NarrativeSection[];
  review?: ReportReview;
  overrides: SectionOverride[];
}


export interface KnowledgeBaseParams {
  organization_name: string;
  report_type?: string;
  top_k?: number;
}

export interface KnowledgeBaseSource {
  source_id: string;
  report_type: string;
  indexed_at: RFC3339;
  document_count: number;
}


export type ArtifactFormat = 'excel' | 'csv' | 'pdf';

export interface ArtifactInfo {
  run_id: UUID;
  format: ArtifactFormat;
  file_size_bytes: number;
  generated_at: RFC3339;
  download_url: string;
}

import { PaginationParams, UUID, RFC3339 } from '../common/types';

export type KPICategory = 'revenue' | 'margin' | 'growth' | 'efficiency';
export type KPIUnit = 'currency' | 'percentage' | 'count' | 'rate';
export type AggregationType = 'sum' | 'avg' | 'max' | 'min' | 'last';
export type ComparisonOperator = 'gt' | 'lt' | 'eq' | 'gte' | 'lte';
export type AlertSeverity = 'low' | 'medium' | 'high' | 'critical';
export type ReportingPeriod = 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly';
export type KPIStatus = 'green' | 'yellow' | 'red';

export interface CreateKPIRequest {
  organization_name: string;
  code: string;
  name: string;
  description: string;
  category: KPICategory;
  unit: KPIUnit;
  aggregation: AggregationType;
  target_value?: number;
  target_min?: number;
  target_max?: number;
  comparison_operator: ComparisonOperator;
  alert_threshold?: number;
  alert_enabled: boolean;
  alert_severity?: AlertSeverity;
  calculation_query?: string;
  calculation_schema?: Record<string, unknown>;
  depends_on?: string[];
  reporting_period: ReportingPeriod;
  lookback_days: number;
  applicable_regions?: string[];
  applicable_departments?: string[];
  applicable_business_units?: string[];
  required_roles?: string[];
  view_permissions?: Record<string, unknown>;
}

export interface UpdateKPIRequest {
  name?: string;
  description?: string;
  target_value?: number;
  alert_threshold?: number;
  alert_enabled?: boolean;
}

export interface KPI {
  id: UUID;
  organization_id: UUID;
  code: string;
  name: string;
  description: string;
  category: KPICategory;
  unit: KPIUnit;
  aggregation: AggregationType;
  target_value?: number;
  current_value?: number;
  deviation?: number;
  status: KPIStatus;
  last_updated_at: RFC3339;
  created_at: RFC3339;
  created_by: UUID;
}

export interface KPIHistoryEntry {
  version: number;
  changed_at: RFC3339;
  changed_by: UUID;
  changes: Record<string, { from: unknown; to: unknown }>;
}

export interface ListKPIsParams extends PaginationParams {
  organization_name: string;
}

import { PaginationParams, UUID, RFC3339 } from '../common/types';

export type WidgetType =
  | 'kpi_card'
  | 'bar_chart'
  | 'line_chart'
  | 'pie_chart'
  | 'table'
  | 'gauge'
  | 'heatmap'
  | 'text';

export interface WidgetPosition {
  x: number;
  y: number;
}

export interface WidgetSize {
  w: number;
  h: number;
}

export interface TemplateWidgetRequest {
  widget_type: WidgetType;
  title: string;
  position: WidgetPosition;
  size: WidgetSize;
  config?: Record<string, unknown>;
}

export interface CreateTemplateRequest {
  name: string;
  category?: string;
  description?: string;
  layout?: { columns: number; row_height: number };
  widgets?: TemplateWidgetRequest[];
  tags?: string[];
  thumbnail_url?: string;
}

export interface DashboardTemplate {
  id: UUID;
  name: string;
  category: string;
  description?: string;
  layout: Record<string, unknown>;
  widgets: Record<string, unknown>[];
  tags: string[];
  is_active: boolean;
  created_by: UUID;
  created_at: RFC3339;
  updated_at: RFC3339;
}

export interface ListTemplatesParams extends PaginationParams {
  category?: string;
  tag?: string;
  is_active?: boolean;
}

export interface CreateDashboardRequest {
  organization_name: string;
  name: string;
  description?: string;
  template_id?: UUID;
  is_default?: boolean;
  layout?: Record<string, unknown>;
}

export interface Dashboard {
  id: UUID;
  organization_id: UUID;
  name: string;
  slug: string;
  description?: string;
  layout: Record<string, unknown>;
  is_default: boolean;
  is_active: boolean;
  created_at: RFC3339;
  updated_at: RFC3339;
}

export interface ListDashboardsParams extends PaginationParams {
  organization_name: string;
}

export interface AddWidgetRequest {
  organization_name: string;
  widget_type: WidgetType;
  title: string;
  kpi_id?: UUID;
  config?: Record<string, unknown>;
  position: WidgetPosition;
  size: WidgetSize;
  refresh_interval?: number;
}

export interface UpdateWidgetRequest extends Partial<AddWidgetRequest> {
  organization_name: string;
}

export interface DashboardWidget {
  id: UUID;
  dashboard_id: UUID;
  organization_id: UUID;
  widget_type: WidgetType;
  title: string;
  kpi_id?: UUID;
  config: Record<string, unknown>;
  position: WidgetPosition;
  size: WidgetSize;
  refresh_interval: number;
  is_visible: boolean;
  sort_order: number;
  created_at: RFC3339;
  updated_at: RFC3339;
}

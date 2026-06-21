import { Injectable } from '@nestjs/common';
import { FastBIClient } from '../http/fastbi.client';
import { PaginatedResponse } from '../common/types';
import {
  CreateTemplateRequest,
  DashboardTemplate,
  ListTemplatesParams,
  CreateDashboardRequest,
  Dashboard,
  ListDashboardsParams,
  AddWidgetRequest,
  UpdateWidgetRequest,
  DashboardWidget,
} from './dashboards.types';

@Injectable()
export class DashboardsService {
  constructor(private readonly client: FastBIClient) {}

  
  async createTemplate(dto: CreateTemplateRequest): Promise<DashboardTemplate> {
    const res = await this.client.post<DashboardTemplate>(
      '/api/v1/dashboards/templates',
      dto,
    );
    return res.data;
  }

  async listTemplates(
    params: ListTemplatesParams,
  ): Promise<PaginatedResponse<DashboardTemplate>> {
    const res = await this.client.get<PaginatedResponse<DashboardTemplate>>(
      '/api/v1/dashboards/templates',
      { params },
    );
    return res.data;
  }

  async getTemplate(name: string): Promise<DashboardTemplate> {
    const res = await this.client.get<DashboardTemplate>(
      `/api/v1/dashboards/templates/${encodeURIComponent(name)}`,
    );
    return res.data;
  }

  async updateTemplate(
    name: string,
    dto: Partial<CreateTemplateRequest>,
  ): Promise<DashboardTemplate> {
    const res = await this.client.put<DashboardTemplate>(
      `/api/v1/dashboards/templates/${encodeURIComponent(name)}`,
      dto,
    );
    return res.data;
  }

  async deactivateTemplate(name: string): Promise<void> {
    await this.client.delete(
      `/api/v1/dashboards/templates/${encodeURIComponent(name)}`,
    );
  }

  
  async create(dto: CreateDashboardRequest): Promise<Dashboard> {
    const res = await this.client.post<Dashboard>('/api/v1/dashboards', dto);
    return res.data;
  }

  async list(
    params: ListDashboardsParams,
  ): Promise<PaginatedResponse<Dashboard>> {
    const res = await this.client.get<PaginatedResponse<Dashboard>>(
      '/api/v1/dashboards',
      { params },
    );
    return res.data;
  }

  async getBySlug(
    slug: string,
    organization_name: string,
  ): Promise<Dashboard> {
    const res = await this.client.get<Dashboard>(
      `/api/v1/dashboards/${encodeURIComponent(slug)}`,
      { params: { organization_name } },
    );
    return res.data;
  }

  async update(
    slug: string,
    dto: Partial<CreateDashboardRequest>,
  ): Promise<Dashboard> {
    const res = await this.client.put<Dashboard>(
      `/api/v1/dashboards/${encodeURIComponent(slug)}`,
      dto,
    );
    return res.data;
  }

  async delete(slug: string, organization_name: string): Promise<void> {
    await this.client.delete(
      `/api/v1/dashboards/${encodeURIComponent(slug)}`,
      { params: { organization_name } },
    );
  }

  
  async addWidget(
    dashboard_slug: string,
    dto: AddWidgetRequest,
  ): Promise<DashboardWidget> {
    const res = await this.client.post<DashboardWidget>(
      `/api/v1/dashboards/${encodeURIComponent(dashboard_slug)}/widgets`,
      dto,
    );
    return res.data;
  }

  async listWidgets(
    dashboard_slug: string,
    organization_name: string,
  ): Promise<DashboardWidget[]> {
    const res = await this.client.get<DashboardWidget[]>(
      `/api/v1/dashboards/${encodeURIComponent(dashboard_slug)}/widgets`,
      { params: { organization_name } },
    );
    return res.data;
  }

  async updateWidget(
    dashboard_slug: string,
    widget_title: string,
    dto: UpdateWidgetRequest,
  ): Promise<DashboardWidget> {
    const res = await this.client.put<DashboardWidget>(
      `/api/v1/dashboards/${encodeURIComponent(dashboard_slug)}/widgets/${encodeURIComponent(widget_title)}`,
      dto,
    );
    return res.data;
  }

  async removeWidget(
    dashboard_slug: string,
    widget_title: string,
    organization_name: string,
  ): Promise<void> {
    await this.client.delete(
      `/api/v1/dashboards/${encodeURIComponent(dashboard_slug)}/widgets/${encodeURIComponent(widget_title)}`,
      { params: { organization_name } },
    );
  }
}

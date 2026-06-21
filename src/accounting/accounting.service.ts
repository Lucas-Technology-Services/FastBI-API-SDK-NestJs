import { Injectable } from '@nestjs/common';
import { FastBIClient } from '../http/fastbi.client';
import { RFC3339, UUID } from '../common/types';

export interface CreateAccountingTemplateRequest {
  name: string;
  category: string;
  structure: Record<string, unknown>;
  tax_regime?: string;
  fiscal_period?: 'monthly' | 'quarterly' | 'yearly';
  regulatory_body?: string;
}

export interface AccountingTemplate {
  id: UUID;
  name: string;
  category: string;
  structure: Record<string, unknown>;
  tax_regime?: string;
  fiscal_period?: string;
  regulatory_body?: string;
  created_at: RFC3339;
  updated_at: RFC3339;
}

export interface CreateWorkflowRequest {
  template_name: string;
  template_category: string;
  fiscal_year: number;
  fiscal_period?: string;
  name?: string;
  customization?: Record<string, unknown>;
}

export interface AccountingWorkflow {
  id: UUID;
  name: string;
  template_id: UUID;
  fiscal_year: number;
  fiscal_period?: string;
  status: string;
  created_at: RFC3339;
  updated_at: RFC3339;
}

export interface ComplianceCalendarEntry {
  obligation: string;
  due_date: RFC3339;
  status: 'pending' | 'completed' | 'overdue';
}

@Injectable()
export class AccountingService {
  constructor(private readonly client: FastBIClient) {}

  async createTemplate(
    dto: CreateAccountingTemplateRequest,
  ): Promise<AccountingTemplate> {
    const res = await this.client.post<AccountingTemplate>(
      '/api/v1/accounting/templates',
      dto,
    );
    return res.data;
  }

  async listTemplates(): Promise<AccountingTemplate[]> {
    const res = await this.client.get<AccountingTemplate[]>(
      '/api/v1/accounting/templates',
    );
    return res.data;
  }

  async listTemplatesByCategory(
    category: string,
  ): Promise<AccountingTemplate[]> {
    const res = await this.client.get<AccountingTemplate[]>(
      `/api/v1/accounting/templates/category/${encodeURIComponent(category)}`,
    );
    return res.data;
  }

  async listTemplatesByTaxRegime(
    tax_regime: string,
  ): Promise<AccountingTemplate[]> {
    const res = await this.client.get<AccountingTemplate[]>(
      `/api/v1/accounting/templates/tax-regime/${encodeURIComponent(tax_regime)}`,
    );
    return res.data;
  }

  async updateTemplate(
    name: string,
    dto: Partial<CreateAccountingTemplateRequest>,
  ): Promise<AccountingTemplate> {
    const res = await this.client.put<AccountingTemplate>(
      `/api/v1/accounting/templates/${encodeURIComponent(name)}`,
      dto,
    );
    return res.data;
  }

  async createWorkflow(
    dto: CreateWorkflowRequest,
  ): Promise<AccountingWorkflow> {
    const res = await this.client.post<AccountingWorkflow>(
      '/api/v1/accounting/workflows',
      dto,
    );
    return res.data;
  }

  async getWorkflows(fiscal_year: number): Promise<AccountingWorkflow[]> {
    const res = await this.client.get<AccountingWorkflow[]>(
      `/api/v1/accounting/workflows/${fiscal_year}`,
    );
    return res.data;
  }

  async getComplianceCalendar(
    fiscal_year: number,
  ): Promise<ComplianceCalendarEntry[]> {
    const res = await this.client.get<ComplianceCalendarEntry[]>(
      `/api/v1/accounting/compliance-calendar/${fiscal_year}`,
    );
    return res.data;
  }
}

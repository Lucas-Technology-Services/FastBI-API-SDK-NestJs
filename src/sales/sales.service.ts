import { Injectable } from '@nestjs/common';
import { FastBIClient } from '../http/fastbi.client';

export interface SalesAskRequest {
  organization_name: string;
  question: string;
}

export interface SalesContextRequest {
  organization_name: string;
  query: string;
  top_k?: number;
}

export interface SalesPredictRequest {
  organization_name: string;
  metric: string;
  horizon_days: number;
}

export interface SalesHealthResponse {
  status: string;
  indexed_tables: number;
  last_indexed_at: string;
}

@Injectable()
export class SalesService {
  constructor(private readonly client: FastBIClient) {}

  async ask(dto: SalesAskRequest): Promise<{ answer: string; sql?: string }> {
    const res = await this.client.post<{ answer: string; sql?: string }>(
      '/api/v1/sales/ask',
      dto,
    );
    return res.data;
  }

  async getContext(
    dto: SalesContextRequest,
  ): Promise<{ documents: Record<string, unknown>[] }> {
    const res = await this.client.post<{
      documents: Record<string, unknown>[];
    }>('/api/v1/sales/context', dto);
    return res.data;
  }

  async listTables(
    organization_name: string,
  ): Promise<{ tables: string[] }> {
    const res = await this.client.get<{ tables: string[] }>(
      '/api/v1/sales/tables',
      { params: { organization_name } },
    );
    return res.data;
  }

  async predict(
    dto: SalesPredictRequest,
  ): Promise<Record<string, unknown>> {
    const res = await this.client.post<Record<string, unknown>>(
      '/api/v1/sales/predict',
      dto,
    );
    return res.data;
  }

  async getInsights(
    organization_name: string,
  ): Promise<Record<string, unknown>> {
    const res = await this.client.get<Record<string, unknown>>(
      '/api/v1/sales/insights',
      { params: { organization_name } },
    );
    return res.data;
  }

  async getHealth(): Promise<SalesHealthResponse> {
    const res = await this.client.get<SalesHealthResponse>('/api/v1/sales/health');
    return res.data;
  }
}

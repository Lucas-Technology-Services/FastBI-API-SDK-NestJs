import { Injectable } from '@nestjs/common';
import { FastBIClient } from '../http/fastbi.client';
import { PaginatedResponse } from '../common/types';
import {
  CreateKPIRequest,
  UpdateKPIRequest,
  KPI,
  KPIHistoryEntry,
  ListKPIsParams,
} from './kpis.types';

@Injectable()
export class KPIsService {
  constructor(private readonly client: FastBIClient) {}

  async create(dto: CreateKPIRequest): Promise<KPI> {
    const res = await this.client.post<KPI>('/api/v1/kpis', dto);
    return res.data;
  }

  async list(params: ListKPIsParams): Promise<PaginatedResponse<KPI>> {
    const res = await this.client.get<PaginatedResponse<KPI>>('/api/v1/kpis', {
      params,
    });
    return res.data;
  }

  async getByCode(
    code: string,
    organization_name: string,
  ): Promise<KPI> {
    const res = await this.client.get<KPI>(`/api/v1/kpis/${code}`, {
      params: { organization_name },
    });
    return res.data;
  }

  async update(
    code: string,
    organization_name: string,
    dto: UpdateKPIRequest,
  ): Promise<KPI> {
    const res = await this.client.put<KPI>(`/api/v1/kpis/${code}`, dto, {
      params: { organization_name },
    });
    return res.data;
  }

  async delete(code: string, organization_name: string): Promise<void> {
    await this.client.delete(`/api/v1/kpis/${code}`, {
      params: { organization_name },
    });
  }

  async getHistory(
    code: string,
    organization_name: string,
  ): Promise<KPIHistoryEntry[]> {
    const res = await this.client.get<KPIHistoryEntry[]>(
      `/api/v1/kpis/${code}/history`,
      { params: { organization_name } },
    );
    return res.data;
  }
}

import { Injectable } from '@nestjs/common';
import { FastBIClient } from '../http/fastbi.client';

export interface AnalyticsParams {
  organization_name: string;
  start_date?: string;
  end_date?: string;
}

export interface RevenueInsights {
  total_revenue: number;
  growth_rate: number;
  top_regions: { region: string; revenue: number }[];
  by_period: { period: string; revenue: number }[];
}

export interface ProductMixRequest extends AnalyticsParams {
  dimension?: 'category' | 'region' | 'channel';
}

export interface ForecastRequest extends AnalyticsParams {
  horizon_days: number;
  metric: string;
}

@Injectable()
export class AnalyticsService {
  constructor(private readonly client: FastBIClient) {}

  async getRevenueInsights(params: AnalyticsParams): Promise<RevenueInsights> {
    const res = await this.client.get<RevenueInsights>(
      '/api/v1/analytics/revenue-insights',
      { params },
    );
    return res.data;
  }

  async getExpansionOpportunities(
    params: AnalyticsParams,
  ): Promise<Record<string, unknown>> {
    const res = await this.client.get<Record<string, unknown>>(
      '/api/v1/analytics/expansion-opportunities',
      { params },
    );
    return res.data;
  }

  async analyzeProductMix(
    dto: ProductMixRequest,
  ): Promise<Record<string, unknown>> {
    const res = await this.client.post<Record<string, unknown>>(
      '/api/v1/analytics/product-mix',
      dto,
    );
    return res.data;
  }

  async forecast(dto: ForecastRequest): Promise<Record<string, unknown>> {
    const res = await this.client.post<Record<string, unknown>>(
      '/api/v1/analytics/forecast',
      dto,
    );
    return res.data;
  }
}

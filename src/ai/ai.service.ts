import { Injectable } from '@nestjs/common';
import { FastBIClient } from '../http/fastbi.client';

export interface AIParams {
  organization_name: string;
  start_date?: string;
  end_date?: string;
}

@Injectable()
export class AIService {
  constructor(private readonly client: FastBIClient) {}

  private get<T>(path: string, params: AIParams): Promise<T> {
    return this.client
      .get<T>(path, { params })
      .then((r) => r.data);
  }

  
  getCustomerTiers = (p: AIParams) =>
    this.get<Record<string, unknown>>('/api/v1/ai/customers/tiers', p);

  getAtRiskCustomers = (p: AIParams) =>
    this.get<Record<string, unknown>>('/api/v1/ai/customers/at-risk', p);

  getCustomerSegments = (p: AIParams) =>
    this.get<Record<string, unknown>>('/api/v1/ai/customers/segments', p);

  getChurnSignals = (p: AIParams) =>
    this.get<Record<string, unknown>>('/api/v1/ai/customers/churn-signals', p);

  
  getCogsBreakdown = (p: AIParams) =>
    this.get<Record<string, unknown>>('/api/v1/ai/financial/cogs-breakdown', p);

  getMarginByDimension = (p: AIParams) =>
    this.get<Record<string, unknown>>('/api/v1/ai/financial/margin-by-dimension', p);

  getMarginLeaks = (p: AIParams) =>
    this.get<Record<string, unknown>>('/api/v1/ai/financial/margin-leaks', p);

  getChannelProfitability = (p: AIParams) =>
    this.get<Record<string, unknown>>('/api/v1/ai/financial/channel-profitability', p);

  getPeriodComparison = (p: AIParams) =>
    this.get<Record<string, unknown>>('/api/v1/ai/financial/period-comparison', p);

  
  getKPIDeviations = (p: AIParams) =>
    this.get<Record<string, unknown>>('/api/v1/ai/kpis/deviations', p);

  getSustainedDeviations = (p: AIParams) =>
    this.get<Record<string, unknown>>('/api/v1/ai/kpis/sustained-deviations', p);

  getKPITrends = (p: AIParams) =>
    this.get<Record<string, unknown>>('/api/v1/ai/kpis/trends', p);

  getKPICorrelations = (p: AIParams) =>
    this.get<Record<string, unknown>>('/api/v1/ai/kpis/correlations', p);

  
  getBCGMatrix = (p: AIParams) =>
    this.get<Record<string, unknown>>('/api/v1/ai/products/bcg-matrix', p);

  getMarginVsTarget = (p: AIParams) =>
    this.get<Record<string, unknown>>('/api/v1/ai/products/margin-vs-target', p);

  getProductLifecycle = (p: AIParams) =>
    this.get<Record<string, unknown>>('/api/v1/ai/products/lifecycle', p);

  getUnderperformingProducts = (p: AIParams) =>
    this.get<Record<string, unknown>>('/api/v1/ai/products/underperforming', p);

  
  getTopPatterns = (p: AIParams) =>
    this.get<Record<string, unknown>>('/api/v1/ai/intelligence/top-patterns', p);

  getHealthScore = (p: AIParams) =>
    this.get<Record<string, unknown>>('/api/v1/ai/intelligence/health-score', p);

  getActiveInsights = (p: AIParams) =>
    this.get<Record<string, unknown>>('/api/v1/ai/intelligence/active-insights', p);

  getAnomalySeverity = (p: AIParams) =>
    this.get<Record<string, unknown>>('/api/v1/ai/intelligence/anomaly-severity', p);

  
  getRunStatusDistribution = (p: AIParams) =>
    this.get<Record<string, unknown>>('/api/v1/ai/report-runs/status-distribution', p);

  getStageBottlenecks = (p: AIParams) =>
    this.get<Record<string, unknown>>('/api/v1/ai/report-runs/stage-bottlenecks', p);

  getFailureRate = (p: AIParams) =>
    this.get<Record<string, unknown>>('/api/v1/ai/report-runs/failure-rate', p);
}

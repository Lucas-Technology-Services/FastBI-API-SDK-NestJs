import { Injectable } from '@nestjs/common';
import { FastBIClient } from '../http/fastbi.client';

export interface MCPAnalyticsRequest {
  organization_name: string;
  start_date?: string;
  end_date?: string;
  dimension?: 'category' | 'region' | 'channel';
  limit?: number;
  max_skills?: number;
}

export interface MCPExecuteGoalRequest {
  organization_name: string;
  goal: string;
  start_date?: string;
  end_date?: string;
  dimension?: string;
  max_skills?: number;
}

export interface MCPRouteQueryRequest {
  organization_name: string;
  query: string;
  max_skills?: number;
}

export interface MCPSkillMatch {
  skill_name: string;
  category: string;
  description: string;
  score: number;
}

export interface MCPRebuildResponse {
  status: string;
  message: string;
  total: number;
}

@Injectable()
export class MCPService {
  constructor(private readonly client: FastBIClient) {}
  
  async analyzeKPIs(
    dto: MCPAnalyticsRequest,
  ): Promise<Record<string, unknown>> {
    const res = await this.client.post<Record<string, unknown>>(
      '/api/v1/mcp/analytics/kpis',
      dto,
    );
    return res.data;
  }

  async analyzeRevenue(
    dto: MCPAnalyticsRequest,
  ): Promise<Record<string, unknown>> {
    const res = await this.client.post<Record<string, unknown>>(
      '/api/v1/mcp/analytics/revenue',
      dto,
    );
    return res.data;
  }

  async analyzeSales(
    dto: MCPAnalyticsRequest,
  ): Promise<Record<string, unknown>> {
    const res = await this.client.post<Record<string, unknown>>(
      '/api/v1/mcp/analytics/sales',
      dto,
    );
    return res.data;
  }

  async analyzeProducts(
    dto: MCPAnalyticsRequest,
  ): Promise<Record<string, unknown>> {
    const res = await this.client.post<Record<string, unknown>>(
      '/api/v1/mcp/analytics/products',
      dto,
    );
    return res.data;
  }

  async runFullAnalysis(
    dto: MCPAnalyticsRequest,
  ): Promise<Record<string, unknown>> {
    const res = await this.client.post<Record<string, unknown>>(
      '/api/v1/mcp/analytics/full',
      dto,
    );
    return res.data;
  }

  
  async detectAnomalies(
    dto: MCPAnalyticsRequest,
  ): Promise<Record<string, unknown>> {
    const res = await this.client.post<Record<string, unknown>>(
      '/api/v1/mcp/insights/anomalies',
      dto,
    );
    return res.data;
  }

  async diagnoseDecline(
    dto: MCPAnalyticsRequest,
  ): Promise<Record<string, unknown>> {
    const res = await this.client.post<Record<string, unknown>>(
      '/api/v1/mcp/insights/decline',
      dto,
    );
    return res.data;
  }

  async generateNarrative(
    dto: MCPAnalyticsRequest,
  ): Promise<Record<string, unknown>> {
    const res = await this.client.post<Record<string, unknown>>(
      '/api/v1/mcp/insights/narrative',
      dto,
    );
    return res.data;
  }

  
  async routeQuery(
    dto: MCPRouteQueryRequest,
  ): Promise<MCPSkillMatch[]> {
    const res = await this.client.post<MCPSkillMatch[]>(
      '/api/v1/mcp/orchestrate/route',
      dto,
    );
    return res.data;
  }

  async executeGoal(
    dto: MCPExecuteGoalRequest,
  ): Promise<Record<string, unknown>> {
    const res = await this.client.post<Record<string, unknown>>(
      '/api/v1/mcp/orchestrate/execute',
      dto,
    );
    return res.data;
  }

  async rebuildSkillIndex(): Promise<MCPRebuildResponse> {
    const res = await this.client.post<MCPRebuildResponse>(
      '/api/v1/mcp/orchestrate/rebuild',
    );
    return res.data;
  }
}

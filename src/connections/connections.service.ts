import { Injectable } from '@nestjs/common';
import { FastBIClient } from '../http/fastbi.client';
import { PaginatedResponse } from '../common/types';
import {
  RegisterConnectionRequest,
  Connection,
  ConnectionStats,
  ExecuteQueryRequest,
  QueryResponse,
  ValidateQueryRequest,
  EstimateQueryRequest,
  EstimateResponse,
  TableSchema,
  BatchExecuteRequest,
  BatchExecuteResponse,
  CacheStats,
  SaveQueryRequest,
  SavedQuery,
  ListConnectionsParams,
} from './connections.types';

@Injectable()
export class ConnectionsService {
  constructor(private readonly client: FastBIClient) {}

  async register(dto: RegisterConnectionRequest): Promise<Connection> {
    const res = await this.client.post<Connection>('/api/v1/connections', dto);
    return res.data;
  }

  async list(params: ListConnectionsParams): Promise<PaginatedResponse<Connection>> {
    const res = await this.client.get<PaginatedResponse<Connection>>(
      '/api/v1/connections',
      { params },
    );
    return res.data;
  }

  async remove(connection_name: string, organization_name: string): Promise<void> {
    await this.client.delete(
      `/api/v1/connections/${encodeURIComponent(connection_name)}`,
      { params: { organization_name } },
    );
  }

  async test(connection_name: string, organization_name: string): Promise<{ message: string }> {
    const res = await this.client.post<{ message: string }>(
      `/api/v1/connections/${encodeURIComponent(connection_name)}/test`,
      null,
      { params: { organization_name } },
    );
    return res.data;
  }

  async getStats(organization_name: string): Promise<ConnectionStats> {
    const res = await this.client.get<ConnectionStats>('/api/v1/connections/stats', {
      params: { organization_name },
    });
    return res.data;
  }

  async query(
    connection_name: string,
    dto: ExecuteQueryRequest,
  ): Promise<QueryResponse> {
    const res = await this.client.post<QueryResponse>(
      `/api/v1/connections/${encodeURIComponent(connection_name)}/query`,
      dto,
    );
    return res.data;
  }

  async validateQuery(
    connection_name: string,
    dto: ValidateQueryRequest,
  ): Promise<{ valid: boolean; message?: string }> {
    const res = await this.client.post<{ valid: boolean; message?: string }>(
      `/api/v1/connections/${encodeURIComponent(connection_name)}/query/validate`,
      dto,
    );
    return res.data;
  }

  async estimateQuery(
    connection_name: string,
    dto: EstimateQueryRequest,
  ): Promise<EstimateResponse> {
    const res = await this.client.post<EstimateResponse>(
      `/api/v1/connections/${encodeURIComponent(connection_name)}/query/estimate`,
      dto,
    );
    return res.data;
  }

  async listTables(
    connection_name: string,
    organization_name: string,
  ): Promise<string[]> {
    const res = await this.client.get<string[]>(
      `/api/v1/connections/${encodeURIComponent(connection_name)}/tables`,
      { params: { organization_name } },
    );
    return res.data;
  }

  async getTableSchema(
    connection_name: string,
    table: string,
    organization_name: string,
  ): Promise<TableSchema> {
    const res = await this.client.get<TableSchema>(
      `/api/v1/connections/${encodeURIComponent(connection_name)}/tables/${encodeURIComponent(table)}/schema`,
      { params: { organization_name } },
    );
    return res.data;
  }

  async batchQuery(dto: BatchExecuteRequest): Promise<BatchExecuteResponse> {
    const res = await this.client.post<BatchExecuteResponse>(
      '/api/v1/connections/query/batch',
      dto,
    );
    return res.data;
  }

  async getCacheStats(): Promise<CacheStats> {
    const res = await this.client.get<CacheStats>('/api/v1/connections/cache/stats');
    return res.data;
  }

  async flushCache(): Promise<void> {
    await this.client.delete('/api/v1/connections/cache');
  }

  async saveQuery(dto: SaveQueryRequest): Promise<SavedQuery> {
    const res = await this.client.post<SavedQuery>(
      '/api/v1/connections/saved-queries',
      dto,
    );
    return res.data;
  }

  async listSavedQueries(
    organization_name: string,
  ): Promise<SavedQuery[]> {
    const res = await this.client.get<SavedQuery[]>(
      '/api/v1/connections/saved-queries',
      { params: { organization_name } },
    );
    return res.data;
  }

  async updateSavedQuery(
    name: string,
    dto: Partial<SaveQueryRequest>,
  ): Promise<SavedQuery> {
    const res = await this.client.put<SavedQuery>(
      `/api/v1/connections/saved-queries/${encodeURIComponent(name)}`,
      dto,
    );
    return res.data;
  }

  async deleteSavedQuery(name: string, organization_name: string): Promise<void> {
    await this.client.delete(
      `/api/v1/connections/saved-queries/${encodeURIComponent(name)}`,
      { params: { organization_name } },
    );
  }
}

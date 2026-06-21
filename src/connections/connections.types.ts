import { PaginationParams, RFC3339, UUID } from '../common/types';

export type DatabaseType = 'postgres' | 'mysql' | 'sqlserver' | 'oracle';
export type SSLMode = 'require' | 'disable';

export interface RegisterConnectionRequest {
  organization_name: string;
  connection_name: string;
  db_type: DatabaseType;
  host: string;
  port: number;
  database_name: string;
  username: string;
  password: string;
  ssl_mode?: SSLMode;
  max_rows_limit?: number;
  query_timeout_seconds?: number;
}

export interface Connection {
  id: UUID;
  organization_id: UUID;
  connection_name: string;
  db_type: DatabaseType;
  host: string;
  port: number;
  database_name: string;
  ssl_mode: SSLMode;
  max_rows_limit: number;
  query_timeout_seconds: number;
  created_at: RFC3339;
  updated_at: RFC3339;
}

export interface ConnectionStats {
  total_connections: number;
  active_connections: number;
  failed_connections: number;
}

export interface ExecuteQueryRequest {
  organization_name: string;
  query: string;
  params?: unknown[];
  use_cache?: boolean;
  cache_ttl_seconds?: number;
}

export interface QueryResponse {
  rows: Record<string, unknown>[];
  columns: string[];
  row_count: number;
  execution_time_ms: number;
}

export interface ValidateQueryRequest {
  organization_name: string;
  query: string;
}

export interface EstimateQueryRequest {
  organization_name: string;
  query: string;
}

export interface EstimateResponse {
  estimated_rows: number;
}

export interface TableSchema {
  table_name: string;
  columns: { name: string; type: string; nullable: boolean }[];
}

export interface BatchQueryItem {
  connection_name: string;
  query: string;
  params?: unknown[];
}

export interface BatchExecuteRequest {
  organization_name: string;
  queries: BatchQueryItem[];
}

export interface BatchExecuteResponse {
  results: QueryResponse[];
}

export interface CacheStats {
  total_entries: number;
  memory_used_bytes: number;
  hit_rate: number;
}

export interface SaveQueryRequest {
  organization_name: string;
  connection_name: string;
  name: string;
  query_text: string;
  description?: string;
  category?: string;
}

export interface SavedQuery {
  id: UUID;
  organization_id: UUID;
  connection_name: string;
  name: string;
  query_text: string;
  description?: string;
  category?: string;
  created_at: RFC3339;
  updated_at: RFC3339;
}

export interface ListConnectionsParams extends PaginationParams {
  organization_name: string;
  connection_id?: UUID;
  category?: string;
}

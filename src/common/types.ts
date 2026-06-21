export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  limit: number;
  offset: number;
}

export interface ErrorResponse {
  error: string;
  details?: string;
}

export interface PaginationParams {
  limit?: number;
  offset?: number;
}

export type RFC3339 = string;
export type UUID = string;

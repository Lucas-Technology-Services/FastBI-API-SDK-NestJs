import { Injectable } from '@nestjs/common';
import { FastBIClient } from '../http/fastbi.client';
import { PaginatedResponse, UUID } from '../common/types';
import { ReportJob, JobMetrics, ListJobsParams } from './reports.types';

@Injectable()
export class JobsService {
  constructor(private readonly client: FastBIClient) {}

  async list(params: ListJobsParams): Promise<PaginatedResponse<ReportJob>> {
    const res = await this.client.get<PaginatedResponse<ReportJob>>(
      '/api/v1/reports/jobs',
      { params },
    );
    return res.data;
  }

  async getMetrics(): Promise<JobMetrics> {
    const res = await this.client.get<JobMetrics>('/api/v1/reports/jobs/metrics');
    return res.data;
  }

  async getById(id: UUID): Promise<ReportJob> {
    const res = await this.client.get<ReportJob>(`/api/v1/reports/jobs/${id}`);
    return res.data;
  }

  async retry(id: UUID): Promise<{ message: string }> {
    const res = await this.client.post<{ message: string }>(
      `/api/v1/reports/jobs/${id}/retry`,
    );
    return res.data;
  }
}

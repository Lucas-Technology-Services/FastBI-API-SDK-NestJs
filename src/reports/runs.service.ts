import { Injectable } from '@nestjs/common';
import { FastBIClient } from '../http/fastbi.client';
import { PaginatedResponse, UUID } from '../common/types';
import {
  CreateRunRequest,
  TransitionRequest,
  ReportRun,
  ListRunsParams,
  ReviewDetails,
  ApproveReviewRequest,
  RejectReviewRequest,
  OverrideSectionRequest,
} from './reports.types';

@Injectable()
export class RunsService {
  constructor(private readonly client: FastBIClient) {}

  async create(dto: CreateRunRequest): Promise<ReportRun> {
    const res = await this.client.post<ReportRun>('/api/v1/reports/runs', dto);
    return res.data;
  }

  async list(params: ListRunsParams): Promise<PaginatedResponse<ReportRun>> {
    const res = await this.client.get<PaginatedResponse<ReportRun>>(
      '/api/v1/reports/runs',
      { params },
    );
    return res.data;
  }

  async getByStageStartedAt(
    stage_started_at: string,
    organization_name: string,
  ): Promise<ReportRun[]> {
    const res = await this.client.get<ReportRun[]>(
      `/api/v1/reports/runs/${encodeURIComponent(stage_started_at)}`,
      { params: { organization_name } },
    );
    return res.data;
  }

  async transition(
    created_at: string,
    dto: TransitionRequest,
    organization_name: string,
  ): Promise<ReportRun> {
    const res = await this.client.post<ReportRun>(
      `/api/v1/reports/runs/${encodeURIComponent(created_at)}/transition`,
      dto,
      { params: { organization_name } },
    );
    return res.data;
  }

  async getReview(run_id: UUID, organization_name: string): Promise<ReviewDetails> {
    const res = await this.client.get<ReviewDetails>(
      `/api/v1/reports/runs/${run_id}/review`,
      { params: { organization_name } },
    );
    return res.data;
  }

  async approveReview(
    run_id: UUID,
    dto: ApproveReviewRequest,
  ): Promise<void> {
    await this.client.post(
      `/api/v1/reports/runs/${run_id}/review/approve`,
      dto,
    );
  }

  async rejectReview(
    run_id: UUID,
    dto: RejectReviewRequest,
  ): Promise<void> {
    await this.client.post(
      `/api/v1/reports/runs/${run_id}/review/reject`,
      dto,
    );
  }

  async overrideSection(
    run_id: UUID,
    section_id: string,
    dto: OverrideSectionRequest,
  ): Promise<void> {
    await this.client.put(
      `/api/v1/reports/runs/${run_id}/sections/${section_id}/override`,
      dto,
    );
  }
}

import { Injectable } from '@nestjs/common';
import { FastBIClient } from '../http/fastbi.client';
import { PaginatedResponse } from '../common/types';
import {
  CreateScheduleRequest,
  UpdateScheduleRequest,
  ReportSchedule,
  ListSchedulesParams,
} from './reports.types';

@Injectable()
export class SchedulesService {
  constructor(private readonly client: FastBIClient) {}

  async create(dto: CreateScheduleRequest): Promise<ReportSchedule> {
    const res = await this.client.post<ReportSchedule>(
      '/api/v1/reports/schedules',
      dto,
    );
    return res.data;
  }

  async list(
    params: ListSchedulesParams,
  ): Promise<PaginatedResponse<ReportSchedule>> {
    const res = await this.client.get<PaginatedResponse<ReportSchedule>>(
      '/api/v1/reports/schedules',
      { params },
    );
    return res.data;
  }

  async getByName(
    name: string,
    organization_name: string,
  ): Promise<ReportSchedule> {
    const res = await this.client.get<ReportSchedule>(
      `/api/v1/reports/schedules/${encodeURIComponent(name)}`,
      { params: { organization_name } },
    );
    return res.data;
  }

  async update(
    name: string,
    dto: UpdateScheduleRequest,
  ): Promise<ReportSchedule> {
    const res = await this.client.put<ReportSchedule>(
      `/api/v1/reports/schedules/${encodeURIComponent(name)}`,
      dto,
    );
    return res.data;
  }

  async deactivate(
    name: string,
    organization_name: string,
  ): Promise<void> {
    await this.client.delete(
      `/api/v1/reports/schedules/${encodeURIComponent(name)}`,
      { params: { organization_name } },
    );
  }

  async triggerNow(
    name: string,
    organization_name: string,
  ): Promise<{ job_id: string; message: string }> {
    const res = await this.client.post<{ job_id: string; message: string }>(
      `/api/v1/reports/schedules/${encodeURIComponent(name)}/trigger`,
      null,
      { params: { organization_name } },
    );
    return res.data;
  }
}

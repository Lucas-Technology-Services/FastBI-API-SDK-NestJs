import { Injectable } from '@nestjs/common';
import { FastBIClient } from '../http/fastbi.client';
import { UUID } from '../common/types';
import { ArtifactInfo } from './reports.types';

@Injectable()
export class ArtifactsService {
  constructor(private readonly client: FastBIClient) {}

  
  async exportExcel(run_id: UUID, organization_name: string): Promise<{ message: string }> {
    const res = await this.client.post<{ message: string }>(
      `/api/v1/reports/runs/${run_id}/artifacts/excel`,
      null,
      { params: { organization_name } },
    );
    return res.data;
  }

  async getExcelInfo(run_id: UUID): Promise<ArtifactInfo> {
    const res = await this.client.get<ArtifactInfo>(
      `/api/v1/reports/runs/${run_id}/artifacts/excel`,
    );
    return res.data;
  }

  getExcelDownloadUrl(run_id: UUID): string {
    return `${this.client.getBaseUrl()}/api/v1/reports/runs/${run_id}/artifacts/excel/download`;
  }

  
  async exportCsv(created_at: string, organization_name: string): Promise<{ message: string }> {
    const res = await this.client.post<{ message: string }>(
      `/api/v1/reports/runs/${encodeURIComponent(created_at)}/artifacts/csv`,
      null,
      { params: { organization_name } },
    );
    return res.data;
  }

  async getCsvInfo(created_at: string): Promise<ArtifactInfo> {
    const res = await this.client.get<ArtifactInfo>(
      `/api/v1/reports/runs/${encodeURIComponent(created_at)}/artifacts/csv`,
    );
    return res.data;
  }

  getCsvDownloadUrl(created_at: string): string {
    return `${this.client.getBaseUrl()}/api/v1/reports/runs/${encodeURIComponent(created_at)}/artifacts/csv/download`;
  }

  

  async renderPdf(run_id: UUID, organization_name: string): Promise<{ message: string }> {
    const res = await this.client.post<{ message: string }>(
      `/api/v1/reports/runs/${run_id}/artifacts/pdf`,
      null,
      { params: { organization_name } },
    );
    return res.data;
  }

  async getPdfInfo(run_id: UUID): Promise<ArtifactInfo> {
    const res = await this.client.get<ArtifactInfo>(
      `/api/v1/reports/runs/${run_id}/artifacts/pdf`,
    );
    return res.data;
  }

  getPdfDownloadUrl(run_id: UUID): string {
    return `${this.client.getBaseUrl()}/api/v1/reports/runs/${run_id}/artifacts/pdf/download`;
  }
}

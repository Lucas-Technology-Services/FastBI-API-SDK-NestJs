import { Injectable } from '@nestjs/common';
import { FastBIClient } from '../http/fastbi.client';
import { UUID } from '../common/types';
import {
  GenerateNarrativeRequest,
  NarrativeResult,
  NarrativeSection,
} from './reports.types';

@Injectable()
export class NarrativesService {
  constructor(private readonly client: FastBIClient) {}

  async generate(dto: GenerateNarrativeRequest): Promise<NarrativeResult> {
    const res = await this.client.post<NarrativeResult>(
      '/api/v1/reports/narratives/generate',
      dto,
    );
    return res.data;
  }

  async getByRunId(run_id: UUID): Promise<NarrativeSection[]> {
    const res = await this.client.get<NarrativeSection[]>(
      `/api/v1/reports/narratives/${run_id}`,
    );
    return res.data;
  }
}

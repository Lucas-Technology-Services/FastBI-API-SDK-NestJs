import { Injectable } from '@nestjs/common';
import { FastBIClient } from '../http/fastbi.client';
import {
  KnowledgeBaseParams,
  KnowledgeBaseSource,
  NarrativeSection,
} from './reports.types';

@Injectable()
export class KnowledgeBaseService {
  constructor(private readonly client: FastBIClient) {}

  async retrieve(params: KnowledgeBaseParams): Promise<NarrativeSection[]> {
    const res = await this.client.get<NarrativeSection[]>(
      '/api/v1/reports/knowledge-base',
      { params },
    );
    return res.data;
  }

  async reindex(organization_name: string): Promise<{ message: string }> {
    const res = await this.client.post<{ message: string }>(
      '/api/v1/reports/knowledge-base/reindex',
      null,
      { params: { organization_name } },
    );
    return res.data;
  }

  async listSources(organization_name: string): Promise<KnowledgeBaseSource[]> {
    const res = await this.client.get<KnowledgeBaseSource[]>(
      '/api/v1/reports/knowledge-base/sources',
      { params: { organization_name } },
    );
    return res.data;
  }
}

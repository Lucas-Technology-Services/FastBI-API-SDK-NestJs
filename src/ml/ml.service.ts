import { Injectable } from '@nestjs/common';
import { FastBIClient } from '../http/fastbi.client';

export interface TrainModelRequest {
  organization_name: string;
  feature_column: string;
  target_column: string;
  data: Record<string, number>[];
}

export interface PredictRequest {
  organization_name: string;
  feature_value: number;
}

export interface BatchPredictRequest {
  organization_name: string;
  feature_values: number[];
}

export interface ModelInfo {
  trained_at: string;
  data_points: number;
  r_squared: number;
  slope: number;
  intercept: number;
}

@Injectable()
export class MLService {
  constructor(private readonly client: FastBIClient) {}

  async train(dto: TrainModelRequest): Promise<{ message: string; model_info: ModelInfo }> {
    const res = await this.client.post<{
      message: string;
      model_info: ModelInfo;
    }>('/api/v1/ml/linear-regression/train', dto);
    return res.data;
  }

  async predict(
    dto: PredictRequest,
  ): Promise<{ prediction: number; confidence: number }> {
    const res = await this.client.post<{
      prediction: number;
      confidence: number;
    }>('/api/v1/ml/linear-regression/predict', dto);
    return res.data;
  }

  async batchPredict(
    dto: BatchPredictRequest,
  ): Promise<{ predictions: { feature_value: number; prediction: number }[] }> {
    const res = await this.client.post<{
      predictions: { feature_value: number; prediction: number }[];
    }>('/api/v1/ml/linear-regression/batch-predict', dto);
    return res.data;
  }

  async getHealth(): Promise<{ status: string; model_loaded: boolean }> {
    const res = await this.client.get<{ status: string; model_loaded: boolean }>(
      '/api/v1/ml/linear-regression/health',
    );
    return res.data;
  }

  async getModelInfo(): Promise<ModelInfo> {
    const res = await this.client.get<ModelInfo>(
      '/api/v1/ml/linear-regression/info',
    );
    return res.data;
  }
}

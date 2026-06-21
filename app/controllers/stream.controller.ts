import { Controller, Get, Post, Delete, Param, Query, Body, HttpCode } from '@nestjs/common';
import {
  StreamService,
  CreatePipelineRequest,
  TriggerAnomalyScanRequest,
  StartReportJobRequest,
} from '../../src';

@Controller('stream')
export class StreamController {
  constructor(private readonly stream: StreamService) {}

  @Get('health')
  health() {
    return this.stream.getHealth();
  }

  @Get('metrics/snapshot')
  metricsSnapshot() {
    return this.stream.getMetricsSnapshot();
  }

  @Post('anomalies/trigger')
  triggerAnomalyScan(@Body() dto: TriggerAnomalyScanRequest) {
    return this.stream.triggerAnomalyScan(dto);
  }

  @Post('pipelines')
  createPipeline(@Body() dto: CreatePipelineRequest) {
    return this.stream.createPipeline(dto);
  }

  @Get('pipelines')
  listPipelines() {
    return this.stream.listPipelines();
  }

  @Get('pipelines/:name/result')
  getPipelineResult(@Param('name') name: string) {
    return this.stream.getPipelineResult(name);
  }

  @Delete('pipelines/:name')
  @HttpCode(204)
  stopPipeline(@Param('name') name: string) {
    return this.stream.stopPipeline(name);
  }

  @Post('reports/generate')
  startReportJob(@Body() dto: StartReportJobRequest) {
    return this.stream.startReportJob(dto);
  }

  @Get('reports/:job_id/status')
  getReportJobStatus(@Param('job_id') job_id: string) {
    return this.stream.getReportJobStatus(job_id);
  }
}

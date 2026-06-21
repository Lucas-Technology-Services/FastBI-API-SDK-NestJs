import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Query,
  Body,
  HttpCode,
} from '@nestjs/common';
import {
  SchedulesService,
  RunsService,
  NarrativesService,
  ArtifactsService,
  JobsService,
  CreateScheduleRequest,
  UpdateScheduleRequest,
  CreateRunRequest,
  TransitionRequest,
  GenerateNarrativeRequest,
  ApproveReviewRequest,
  RejectReviewRequest,
  OverrideSectionRequest,
} from '../../src';

@Controller('schedules')
export class SchedulesController {
  constructor(private readonly schedules: SchedulesService) {}

  @Post()
  create(@Body() dto: CreateScheduleRequest) {
    return this.schedules.create(dto);
  }

  @Get()
  list(
    @Query('org') organization_name: string,
    @Query('active') is_active?: string,
    @Query('limit') limit = 20,
    @Query('offset') offset = 0,
  ) {
    return this.schedules.list({
      organization_name,
      is_active: is_active !== undefined ? is_active === 'true' : undefined,
      limit: +limit,
      offset: +offset,
    });
  }

  @Get(':name')
  getByName(@Param('name') name: string, @Query('org') org: string) {
    return this.schedules.getByName(name, org);
  }

  @Put(':name')
  update(@Param('name') name: string, @Body() dto: UpdateScheduleRequest) {
    return this.schedules.update(name, dto);
  }

  @Delete(':name')
  @HttpCode(204)
  deactivate(@Param('name') name: string, @Query('org') org: string) {
    return this.schedules.deactivate(name, org);
  }

  @Post(':name/trigger')
  trigger(@Param('name') name: string, @Query('org') org: string) {
    return this.schedules.triggerNow(name, org);
  }
}

@Controller('runs')
export class RunsController {
  constructor(
    private readonly runs: RunsService,
    private readonly narratives: NarrativesService,
    private readonly artifacts: ArtifactsService,
  ) {}

  @Post()
  create(@Body() dto: CreateRunRequest) {
    return this.runs.create(dto);
  }

  @Get()
  list(
    @Query('org') organization_name: string,
    @Query('status') status?: string,
    @Query('limit') limit = 20,
    @Query('offset') offset = 0,
  ) {
    return this.runs.list({
      organization_name,
      status: status as never,
      limit: +limit,
      offset: +offset,
    });
  }

  @Post(':created_at/transition')
  transition(
    @Param('created_at') created_at: string,
    @Query('org') org: string,
    @Body() dto: TransitionRequest,
  ) {
    return this.runs.transition(created_at, dto, org);
  }

  @Get(':run_id/review')
  getReview(@Param('run_id') run_id: string, @Query('org') org: string) {
    return this.runs.getReview(run_id, org);
  }

  @Post(':run_id/review/approve')
  approveReview(@Param('run_id') run_id: string, @Body() dto: ApproveReviewRequest) {
    return this.runs.approveReview(run_id, dto);
  }

  @Post(':run_id/review/reject')
  rejectReview(@Param('run_id') run_id: string, @Body() dto: RejectReviewRequest) {
    return this.runs.rejectReview(run_id, dto);
  }

  @Put(':run_id/sections/:section_id/override')
  overrideSection(
    @Param('run_id') run_id: string,
    @Param('section_id') section_id: string,
    @Body() dto: OverrideSectionRequest,
  ) {
    return this.runs.overrideSection(run_id, section_id, dto);
  }

  @Post('narratives/generate')
  generateNarrative(@Body() dto: GenerateNarrativeRequest) {
    return this.narratives.generate(dto);
  }

  @Get(':run_id/narratives')
  getNarratives(@Param('run_id') run_id: string) {
    return this.narratives.getByRunId(run_id);
  }

  @Post(':run_id/artifacts/pdf')
  renderPdf(@Param('run_id') run_id: string, @Query('org') org: string) {
    return this.artifacts.renderPdf(run_id, org);
  }

  @Post(':run_id/artifacts/excel')
  exportExcel(@Param('run_id') run_id: string, @Query('org') org: string) {
    return this.artifacts.exportExcel(run_id, org);
  }

  @Post(':created_at/artifacts/csv')
  exportCsv(@Param('created_at') created_at: string, @Query('org') org: string) {
    return this.artifacts.exportCsv(created_at, org);
  }
}

@Controller('jobs')
export class JobsController {
  constructor(private readonly jobs: JobsService) {}

  @Get()
  list(@Query('status') status?: string, @Query('limit') limit = 20) {
    return this.jobs.list({ status: status as never, limit: +limit, offset: 0 });
  }

  @Get('metrics')
  metrics() {
    return this.jobs.getMetrics();
  }

  @Get(':id')
  getById(@Param('id') id: string) {
    return this.jobs.getById(id);
  }

  @Post(':id/retry')
  retry(@Param('id') id: string) {
    return this.jobs.retry(id);
  }
}

/**
 * Example 03 — Report Lifecycle
 *
 * Covers the full report pipeline:
 *   Schedule → trigger → create run → generate narrative →
 *   approve review → export artifact.
 *
 * The state machine enforced by the FastBI API is:
 *   scheduled → queued → generating → review_pending →
 *   approved → formatting → exporting → distributing → delivered
 */

import { Module, Injectable } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import {
  FastBIModule,
  SchedulesService,
  RunsService,
  NarrativesService,
  ArtifactsService,
} from '../src';

const ORG = 'acme-corp';

@Injectable()
class ReportLifecycleDemo {
  constructor(
    private readonly schedules: SchedulesService,
    private readonly runs: RunsService,
    private readonly narratives: NarrativesService,
    private readonly artifacts: ArtifactsService,
  ) {}

  async run() {
    // 1. Create a weekly schedule
    const schedule = await this.schedules.create({
      organization_name: ORG,
      name: 'Weekly Executive Report',
      cadence: 'weekly',
      timezone: 'America/Sao_Paulo',
      export_format: 'pdf',
      language: 'en',
    });
    console.log('Schedule created:', schedule.name, '| next run:', schedule.next_run_at);

    // 2. Trigger it immediately instead of waiting for the cron
    const { job_id } = await this.schedules.triggerNow(schedule.name, ORG);
    console.log('Triggered job_id:', job_id);

    // 3. Create a run record associated with this job
    const run = await this.runs.create({
      organization_name: ORG,
      schedule_name: schedule.name,
    });
    console.log('Run created:', run.id, '| status:', run.status);

    // 4. Transition through the state machine (normally the API does this
    //    automatically; shown here for illustration purposes)
    const generating = await this.runs.transition(
      run.created_at,
      { to_status: 'generating' },
      ORG,
    );
    console.log('Run transitioned to:', generating.current_stage);

    // 5. Generate AI narrative sections for the run
    const narrative = await this.narratives.generate({
      run_id: run.id,
      organization_name: ORG,
      top_k: 5,
      lookback_days: 30,
      sections: [
        {
          section_id: 'exec_summary',
          title: 'Executive Summary',
          section_type: 'executive',
        },
        {
          section_id: 'revenue_analysis',
          title: 'Revenue Analysis',
          section_type: 'revenue',
          query_hint: 'focus on Q2 performance vs targets',
        },
      ],
    });
    console.log(
      `Generated ${narrative.sections.length} sections | integrity: ${narrative.overall_integrity_score}`,
    );
    narrative.sections.forEach((s) => {
      if (s.is_flagged) {
        console.warn(`  ⚠ Section "${s.section_title}" flagged: ${s.flag_reason}`);
      }
    });

    // 6. Move to review_pending and approve it
    await this.runs.transition(run.created_at, { to_status: 'review_pending' }, ORG);
    await this.runs.approveReview(run.id, {
      organization_name: ORG,
      reviewer_email: 'cfo@acme.com',
      comments: 'Numbers look accurate. Approved.',
    });
    console.log('Review approved');

    // 7. Export to PDF and get the download URL
    await this.artifacts.renderPdf(run.id, ORG);
    const downloadUrl = this.artifacts.getPdfDownloadUrl(run.id);
    console.log('PDF available at:', downloadUrl);

    // 8. Clean up the schedule
    await this.schedules.deactivate(schedule.name, ORG);
    console.log('Schedule deactivated');
  }
}

@Module({
  imports: [
    FastBIModule.forRoot({
      baseUrl: process.env.FASTBI_BASE_URL ?? 'http://localhost:3050',
      clientId: process.env.FASTBI_CLIENT_ID ?? '',
      secret: process.env.FASTBI_SECRET ?? '',
    }),
  ],
  providers: [ReportLifecycleDemo],
})
class AppModule {}

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  await app.get(ReportLifecycleDemo).run();
  await app.close();
}

bootstrap().catch(console.error);

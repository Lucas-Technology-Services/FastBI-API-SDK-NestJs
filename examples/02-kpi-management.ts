/**
 * Example 02 — KPI Management
 *
 * Demonstrates the full CRUD lifecycle of a KPI:
 * create → read → update → list → history → delete.
 */

import { Module, Injectable } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { FastBIModule, KPIsService, CreateKPIRequest } from '../src';

const ORG = 'acme-corp';

@Injectable()
class KPIDemo {
  constructor(private readonly kpis: KPIsService) {}

  async run() {
    // 1. Create a KPI
    const payload: CreateKPIRequest = {
      organization_name: ORG,
      code: 'REVENUE_GROWTH_RATE',
      name: 'Revenue Growth Rate',
      description: 'Month-over-month revenue growth as a percentage.',
      category: 'revenue',
      unit: 'percentage',
      aggregation: 'avg',
      target_value: 15,
      comparison_operator: 'gte',
      alert_threshold: 5,
      alert_enabled: true,
      alert_severity: 'high',
      reporting_period: 'monthly',
      lookback_days: 30,
      depends_on: [],
    };
    const kpi = await this.kpis.create(payload);
    console.log('Created KPI:', kpi.id, kpi.code);

    // 2. Retrieve it by code
    const fetched = await this.kpis.getByCode(kpi.code, ORG);
    console.log('Fetched KPI status:', fetched.status);

    // 3. Update the target
    const updated = await this.kpis.update(kpi.code, ORG, {
      target_value: 20,
      alert_threshold: 8,
    });
    console.log('Updated target:', updated.target_value);

    // 4. List KPIs with pagination
    const page = await this.kpis.list({
      organization_name: ORG,
      limit: 10,
      offset: 0,
    });
    console.log(`Listed ${page.data.length} of ${page.total} KPIs`);

    // 5. Fetch version history
    const history = await this.kpis.getHistory(kpi.code, ORG);
    console.log('History entries:', history.length);

    // 6. Soft-delete the KPI
    await this.kpis.delete(kpi.code, ORG);
    console.log('KPI deleted');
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
  providers: [KPIDemo],
})
class AppModule {}

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  await app.get(KPIDemo).run();
  await app.close();
}

bootstrap().catch(console.error);

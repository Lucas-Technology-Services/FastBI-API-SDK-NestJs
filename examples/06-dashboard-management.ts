/**
 * Example 06 — Dashboard Management
 *
 * Shows how to create a reusable template, instantiate a dashboard from it,
 * and add/update/remove widgets.
 */

import { Module, Injectable } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { FastBIModule, DashboardsService } from '../src';

const ORG = 'acme-corp';

@Injectable()
class DashboardDemo {
  constructor(private readonly dashboards: DashboardsService) {}

  async run() {
    // 1. Create a reusable template with two placeholder widgets
    const template = await this.dashboards.createTemplate({
      name: 'Executive Overview',
      category: 'executive',
      description: 'C-suite dashboard with KPI cards and trend charts',
      layout: { columns: 12, row_height: 50 },
      tags: ['executive', 'kpi', 'finance'],
      widgets: [
        {
          widget_type: 'kpi_card',
          title: 'Revenue Growth',
          position: { x: 0, y: 0 },
          size: { w: 3, h: 2 },
          config: { color_scheme: 'green' },
        },
        {
          widget_type: 'line_chart',
          title: 'Monthly Revenue Trend',
          position: { x: 3, y: 0 },
          size: { w: 9, h: 4 },
          config: { x_axis: 'month', y_axis: 'revenue' },
        },
      ],
    });
    console.log('Template created:', template.id, template.name);

    // 2. Instantiate an organization-specific dashboard from the template
    const dashboard = await this.dashboards.create({
      organization_name: ORG,
      name: 'ACME Executive Dashboard',
      description: 'Live executive view for ACME Corp',
      template_id: template.id,
      is_default: true,
    });
    console.log('Dashboard created:', dashboard.slug);

    // 3. Add a new widget to the dashboard
    const widget = await this.dashboards.addWidget(dashboard.slug, {
      organization_name: ORG,
      widget_type: 'gauge',
      title: 'Net Margin',
      position: { x: 0, y: 4 },
      size: { w: 3, h: 3 },
      refresh_interval: 60,
      config: { min: 0, max: 100, unit: '%' },
    });
    console.log('Widget added:', widget.id, widget.widget_type);

    // 4. List all widgets in the dashboard
    const widgets = await this.dashboards.listWidgets(dashboard.slug, ORG);
    console.log(`Dashboard has ${widgets.length} widget(s)`);

    // 5. Update the widget's refresh interval
    await this.dashboards.updateWidget(dashboard.slug, widget.title, {
      organization_name: ORG,
      refresh_interval: 300,
    });
    console.log('Widget refresh interval updated to 5 minutes');

    // 6. Remove a widget
    await this.dashboards.removeWidget(dashboard.slug, widget.title, ORG);
    console.log('Widget removed');

    // 7. List dashboards for the organization
    const page = await this.dashboards.list({
      organization_name: ORG,
      limit: 10,
      offset: 0,
    });
    console.log(`Organization has ${page.total} dashboard(s)`);

    // 8. Delete the dashboard (soft delete)
    await this.dashboards.delete(dashboard.slug, ORG);
    console.log('Dashboard deleted');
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
  providers: [DashboardDemo],
})
class AppModule {}

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  await app.get(DashboardDemo).run();
  await app.close();
}

bootstrap().catch(console.error);

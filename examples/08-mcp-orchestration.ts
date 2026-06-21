/**
 * Example 08 — Multi-Agent Coordinator (MCP)
 *
 * Demonstrates the MCP orchestration layer:
 *   - Routing a natural language query to the right analytics skill
 *   - Executing a named goal (multi-skill orchestration)
 *   - Running individual domain analyses (KPIs, revenue, sales, products)
 *   - Detecting anomalies and diagnosing performance decline
 *   - Rebuilding the skill index when new analytics are deployed
 */

import { Module, Injectable } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { FastBIModule, MCPService } from '../src';

const ORG = 'acme-corp';
const PERIOD = {
  organization_name: ORG,
  start_date: '2026-01-01',
  end_date: '2026-06-30',
};

@Injectable()
class MCPDemo {
  constructor(private readonly mcp: MCPService) {}

  async run() {
    // 1. Route a natural language query to the best-matching skill(s)
    const routes = await this.mcp.routeQuery({
      organization_name: ORG,
      query: 'What caused the revenue decline in the Northeast region?',
      max_skills: 3,
    });
    console.log('Matched skills:');
    routes.forEach((s) =>
      console.log(`  ${s.skill_name} (${s.category}) score=${s.score.toFixed(2)}`),
    );

    // 2. Execute a named goal — the coordinator fans out to all relevant skills
    const goalResult = await this.mcp.executeGoal({
      ...PERIOD,
      goal: 'diagnose_decline',
      dimension: 'region',
      max_skills: 5,
    });
    console.log('Goal execution result:', JSON.stringify(goalResult, null, 2));

    // 3. Full analysis — all domains in one call
    const full = await this.mcp.runFullAnalysis({ ...PERIOD, max_skills: 10 });
    console.log('Full analysis summary:', JSON.stringify(full, null, 2));

    // 4. Targeted KPI analysis
    const kpiAnalysis = await this.mcp.analyzeKPIs({
      ...PERIOD,
      dimension: 'category',
    });
    console.log('KPI analysis:', kpiAnalysis);

    // 5. Revenue analysis by channel
    const revenueAnalysis = await this.mcp.analyzeRevenue({
      ...PERIOD,
      dimension: 'channel',
    });
    console.log('Revenue by channel:', revenueAnalysis);

    // 6. Anomaly detection across the organization
    const anomalies = await this.mcp.detectAnomalies(PERIOD);
    console.log('Detected anomalies:', anomalies);

    // 7. Generate an AI narrative for the period (pure statistics, no LLM)
    const narrative = await this.mcp.generateNarrative({
      ...PERIOD,
      dimension: 'region',
    });
    console.log('MCP narrative:', narrative);

    // 8. Rebuild the skill index (run after deploying new analytics endpoints)
    const rebuild = await this.mcp.rebuildSkillIndex();
    console.log(`Skill index rebuilt: ${rebuild.total} skills indexed`);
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
  providers: [MCPDemo],
})
class AppModule {}

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  await app.get(MCPDemo).run();
  await app.close();
}

bootstrap().catch(console.error);

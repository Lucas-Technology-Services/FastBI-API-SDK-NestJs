/**
 * Example 07 — AI Analysis & Machine Learning
 *
 * Shows how to use the statistical AI engine (no external LLM):
 *   - Customer churn signals
 *   - Financial margin analysis
 *   - KPI deviation & correlation
 *   - BCG Matrix for product portfolio
 *   - Natural language sales queries
 *   - Linear regression training + prediction
 */

import { Module, Injectable } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { FastBIModule, AIService, SalesService, MLService } from '../src';

const ORG = 'acme-corp';
const PERIOD = { organization_name: ORG, start_date: '2026-01-01', end_date: '2026-06-30' };

@Injectable()
class AIDemo {
  constructor(
    private readonly ai: AIService,
    private readonly sales: SalesService,
    private readonly ml: MLService,
  ) {}

  async run() {
    // 1. Identify at-risk customers before they churn
    const atRisk = await this.ai.getAtRiskCustomers(PERIOD);
    console.log('At-risk customers:', JSON.stringify(atRisk, null, 2));

    // 2. Get a BCG matrix for the product portfolio
    const bcg = await this.ai.getBCGMatrix(PERIOD);
    console.log('BCG Matrix:', JSON.stringify(bcg, null, 2));

    // 3. Detect KPI deviations exceeding alert thresholds
    const deviations = await this.ai.getKPIDeviations(PERIOD);
    console.log('KPI Deviations:', JSON.stringify(deviations, null, 2));

    // 4. Find sustained deviations (not just one-off spikes)
    const sustained = await this.ai.getSustainedDeviations(PERIOD);
    console.log('Sustained deviations:', JSON.stringify(sustained, null, 2));

    // 5. Margin leak analysis — where are we losing gross margin?
    const leaks = await this.ai.getMarginLeaks(PERIOD);
    console.log('Margin leaks:', JSON.stringify(leaks, null, 2));

    // 6. Overall intelligence health score
    const health = await this.ai.getHealthScore(PERIOD);
    console.log('Intelligence health score:', health);

    // 7. Natural language query over sales data
    const answer = await this.sales.ask({
      organization_name: ORG,
      question: 'Which region had the highest revenue growth in Q1 2026?',
    });
    console.log('NL Answer:', answer.answer);
    if (answer.sql) console.log('Generated SQL:', answer.sql);

    // 8. Trend prediction via sales analyzer
    const trend = await this.sales.predict({
      organization_name: ORG,
      metric: 'monthly_revenue',
      horizon_days: 90,
    });
    console.log('Sales trend prediction:', trend);

    // 9. Train a linear regression model on historical data
    const { model_info } = await this.ml.train({
      organization_name: ORG,
      feature_column: 'ad_spend',
      target_column: 'revenue',
      data: [
        { ad_spend: 1000, revenue: 8500 },
        { ad_spend: 2000, revenue: 17200 },
        { ad_spend: 3000, revenue: 25800 },
        { ad_spend: 4000, revenue: 34100 },
        { ad_spend: 5000, revenue: 42500 },
      ],
    });
    console.log(
      `Model trained | R²: ${model_info.r_squared.toFixed(3)} | slope: ${model_info.slope.toFixed(2)}`,
    );

    // 10. Predict revenue for a given ad spend level
    const prediction = await this.ml.predict({
      organization_name: ORG,
      feature_value: 6000,
    });
    console.log(
      `Predicted revenue for $6 000 ad spend: $${prediction.prediction.toFixed(0)}` +
        ` (confidence: ${(prediction.confidence * 100).toFixed(1)}%)`,
    );

    // 11. Batch predict for multiple ad spend scenarios
    const batch = await this.ml.batchPredict({
      organization_name: ORG,
      feature_values: [5_000, 7_500, 10_000],
    });
    batch.predictions.forEach(({ feature_value, prediction: p }) => {
      console.log(`  $${feature_value} → $${p.toFixed(0)}`);
    });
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
  providers: [AIDemo],
})
class AppModule {}

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  await app.get(AIDemo).run();
  await app.close();
}

bootstrap().catch(console.error);

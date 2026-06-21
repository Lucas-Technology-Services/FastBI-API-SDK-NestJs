import { Controller, Get, Post, Query, Body } from '@nestjs/common';
import {
  AIService,
  AnalyticsService,
  SalesService,
  MLService,
  AIParams,
  SalesAskRequest,
  TrainModelRequest,
  PredictRequest,
  BatchPredictRequest,
} from '../../src';

@Controller('ai')
export class AIController {
  constructor(
    private readonly ai: AIService,
    private readonly analytics: AnalyticsService,
    private readonly sales: SalesService,
    private readonly ml: MLService,
  ) {}

  // ─── Customers ────────────────────────────────────────────────────────────

  @Get('customers/at-risk')
  atRisk(@Query() params: AIParams) {
    return this.ai.getAtRiskCustomers(params);
  }

  @Get('customers/segments')
  segments(@Query() params: AIParams) {
    return this.ai.getCustomerSegments(params);
  }

  @Get('customers/churn-signals')
  churnSignals(@Query() params: AIParams) {
    return this.ai.getChurnSignals(params);
  }

  @Get('customers/tiers')
  tiers(@Query() params: AIParams) {
    return this.ai.getCustomerTiers(params);
  }

  // ─── Financial ────────────────────────────────────────────────────────────

  @Get('financial/margin-leaks')
  marginLeaks(@Query() params: AIParams) {
    return this.ai.getMarginLeaks(params);
  }

  @Get('financial/margin-by-dimension')
  marginByDimension(@Query() params: AIParams) {
    return this.ai.getMarginByDimension(params);
  }

  @Get('financial/cogs-breakdown')
  cogsBreakdown(@Query() params: AIParams) {
    return this.ai.getCogsBreakdown(params);
  }

  @Get('financial/channel-profitability')
  channelProfitability(@Query() params: AIParams) {
    return this.ai.getChannelProfitability(params);
  }

  @Get('financial/period-comparison')
  periodComparison(@Query() params: AIParams) {
    return this.ai.getPeriodComparison(params);
  }

  // ─── KPIs ─────────────────────────────────────────────────────────────────

  @Get('kpis/deviations')
  kpiDeviations(@Query() params: AIParams) {
    return this.ai.getKPIDeviations(params);
  }

  @Get('kpis/sustained-deviations')
  sustainedDeviations(@Query() params: AIParams) {
    return this.ai.getSustainedDeviations(params);
  }

  @Get('kpis/trends')
  kpiTrends(@Query() params: AIParams) {
    return this.ai.getKPITrends(params);
  }

  @Get('kpis/correlations')
  kpiCorrelations(@Query() params: AIParams) {
    return this.ai.getKPICorrelations(params);
  }

  // ─── Products ─────────────────────────────────────────────────────────────

  @Get('products/bcg-matrix')
  bcgMatrix(@Query() params: AIParams) {
    return this.ai.getBCGMatrix(params);
  }

  @Get('products/underperforming')
  underperforming(@Query() params: AIParams) {
    return this.ai.getUnderperformingProducts(params);
  }

  @Get('products/lifecycle')
  lifecycle(@Query() params: AIParams) {
    return this.ai.getProductLifecycle(params);
  }

  // ─── Intelligence ─────────────────────────────────────────────────────────

  @Get('intelligence/health-score')
  healthScore(@Query() params: AIParams) {
    return this.ai.getHealthScore(params);
  }

  @Get('intelligence/active-insights')
  activeInsights(@Query() params: AIParams) {
    return this.ai.getActiveInsights(params);
  }

  @Get('intelligence/anomaly-severity')
  anomalySeverity(@Query() params: AIParams) {
    return this.ai.getAnomalySeverity(params);
  }

  // ─── Analytics ────────────────────────────────────────────────────────────

  @Get('analytics/revenue-insights')
  revenueInsights(@Query() params: AIParams) {
    return this.analytics.getRevenueInsights(params);
  }

  @Get('analytics/expansion-opportunities')
  expansionOpportunities(@Query() params: AIParams) {
    return this.analytics.getExpansionOpportunities(params);
  }

  @Post('analytics/forecast')
  forecast(@Body() dto: { organization_name: string; horizon_days: number; metric: string }) {
    return this.analytics.forecast(dto);
  }

  // ─── Sales (NLP) ──────────────────────────────────────────────────────────

  @Post('sales/ask')
  salesAsk(@Body() dto: SalesAskRequest) {
    return this.sales.ask(dto);
  }

  @Get('sales/insights')
  salesInsights(@Query('org') org: string) {
    return this.sales.getInsights(org);
  }

  // ─── ML ───────────────────────────────────────────────────────────────────

  @Post('ml/train')
  trainModel(@Body() dto: TrainModelRequest) {
    return this.ml.train(dto);
  }

  @Post('ml/predict')
  predict(@Body() dto: PredictRequest) {
    return this.ml.predict(dto);
  }

  @Post('ml/batch-predict')
  batchPredict(@Body() dto: BatchPredictRequest) {
    return this.ml.batchPredict(dto);
  }

  @Get('ml/info')
  mlInfo() {
    return this.ml.getModelInfo();
  }
}

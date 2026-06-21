import { Controller, Post, Body } from '@nestjs/common';
import {
  MCPService,
  MCPAnalyticsRequest,
  MCPExecuteGoalRequest,
  MCPRouteQueryRequest,
} from '../../src';

@Controller('mcp')
export class MCPController {
  constructor(private readonly mcp: MCPService) {}

  @Post('route')
  route(@Body() dto: MCPRouteQueryRequest) {
    return this.mcp.routeQuery(dto);
  }

  @Post('execute')
  execute(@Body() dto: MCPExecuteGoalRequest) {
    return this.mcp.executeGoal(dto);
  }

  @Post('analytics/kpis')
  analyzeKPIs(@Body() dto: MCPAnalyticsRequest) {
    return this.mcp.analyzeKPIs(dto);
  }

  @Post('analytics/revenue')
  analyzeRevenue(@Body() dto: MCPAnalyticsRequest) {
    return this.mcp.analyzeRevenue(dto);
  }

  @Post('analytics/full')
  fullAnalysis(@Body() dto: MCPAnalyticsRequest) {
    return this.mcp.runFullAnalysis(dto);
  }

  @Post('insights/anomalies')
  detectAnomalies(@Body() dto: MCPAnalyticsRequest) {
    return this.mcp.detectAnomalies(dto);
  }

  @Post('insights/decline')
  diagnoseDecline(@Body() dto: MCPAnalyticsRequest) {
    return this.mcp.diagnoseDecline(dto);
  }

  @Post('insights/narrative')
  generateNarrative(@Body() dto: MCPAnalyticsRequest) {
    return this.mcp.generateNarrative(dto);
  }

  @Post('rebuild')
  rebuild() {
    return this.mcp.rebuildSkillIndex();
  }
}

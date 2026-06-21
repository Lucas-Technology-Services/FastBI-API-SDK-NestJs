import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Query,
  Body,
  HttpCode,
} from '@nestjs/common';
import {
  ConnectionsService,
  RegisterConnectionRequest,
  ExecuteQueryRequest,
  BatchExecuteRequest,
  SaveQueryRequest,
} from '../../src';

@Controller('connections')
export class ConnectionsController {
  constructor(private readonly connections: ConnectionsService) {}

  @Post()
  register(@Body() dto: RegisterConnectionRequest) {
    return this.connections.register(dto);
  }

  @Get()
  list(@Query('org') organization_name: string, @Query('limit') limit = 20) {
    return this.connections.list({ organization_name, limit: +limit, offset: 0 });
  }

  @Delete(':name')
  @HttpCode(204)
  remove(@Param('name') name: string, @Query('org') org: string) {
    return this.connections.remove(name, org);
  }

  @Post(':name/test')
  test(@Param('name') name: string, @Query('org') org: string) {
    return this.connections.test(name, org);
  }

  @Get('stats')
  stats(@Query('org') org: string) {
    return this.connections.getStats(org);
  }

  @Post(':name/query')
  query(@Param('name') name: string, @Body() dto: ExecuteQueryRequest) {
    return this.connections.query(name, dto);
  }

  @Post(':name/query/validate')
  validateQuery(@Param('name') name: string, @Body() dto: ExecuteQueryRequest) {
    return this.connections.validateQuery(name, dto as never);
  }

  @Post(':name/query/estimate')
  estimateQuery(@Param('name') name: string, @Body() dto: ExecuteQueryRequest) {
    return this.connections.estimateQuery(name, dto as never);
  }

  @Get(':name/tables')
  listTables(@Param('name') name: string, @Query('org') org: string) {
    return this.connections.listTables(name, org);
  }

  @Get(':name/tables/:table/schema')
  getTableSchema(
    @Param('name') name: string,
    @Param('table') table: string,
    @Query('org') org: string,
  ) {
    return this.connections.getTableSchema(name, table, org);
  }

  @Post('query/batch')
  batchQuery(@Body() dto: BatchExecuteRequest) {
    return this.connections.batchQuery(dto);
  }

  @Get('cache/stats')
  cacheStats() {
    return this.connections.getCacheStats();
  }

  @Delete('cache')
  @HttpCode(204)
  flushCache() {
    return this.connections.flushCache();
  }

  @Post('saved-queries')
  saveQuery(@Body() dto: SaveQueryRequest) {
    return this.connections.saveQuery(dto);
  }

  @Get('saved-queries')
  listSavedQueries(@Query('org') org: string) {
    return this.connections.listSavedQueries(org);
  }

  @Delete('saved-queries/:name')
  @HttpCode(204)
  deleteSavedQuery(@Param('name') name: string, @Query('org') org: string) {
    return this.connections.deleteSavedQuery(name, org);
  }
}

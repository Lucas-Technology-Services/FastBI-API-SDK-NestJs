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
import { KPIsService, CreateKPIRequest, UpdateKPIRequest } from '../../src';

@Controller('kpis')
export class KPIsController {
  constructor(private readonly kpis: KPIsService) {}

  @Post()
  create(@Body() dto: CreateKPIRequest) {
    return this.kpis.create(dto);
  }

  @Get()
  list(
    @Query('org') organization_name: string,
    @Query('limit') limit = 20,
    @Query('offset') offset = 0,
  ) {
    return this.kpis.list({ organization_name, limit: +limit, offset: +offset });
  }

  @Get(':code')
  getByCode(@Param('code') code: string, @Query('org') org: string) {
    return this.kpis.getByCode(code, org);
  }

  @Get(':code/history')
  getHistory(@Param('code') code: string, @Query('org') org: string) {
    return this.kpis.getHistory(code, org);
  }

  @Put(':code')
  update(
    @Param('code') code: string,
    @Query('org') org: string,
    @Body() dto: UpdateKPIRequest,
  ) {
    return this.kpis.update(code, org, dto);
  }

  @Delete(':code')
  @HttpCode(204)
  remove(@Param('code') code: string, @Query('org') org: string) {
    return this.kpis.delete(code, org);
  }
}

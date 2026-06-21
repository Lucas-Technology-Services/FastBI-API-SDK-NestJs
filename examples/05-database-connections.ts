/**
 * Example 05 — Database Connections
 *
 * Shows how to register an external database, validate connectivity,
 * execute queries (single, validated, estimated, and batch), and
 * manage the query cache.
 */

import { Module, Injectable } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { FastBIModule, ConnectionsService } from '../src';

const ORG = 'acme-corp';
const CONN = 'prod-dw';

@Injectable()
class ConnectionsDemo {
  constructor(private readonly connections: ConnectionsService) {}

  async run() {
    // 1. Register the external data warehouse connection
    const conn = await this.connections.register({
      organization_name: ORG,
      connection_name: CONN,
      db_type: 'postgres',
      host: 'dw.internal.acme.com',
      port: 5432,
      database_name: 'analytics',
      username: 'reader',
      password: process.env.DW_PASSWORD ?? 'secret',
      ssl_mode: 'require',
      max_rows_limit: 5_000,
      query_timeout_seconds: 60,
    });
    console.log('Registered connection:', conn.connection_name, conn.db_type);

    // 2. Test connectivity
    const ping = await this.connections.test(CONN, ORG);
    console.log('Connectivity test:', ping.message);

    // 3. Discover available tables
    const tables = await this.connections.listTables(CONN, ORG);
    console.log('Tables found:', tables.slice(0, 5));

    // 4. Inspect the schema of one table
    if (tables.length > 0) {
      const schema = await this.connections.getTableSchema(CONN, tables[0], ORG);
      console.log(`Schema for "${schema.table_name}":`, schema.columns);
    }

    // 5. Validate a query before executing it
    const validation = await this.connections.validateQuery(CONN, {
      organization_name: ORG,
      query: 'SELECT region, SUM(amount) AS total FROM sales GROUP BY region',
    });
    console.log('Query valid:', validation.valid);

    // 6. Estimate result size (avoid accidentally pulling millions of rows)
    const estimate = await this.connections.estimateQuery(CONN, {
      organization_name: ORG,
      query: 'SELECT * FROM sales WHERE date >= $1',
    });
    console.log('Estimated rows:', estimate.estimated_rows);

    // 7. Execute a parameterized, cached query
    const result = await this.connections.query(CONN, {
      organization_name: ORG,
      query: 'SELECT region, SUM(amount) AS total FROM sales WHERE date >= $1 GROUP BY region',
      params: ['2026-01-01'],
      use_cache: true,
      cache_ttl_seconds: 3_600,
    });
    console.log(
      `Query returned ${result.row_count} rows in ${result.execution_time_ms}ms`,
    );

    // 8. Execute multiple queries in a single batch request
    const batch = await this.connections.batchQuery({
      organization_name: ORG,
      queries: [
        { connection_name: CONN, query: 'SELECT COUNT(*) AS n FROM sales' },
        {
          connection_name: CONN,
          query: 'SELECT AVG(amount) AS avg_sale FROM sales WHERE date >= $1',
          params: ['2026-01-01'],
        },
      ],
    });
    console.log('Batch results:', batch.results.map((r) => r.rows[0]));

    // 9. Save a frequently used query
    await this.connections.saveQuery({
      organization_name: ORG,
      connection_name: CONN,
      name: 'monthly-revenue-by-region',
      query_text:
        'SELECT region, SUM(amount) FROM sales WHERE date_trunc(\'month\', date) = $1 GROUP BY region',
      description: 'Revenue by region for a given month',
      category: 'finance',
    });
    console.log('Query saved');

    // 10. Check cache statistics
    const cacheStats = await this.connections.getCacheStats();
    console.log(
      `Cache: ${cacheStats.total_entries} entries | hit rate: ${(cacheStats.hit_rate * 100).toFixed(1)}%`,
    );

    // 11. Clean up — remove the connection when done
    await this.connections.remove(CONN, ORG);
    console.log('Connection removed');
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
  providers: [ConnectionsDemo],
})
class AppModule {}

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  await app.get(ConnectionsDemo).run();
  await app.close();
}

bootstrap().catch(console.error);

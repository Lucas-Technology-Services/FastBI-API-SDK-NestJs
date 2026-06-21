/**
 * Example 01 — Basic Authentication
 *
 * Shows how to bootstrap the FastBIModule, obtain a JWT token, and validate it.
 * In real apps you never call getToken() manually — the SDK refreshes it
 * automatically before every request.
 */

import { Module, Injectable } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { FastBIModule, AuthService } from '../src';

@Injectable()
class AuthDemo {
  constructor(private readonly auth: AuthService) {}

  async run() {
    // The SDK refreshes the token automatically; calling getToken() explicitly
    // is only needed if you want to inspect or forward the raw JWT.
    const token = await this.auth.getToken();
    console.log('JWT obtained:', token.slice(0, 20) + '…');

    // Validate an existing token (e.g., one received from a client).
    const result = await this.auth.validate(token);
    console.log('Validation result:', result);
    // → { message: 'SUCCESS', status: 'AUTHORIZED' }
  }
}

@Module({
  imports: [
    FastBIModule.forRoot({
      baseUrl: process.env.FASTBI_BASE_URL ?? 'http://localhost:3050',
      clientId: process.env.FASTBI_CLIENT_ID ?? 'lts_a7f_5202l',
      secret: process.env.FASTBI_SECRET ?? 'k9Hp4$mQ!2vN6rT1',
      tokenRefreshMarginSeconds: 60,
      timeoutMs: 10_000,
    }),
  ],
  providers: [AuthDemo],
})
class AppModule {}

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  await app.get(AuthDemo).run();
  await app.close();
}

bootstrap().catch(console.error);

import { Controller, Get } from '@nestjs/common';
import { AuthService, StreamService } from '../../src';

@Controller()
export class HealthController {
  constructor(
    private readonly auth: AuthService,
    private readonly stream: StreamService,
  ) {}

  @Get()
  async health() {
    const [token, streamHealth] = await Promise.allSettled([
      this.auth.getToken(),
      this.stream.getHealth(),
    ]);

    return {
      sdk: '@fastbi/sdk-nestjs',
      status: 'ok',
      fastbi_api: process.env.FASTBI_BASE_URL,
      auth: token.status === 'fulfilled' ? 'connected' : 'failed',
      streaming: streamHealth.status === 'fulfilled' ? streamHealth.value.status : 'unavailable',
      timestamp: new Date().toISOString(),
    };
  }
}

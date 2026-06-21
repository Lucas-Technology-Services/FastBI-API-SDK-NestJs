import { Injectable, Inject, Logger } from '@nestjs/common';
import axios, { AxiosInstance } from 'axios';
import { FastBIConfig, FASTBI_CONFIG } from '../fastbi.config';
import { TokenResponse, ValidateTokenResponse } from './auth.types';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);
  private readonly http: AxiosInstance;

  private cachedToken: string | null = null;
  private expiresAt: Date | null = null;

  constructor(@Inject(FASTBI_CONFIG) private readonly config: FastBIConfig) {
    this.http = axios.create({
      baseURL: config.baseUrl,
      timeout: config.timeoutMs ?? 30_000,
    });
  }

  /**
   * Returns a valid JWT, refreshing it transparently when it is about to expire.
   */
  async getToken(): Promise<string> {
    const marginMs = (this.config.tokenRefreshMarginSeconds ?? 60) * 1_000;
    const needsRefresh =
      !this.cachedToken ||
      !this.expiresAt ||
      this.expiresAt.getTime() - Date.now() < marginMs;

    if (needsRefresh) {
      await this.refresh();
    }

    return this.cachedToken!;
  }

  private async refresh(): Promise<void> {
    this.logger.debug('Refreshing FastBI JWT token');
    const response = await this.http.post<TokenResponse>('/api/v1/auth/token', {
      client_id: this.config.clientId,
      secret: this.config.secret,
    });
    this.cachedToken = response.data.token;
    this.expiresAt = new Date(response.data.expires_at);
  }

  async validate(token: string): Promise<ValidateTokenResponse> {
    const response = await this.http.post<ValidateTokenResponse>(
      '/api/v1/auth/validate',
      { token },
    );
    return response.data;
  }

  /** Clears the cached token, forcing a re-authentication on the next call. */
  invalidate(): void {
    this.cachedToken = null;
    this.expiresAt = null;
  }
}

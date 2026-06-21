export interface FastBIConfig {
  baseUrl: string;
  clientId: string;
  secret: string;
  /**
   * Token refresh margin in seconds before expiry. Defaults to 60s.
   */
  tokenRefreshMarginSeconds?: number;
  /**
   * Request timeout in milliseconds. Defaults to 30 000ms.
   */
  timeoutMs?: number;
}

export const FASTBI_CONFIG = Symbol('FASTBI_CONFIG');

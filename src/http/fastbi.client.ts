import { Injectable, Inject, Logger } from '@nestjs/common';
import axios, {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
} from 'axios';
import { FastBIConfig, FASTBI_CONFIG } from '../fastbi.config';
import { AuthService } from '../auth/auth.service';

@Injectable()
export class FastBIClient {
  private readonly logger = new Logger(FastBIClient.name);
  private readonly http: AxiosInstance;

  constructor(
    @Inject(FASTBI_CONFIG) private readonly config: FastBIConfig,
    private readonly authService: AuthService,
  ) {
    this.http = axios.create({
      baseURL: config.baseUrl,
      timeout: config.timeoutMs ?? 30_000,
      headers: { 'Content-Type': 'application/json' },
    });

    this.http.interceptors.request.use(async (req) => {
      const token = await this.authService.getToken();
      req.headers.Authorization = `Bearer ${token}`;
      return req;
    });

    this.http.interceptors.response.use(
      (res) => res,
      async (err) => {
        if (err.response?.status === 401) {
          this.authService.invalidate();
        }
        const message =
          err.response?.data?.error ?? err.message ?? 'Unknown FastBI error';
        const details = err.response?.data?.details;
        const error = new Error(message) as Error & {
          statusCode?: number;
          details?: string;
        };
        error.statusCode = err.response?.status;
        error.details = details;
        this.logger.error(`FastBI API error [${error.statusCode}]: ${message}`);
        throw error;
      },
    );
  }

  get<T>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.http.get<T>(url, config);
  }

  post<T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig,
  ): Promise<AxiosResponse<T>> {
    return this.http.post<T>(url, data, config);
  }

  put<T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig,
  ): Promise<AxiosResponse<T>> {
    return this.http.put<T>(url, data, config);
  }

  delete<T>(
    url: string,
    config?: AxiosRequestConfig,
  ): Promise<AxiosResponse<T>> {
    return this.http.delete<T>(url, config);
  }

  /** Returns the resolved base URL (useful for building SSE endpoint URLs). */
  getBaseUrl(): string {
    return this.config.baseUrl;
  }
}

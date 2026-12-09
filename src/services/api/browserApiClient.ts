import { strings } from '@/strings';

import type {
  ApiClientInterface,
  ApiRequestOptions,
} from './apiClientInterface';
import type { BrowserApiClientOptions } from './models/browserApiClientOptions';
import { parseApiResponse } from './response';

export class BrowserApiClient implements ApiClientInterface {

  constructor(
    private readonly prefix = '/api/backend',
    private readonly settings: BrowserApiClientOptions = {}
  ) {}

  // **************************************
  // MARK: - REQUEST AUTHENTICATED PROXY DATA
  // **************************************

  async request<T>(path: string, options: ApiRequestOptions = {}): Promise<T> {

    const response = await this.send(path, options, 'application/json');
    return parseApiResponse<T>(response);

  }

  // **************************************
  // MARK: - REQUEST AUTHENTICATED PROXY FILE
  // **************************************

  async requestFile(path: string, signal: AbortSignal): Promise<Response> {

    const response = await this.send(path, { signal }, '*/*');
    if (!response.ok) { await parseApiResponse<never>(response); }
    return response;

  }

  // **************************************
  // MARK: - SEND AUTHENTICATED PROXY REQUEST
  // **************************************

  private async send(path: string, options: ApiRequestOptions, accept: string): Promise<Response> {

    if (!path.startsWith('/') || path.startsWith('//') || path.includes('\\')) { throw new Error(strings.errors.invalidPath); }
    const headers = new Headers(options.headers);
    headers.set('accept', accept);
    const multipart = options.body instanceof FormData;
    if (options.body !== undefined && !multipart) { headers.set('content-type', 'application/json'); }
    const response = await fetch(`${this.prefix}${path === '/' ? '' : path}`, {
      ...options,
      headers,
      body:
        options.body === undefined
          ? undefined
          : multipart
            ? (options.body as FormData)
            : JSON.stringify(options.body),
      credentials: 'same-origin',
      cache: 'no-store',
    });
    if (
      response.status === 401 &&
      this.settings.redirectOnUnauthorized !== false &&
      typeof window !== 'undefined'
    ) {

      window.location.replace(
        `/login?redirectTo=${encodeURIComponent(window.location.pathname + window.location.search)}`,
      );

    }
    return response;

  }

}

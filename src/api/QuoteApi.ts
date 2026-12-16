import type { APIRequestContext, APIResponse } from '@playwright/test';
import type { QuoteInput } from '../testData';

/** Thin client for the quotes API. Returns raw responses so tests can assert on status and body. */
export class QuoteApi {
  private constructor(private readonly request: APIRequestContext, private readonly token: string) {}

  static async signIn(request: APIRequestContext, username: string, password: string): Promise<QuoteApi> {
    const res = await request.post('/api/login', { data: { username, password } });
    if (!res.ok()) throw new Error(`Login failed with ${res.status()}`);
    const { token } = (await res.json()) as { token: string };
    return new QuoteApi(request, token);
  }

  create(quote: QuoteInput): Promise<APIResponse> {
    return this.request.post('/api/quotes', { data: quote, headers: this.headers });
  }

  list(): Promise<APIResponse> {
    return this.request.get('/api/quotes', { headers: this.headers });
  }

  private get headers() {
    return { authorization: `Bearer ${this.token}` };
  }
}

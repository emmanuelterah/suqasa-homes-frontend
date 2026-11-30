import type { ContactRequest, MessageResponse } from '@suqasa/types';

import type { HttpClient } from '../http-client';

/** Public contact form endpoint. */
export class ContactApi {
  /**
   * @param http Shared transport.
   */
  constructor(private readonly http: HttpClient) {}

  /**
   * Submit an enquiry.
   * @param body The enquiry.
   * @param headers Optional forwarding headers such as X-Forwarded-For.
   * @returns Acknowledgement.
   */
  submit(body: ContactRequest, headers: Record<string, string> = {}): Promise<MessageResponse> {
    return this.http.request('POST', '/contact', { body, headers });
  }
}

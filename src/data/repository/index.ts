import { mockDataset } from '@/data/mock';
import { API_URL, IS_MOCK_LATENCY_ENABLED, MOCK_LATENCY_MS } from '@/shared/constants';

import { HttpRepository } from './HttpRepository';
import { MockRepository } from './MockRepository';

import type { DataRepository } from './DataRepository';

export type { DataRepository } from './DataRepository';
export { fetchJson } from './fetchJson';
export { HttpRepository } from './HttpRepository';
export { MockRepository } from './MockRepository';
export type { LatencyRange, MockRepositoryOptions } from './MockRepository';

/** The app-wide repository: the backend when it has an address, else the shipped catalogue. */
export const repository: DataRepository =
  API_URL === undefined
    ? new MockRepository({
        dataset: mockDataset,
        latency: IS_MOCK_LATENCY_ENABLED ? MOCK_LATENCY_MS : null,
      })
    : new HttpRepository({
        baseUrl: API_URL,
        fallback: new MockRepository({ dataset: mockDataset }),
      });

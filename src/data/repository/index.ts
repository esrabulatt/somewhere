import { mockDataset } from '@/data/mock';
import { IS_MOCK_LATENCY_ENABLED, MOCK_LATENCY_MS } from '@/shared/constants';

import { MockRepository } from './MockRepository';

import type { DataRepository } from './DataRepository';

export type { DataRepository } from './DataRepository';
export { MockRepository } from './MockRepository';
export type { LatencyRange, MockRepositoryOptions } from './MockRepository';

/** The app-wide repository. Replace this line to switch to a real API. */
export const repository: DataRepository = new MockRepository({
  dataset: mockDataset,
  latency: IS_MOCK_LATENCY_ENABLED ? MOCK_LATENCY_MS : null,
});

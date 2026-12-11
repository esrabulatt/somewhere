import { cities } from './cities';
import { experiences } from './experiences';
import { routes } from './routes';
import { vibes } from './vibes';

import type { DatasetInput } from '@/data/schemas';

/**
 * Raw mock catalogue. It is deliberately unparsed: the repository runs it through
 * `datasetSchema` the first time it is read, exactly like an API response would be.
 */
export const mockDataset: DatasetInput = { vibes, cities, routes, experiences };

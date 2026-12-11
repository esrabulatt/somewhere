import { z } from 'zod';

import { citySchema } from './city.schema';
import { findReferenceIssues } from './datasetReferences';
import { experienceSchema } from './experience.schema';
import { routeSchema } from './route.schema';
import { vibeSchema } from './vibe.schema';

/** The whole catalogue at once, including the references between its collections. */
export const datasetSchema = z
  .object({
    vibes: z.array(vibeSchema).min(1),
    cities: z.array(citySchema),
    routes: z.array(routeSchema),
    experiences: z.array(experienceSchema),
  })
  .superRefine((dataset, ctx) => {
    for (const issue of findReferenceIssues(dataset)) {
      ctx.addIssue({ code: 'custom', path: issue.path, message: issue.message });
    }
  });

export type Dataset = z.infer<typeof datasetSchema>;
export type DatasetInput = z.input<typeof datasetSchema>;

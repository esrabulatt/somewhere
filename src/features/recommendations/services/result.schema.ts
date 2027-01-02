import { z } from 'zod';

import {
  citySchema,
  idSchema,
  seasonSchema,
  transportModeSchema,
  travelerTypeSchema,
  travelStyleSchema,
} from '@/data';

import type { RecommendationResult } from '../engine';

const scoreSchema = z.number().min(0).max(100);
const vibeParams = z.object({ vibe: idSchema, score: scoreSchema });
const rangeParams = z.object({ min: z.int().positive(), max: z.int().positive() });
const noParams = z.record(z.string(), z.never());

const explanationSchema = z.discriminatedUnion('key', [
  z.object({
    key: z.enum(['recommendations.why.strongVibe', 'recommendations.why.goodVibe']),
    params: vibeParams,
  }),
  z.object({ key: z.literal('recommendations.caveat.weakVibe'), params: vibeParams }),
  z.object({ key: z.literal('recommendations.why.balancedMix'), params: noParams }),
  z.object({ key: z.literal('recommendations.why.closestMatch'), params: noParams }),
  z.object({ key: z.literal('recommendations.caveat.outsideAreas'), params: noParams }),
  z.object({
    key: z.enum(['recommendations.why.seasonMatch', 'recommendations.caveat.seasonMismatch']),
    params: z.object({ season: seasonSchema }),
  }),
  z.object({
    key: z.enum(['recommendations.why.durationMatch', 'recommendations.caveat.durationMismatch']),
    params: rangeParams,
  }),
  z.object({
    key: z.enum(['recommendations.why.travelersMatch', 'recommendations.caveat.travelersMismatch']),
    params: z.object({ travelers: travelerTypeSchema }),
  }),
  z.object({
    key: z.enum(['recommendations.why.styleMatch', 'recommendations.caveat.styleMismatch']),
    params: z.object({ style: travelStyleSchema }),
  }),
  z.object({
    key: z.literal('recommendations.caveat.transportMismatch'),
    params: z.object({ transport: transportModeSchema }),
  }),
]);

/** What `POST /recommendations` answers. */
export const recommendationResultsSchema: z.ZodType<RecommendationResult[]> = z.array(
  z.object({
    matchScore: scoreSchema,
    vibeScore: scoreSchema,
    preferenceScore: scoreSchema.nullable(),
    primaryVibeScore: scoreSchema,
    city: citySchema,
    relaxed: z.array(z.enum(['vibes', 'areas'])),
    matchedVibes: z.array(idSchema),
    reasons: z.array(explanationSchema),
    caveats: z.array(explanationSchema),
  }),
);

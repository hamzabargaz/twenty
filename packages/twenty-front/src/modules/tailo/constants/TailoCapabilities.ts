import { useTailoRecordCount } from '@/tailo/hooks/useTailoRecordCount';
import { type CapabilityRegistry, defineCapability } from '@tailo/react';
import { z } from 'zod';

// Host data a layout spec may bind to. Each `useValue` is a React hook.
export const TAILO_CAPABILITIES: CapabilityRegistry = {
  'companies.count': defineCapability({
    description: 'Number of companies',
    useValue: () => useTailoRecordCount({ objectNameSingular: 'company' }),
  }),
  'people.count': defineCapability({
    description: 'Number of people',
    useValue: () => useTailoRecordCount({ objectNameSingular: 'person' }),
  }),
  'opportunities.count': defineCapability({
    description: 'Number of opportunities, optionally in one stage',
    args: z.object({
      stage: z
        .enum(['NEW', 'SCREENING', 'MEETING', 'PROPOSAL', 'CUSTOMER'])
        .optional(),
    }),
    useValue: ({ stage }) =>
      useTailoRecordCount({
        objectNameSingular: 'opportunity',
        filter: stage ? { stage: { in: [stage] } } : undefined,
      }),
  }),
};

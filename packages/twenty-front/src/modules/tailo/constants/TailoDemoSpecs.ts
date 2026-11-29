import { type TailoDemoVersion } from '@/tailo/types/TailoDemoVersion';
import { buildSalesHomeSpec } from '@/tailo/utils/buildSalesHomeSpec';
import { LayoutSpec } from '@tailo/spec';

// Hand-written specs for the M1 demo (#6), standing in for what the agent will write.
export const TAILO_DEMO_SPECS: TailoDemoVersion[] = [
  {
    label: 'Sales home',
    spec: LayoutSpec.parse({
      specVersion: 1,
      ...buildSalesHomeSpec({
        calloutTitle: 'This week',
        calloutText: 'Follow up on every deal still in the New stage.',
        newDealsTitle: 'Deals in the New stage',
      }),
    }),
  },
  {
    label: 'Sales home, Arabic (RTL)',
    spec: LayoutSpec.parse({
      specVersion: 1,
      locale: 'ar-SA',
      direction: 'rtl',
      ...buildSalesHomeSpec({
        calloutTitle: 'هذا الأسبوع',
        calloutText: 'تابع كل الصفقات التي ما زالت في مرحلة «جديد».',
        newDealsTitle: 'صفقات في مرحلة «جديد»',
      }),
    }),
  },
];

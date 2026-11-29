import { GettingStartedOpenedSection } from '@/getting-started/components/GettingStartedOpenedSection';
import { NavigationDrawerOpenedSection } from '@/navigation-menu-item/display/sections/components/NavigationDrawerOpenedSection';
import { MainNavigationDrawerFavoritesSection } from '@/navigation/components/MainNavigationDrawerFavoritesSection';
import { MainNavigationDrawerWorkspaceSection } from '@/navigation/components/MainNavigationDrawerWorkspaceSection';
import { RecordIndexContent } from '@/object-record/record-index/components/RecordIndexContent';
import { RecordIndexPageHeader } from '@/object-record/record-index/components/RecordIndexPageHeader';
import { TailoCallout } from '@/tailo/components/TailoCallout';
import { type ComponentRegistry, defineComponent } from '@tailo/react';
import { z } from 'zod';

// Twenty components a layout spec may place in a slot, by name.
export const TAILO_COMPONENTS: ComponentRegistry = {
  NavOpenedRecords: defineComponent({
    component: NavigationDrawerOpenedSection,
    description: 'Navigation: records the user has open (nav.sections)',
  }),
  NavGettingStarted: defineComponent({
    component: GettingStartedOpenedSection,
    description: 'Navigation: the getting started checklist (nav.sections)',
  }),
  NavFavorites: defineComponent({
    component: MainNavigationDrawerFavoritesSection,
    description: 'Navigation: favorites (nav.sections)',
  }),
  NavWorkspace: defineComponent({
    component: MainNavigationDrawerWorkspaceSection,
    description: 'Navigation: the workspace objects (nav.sections)',
  }),
  RecordIndexHeader: defineComponent({
    component: RecordIndexPageHeader,
    description: 'Record list title and actions (records.header only)',
  }),
  RecordIndexTable: defineComponent({
    component: RecordIndexContent,
    description: 'The record table or board (records.main only)',
  }),
  Callout: defineComponent({
    component: TailoCallout,
    description: 'A short highlighted note',
    props: z.object({
      title: z.string().max(80).optional(),
      text: z.string().min(1).max(280),
    }),
  }),
};

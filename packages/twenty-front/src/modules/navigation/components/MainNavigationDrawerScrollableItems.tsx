import { GettingStartedOpenedSection } from '@/getting-started/components/GettingStartedOpenedSection';
import { useActiveNavigationMenuTab } from '@/navigation-menu-item/display/hooks/useActiveNavigationMenuTab';
import { NavigationDrawerOpenedSection } from '@/navigation-menu-item/display/sections/components/NavigationDrawerOpenedSection';
import { MainNavigationDrawerFavoritesSection } from '@/navigation/components/MainNavigationDrawerFavoritesSection';
import { MainNavigationDrawerWorkspaceSection } from '@/navigation/components/MainNavigationDrawerWorkspaceSection';
import { NavigationDrawerWorkspaceSectionSkeletonLoader } from '@/object-metadata/components/NavigationDrawerWorkspaceSectionSkeletonLoader';

import { styled } from '@linaria/react';
import { Slot } from '@tailo/react';
import { lazy, Suspense } from 'react';
import { isDefined } from 'twenty-shared/utils';

import { themeCssVariables } from 'twenty-ui/theme';

const NavigationMenuTabContent = lazy(() =>
  import('@/navigation-menu-item/display/containers/components/NavigationMenuTabContent').then(
    (module) => ({
      default: module.NavigationMenuTabContent,
    }),
  ),
);

const StyledScrollableItemsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${themeCssVariables.spacing[3]};
`;

export const MainNavigationDrawerScrollableItems = () => {
  const activeNavigationMenuTab = useActiveNavigationMenuTab();

  if (isDefined(activeNavigationMenuTab)) {
    return (
      <StyledScrollableItemsContainer>
        <NavigationDrawerOpenedSection />
        <GettingStartedOpenedSection />
        <Suspense fallback={<NavigationDrawerWorkspaceSectionSkeletonLoader />}>
          <NavigationMenuTabContent
            key={activeNavigationMenuTab.id}
            containerId={activeNavigationMenuTab.id}
          />
        </Suspense>
      </StyledScrollableItemsContainer>
    );
  }

  return (
    <StyledScrollableItemsContainer>
      <Slot name="nav.sections">
        <NavigationDrawerOpenedSection />
        <GettingStartedOpenedSection />
        <MainNavigationDrawerFavoritesSection />
        <MainNavigationDrawerWorkspaceSection />
      </Slot>
    </StyledScrollableItemsContainer>
  );
};

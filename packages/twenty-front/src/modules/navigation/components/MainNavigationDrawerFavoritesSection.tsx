import { NavigationDrawerWorkspaceSectionSkeletonLoader } from '@/object-metadata/components/NavigationDrawerWorkspaceSectionSkeletonLoader';
import { useIsFeatureEnabled } from '@/workspace/hooks/useIsFeatureEnabled';
import { FeatureFlagKey } from '~/generated-metadata/graphql';
import { lazy, Suspense } from 'react';

const FavoritesSectionDispatcher = lazy(() =>
  import('@/navigation-menu-item/display/sections/favorites/components/FavoritesSectionDispatcher').then(
    (module) => ({
      default: module.FavoritesSectionDispatcher,
    }),
  ),
);

// With the customizable sidebar, favorites live inside the workspace section.
export const MainNavigationDrawerFavoritesSection = () => {
  const isCustomizableSidebarEnabled = useIsFeatureEnabled(
    FeatureFlagKey.IS_CUSTOMIZABLE_SIDEBAR_ENABLED,
  );

  if (isCustomizableSidebarEnabled) {
    return null;
  }

  return (
    <Suspense fallback={<NavigationDrawerWorkspaceSectionSkeletonLoader />}>
      <FavoritesSectionDispatcher />
    </Suspense>
  );
};

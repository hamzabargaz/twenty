import { currentWorkspaceMemberState } from '@/auth/states/currentWorkspaceMemberState';
import { isAppLocale } from '@/tailo/utils/isAppLocale';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';
import { i18n } from '@lingui/core';
import { useCallback, useEffect } from 'react';
import { SOURCE_LOCALE } from 'twenty-shared/translations';
import { dynamicActivate } from '~/utils/i18n/dynamicActivate';

// Switches Twenty's translations to the spec's locale, and back to the user's own on rollback.
export const useTailoLocaleSync = (specLocale: string | undefined) => {
  const currentWorkspaceMember = useAtomStateValue(currentWorkspaceMemberState);
  const userLocale = currentWorkspaceMember?.locale;

  const handleLocaleChange = useCallback(
    (locale: string | undefined) => {
      const target = locale ?? userLocale ?? SOURCE_LOCALE;
      if (isAppLocale(target)) {
        dynamicActivate(target);
      }
    },
    [userLocale],
  );

  // Twenty applies the user's saved locale when it loads them; while the spec sets one, it wins.
  useEffect(() => {
    if (specLocale === undefined || !isAppLocale(specLocale)) {
      return;
    }
    return i18n.on('change', () => {
      if (i18n.locale !== specLocale) {
        dynamicActivate(specLocale);
      }
    });
  }, [specLocale]);

  return handleLocaleChange;
};

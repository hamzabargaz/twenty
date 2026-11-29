import { currentWorkspaceMemberState } from '@/auth/states/currentWorkspaceMemberState';
import { TailoDemoPanel } from '@/tailo/components/TailoDemoPanel';
import { TAILO_CAPABILITIES } from '@/tailo/constants/TailoCapabilities';
import { TAILO_COMPONENTS } from '@/tailo/constants/TailoComponents';
import { TAILO_WIDGETS } from '@/tailo/constants/TailoWidgets';
import { useTailoDemoHistory } from '@/tailo/hooks/useTailoDemoHistory';
import { useTailoLocaleSync } from '@/tailo/hooks/useTailoLocaleSync';
import { type TailoDemoVersion } from '@/tailo/types/TailoDemoVersion';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';
import { type SlotError, TailoProvider } from '@tailo/react';
import { type ReactNode, useCallback, useState } from 'react';
import { isDefined } from 'twenty-shared/utils';

type TailoDemoProviderProps = {
  children: ReactNode;
};

// The demo only renders layouts so far; it does not call the Tailo API.
const TAILO_API_URL = 'http://localhost:8787';
const getTailoToken = () =>
  Promise.reject(
    new Error('The Twenty demo is not connected to the Tailo API'),
  );

export const TailoDemoProvider = ({ children }: TailoDemoProviderProps) => {
  const currentWorkspaceMember = useAtomStateValue(currentWorkspaceMemberState);
  const {
    currentVersion,
    versionCount,
    applyVersion,
    rollback,
    resetToHostDefault,
  } = useTailoDemoHistory();
  const [slotErrors, setSlotErrors] = useState<Record<string, SlotError>>({});
  const handleLocaleChange = useTailoLocaleSync(currentVersion?.spec.locale);

  const handleSlotError = useCallback((error: SlotError) => {
    const key = `${error.slot}/${error.entryId}`;
    // oxlint-disable-next-line no-console
    console.warn(`[Tailo] skipped ${key} (${error.code}): ${error.message}`);
    setSlotErrors((errors) => ({ ...errors, [key]: error }));
  }, []);

  const handleApplyVersion = (version: TailoDemoVersion) => {
    setSlotErrors({});
    applyVersion(version);
  };

  const handleRollback = () => {
    setSlotErrors({});
    rollback();
  };

  const handleResetToHostDefault = () => {
    setSlotErrors({});
    resetToHostDefault();
  };

  return (
    <TailoProvider
      apiUrl={TAILO_API_URL}
      getToken={getTailoToken}
      spec={currentVersion?.spec}
      components={TAILO_COMPONENTS}
      capabilities={TAILO_CAPABILITIES}
      widgets={TAILO_WIDGETS}
      onSlotError={handleSlotError}
      onLocaleChange={handleLocaleChange}
    >
      {children}
      {isDefined(currentWorkspaceMember) && (
        <TailoDemoPanel
          currentVersion={currentVersion}
          versionCount={versionCount}
          slotErrors={Object.values(slotErrors)}
          onApplyVersion={handleApplyVersion}
          onRollback={handleRollback}
          onResetToHostDefault={handleResetToHostDefault}
        />
      )}
    </TailoProvider>
  );
};

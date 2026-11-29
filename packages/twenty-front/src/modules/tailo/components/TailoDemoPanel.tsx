import { TAILO_DEMO_SPECS } from '@/tailo/constants/TailoDemoSpecs';
import { type TailoDemoVersion } from '@/tailo/types/TailoDemoVersion';
import { styled } from '@linaria/react';
import { type SlotError } from '@tailo/react';
import { LayoutSpec } from '@tailo/spec';
import { useState } from 'react';
import { Button } from 'twenty-ui/primitives/input';
import { themeCssVariables } from 'twenty-ui/theme';

type TailoDemoPanelProps = {
  currentVersion: TailoDemoVersion | undefined;
  versionCount: number;
  slotErrors: SlotError[];
  onApplyVersion: (version: TailoDemoVersion) => void;
  onRollback: () => void;
  onResetToHostDefault: () => void;
};

const StyledPanel = styled.div`
  background: ${themeCssVariables.background.primary};
  border: 1px solid ${themeCssVariables.border.color.medium};
  border-radius: ${themeCssVariables.border.radius.md};
  bottom: ${themeCssVariables.spacing[4]};
  box-shadow: ${themeCssVariables.boxShadow.strong};
  color: ${themeCssVariables.font.color.primary};
  display: flex;
  flex-direction: column;
  font-size: ${themeCssVariables.font.size.sm};
  gap: ${themeCssVariables.spacing[2]};
  inset-inline-end: ${themeCssVariables.spacing[4]};
  max-width: 360px;
  padding: ${themeCssVariables.spacing[3]};
  position: fixed;
  z-index: 1000;
`;

const StyledRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${themeCssVariables.spacing[2]};
`;

const StyledStatus = styled.div`
  color: ${themeCssVariables.font.color.secondary};
`;

const StyledTextArea = styled.textarea`
  background: ${themeCssVariables.background.secondary};
  border: 1px solid ${themeCssVariables.border.color.medium};
  border-radius: ${themeCssVariables.border.radius.sm};
  color: ${themeCssVariables.font.color.primary};
  direction: ltr;
  font-family: monospace;
  font-size: ${themeCssVariables.font.size.xs};
  height: 160px;
  padding: ${themeCssVariables.spacing[2]};
  resize: vertical;
`;

const StyledError = styled.div`
  color: ${themeCssVariables.color.red};
  overflow-wrap: anywhere;
`;

const toJson = (version: TailoDemoVersion | undefined) =>
  JSON.stringify((version ?? TAILO_DEMO_SPECS[0])?.spec, null, 2);

const parseDraft = (draft: string) => {
  try {
    return LayoutSpec.safeParse(JSON.parse(draft));
  } catch (error) {
    return { success: false as const, message: String(error) };
  }
};

// Dev-only switcher for the M1 demo: apply a hand-written spec, roll back, edit JSON.
export const TailoDemoPanel = ({
  currentVersion,
  versionCount,
  slotErrors,
  onApplyVersion,
  onRollback,
  onResetToHostDefault,
}: TailoDemoPanelProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState<string>();
  const [draftError, setDraftError] = useState<string>();

  if (!isOpen) {
    return (
      <StyledPanel>
        <Button size="sm" variant="ghost" onClick={() => setIsOpen(true)}>
          {`Tailo · ${versionCount === 0 ? 'host default' : `v${versionCount}`}`}
        </Button>
      </StyledPanel>
    );
  }

  const applyDraft = () => {
    const parsed = parseDraft(draft ?? toJson(currentVersion));
    if (parsed.success) {
      setDraftError(undefined);
      onApplyVersion({ label: 'Edited JSON', spec: parsed.data });
      return;
    }
    const issue = 'error' in parsed ? parsed.error.issues[0] : undefined;
    setDraftError(
      issue
        ? `${issue.path.join('.') || 'spec'}: ${issue.message}`
        : 'message' in parsed
          ? parsed.message
          : 'Invalid spec',
    );
  };

  return (
    <StyledPanel>
      <StyledRow>
        <strong>Tailo demo</strong>
        <StyledStatus>
          {currentVersion
            ? `v${versionCount}: ${currentVersion.label}`
            : 'Host default, no spec'}
        </StyledStatus>
      </StyledRow>
      <StyledRow>
        {TAILO_DEMO_SPECS.map((version) => (
          <Button
            key={version.label}
            size="sm"
            variant="outline"
            onClick={() => onApplyVersion(version)}
          >
            {version.label}
          </Button>
        ))}
      </StyledRow>
      <StyledRow>
        <Button
          size="sm"
          variant="soft"
          disabled={versionCount === 0}
          onClick={onRollback}
        >
          Roll back
        </Button>
        <Button
          size="sm"
          variant="ghost"
          disabled={versionCount === 0}
          onClick={onResetToHostDefault}
        >
          Host default
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setIsOpen(false)}>
          Close
        </Button>
      </StyledRow>
      <StyledTextArea
        aria-label="Layout spec JSON"
        spellCheck={false}
        value={draft ?? toJson(currentVersion)}
        onChange={(event) => setDraft(event.target.value)}
      />
      <StyledRow>
        <Button size="sm" variant="outline" onClick={applyDraft}>
          Apply JSON
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => {
            setDraft(undefined);
            setDraftError(undefined);
          }}
        >
          Revert edits
        </Button>
      </StyledRow>
      {draftError && <StyledError>{draftError}</StyledError>}
      {slotErrors.map((error) => (
        <StyledError key={`${error.slot}/${error.entryId}`}>
          {`Skipped ${error.slot} / ${error.entryId}: ${error.message}`}
        </StyledError>
      ))}
    </StyledPanel>
  );
};

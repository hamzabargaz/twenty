import { type TailoDemoVersion } from '@/tailo/types/TailoDemoVersion';
import { LayoutSpec } from '@tailo/spec';
import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'tailo/demoHistory';
const MAX_VERSIONS = 20;

const parseVersion = (value: unknown): TailoDemoVersion[] => {
  if (typeof value !== 'object' || value === null || !('label' in value)) {
    return [];
  }
  const spec = LayoutSpec.safeParse('spec' in value ? value.spec : undefined);
  return typeof value.label === 'string' && spec.success
    ? [{ label: value.label, spec: spec.data }]
    : [];
};

const readHistory = (): TailoDemoVersion[] => {
  try {
    const stored: unknown = JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? '[]',
    );
    return Array.isArray(stored) ? stored.flatMap(parseVersion) : [];
  } catch {
    return [];
  }
};

// Local version history until the demo talks to the Tailo API (#5).
export const useTailoDemoHistory = () => {
  const [history, setHistory] = useState(readHistory);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  }, [history]);

  const applyVersion = useCallback((version: TailoDemoVersion) => {
    setHistory((versions) => [...versions, version].slice(-MAX_VERSIONS));
  }, []);

  const rollback = useCallback(() => {
    setHistory((versions) => versions.slice(0, -1));
  }, []);

  const resetToHostDefault = useCallback(() => {
    setHistory([]);
  }, []);

  return {
    currentVersion: history.at(-1),
    versionCount: history.length,
    applyVersion,
    rollback,
    resetToHostDefault,
  };
};

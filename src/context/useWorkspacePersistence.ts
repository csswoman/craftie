import { useCallback, useEffect, useRef, useState } from 'react';

import type { EditablePaletteState } from '@lib/color/editablePalette';
import type { ExtractedColor } from '@lib/color/imageExtractor';
import type { PaletteType } from '@lib/color/paletteClassification';
import { decodeShareSnapshot } from '@lib/studio/shareLink';
import { findStyleById } from '@lib/styles/presets';
import {
  deserializeWorkspace,
  serializeWorkspace,
  type WorkspaceSnapshot,
} from '@lib/studio/workspaceSnapshot';

import { writeCurrentProjectId } from '@/lib/browser/currentProject';
import { clearShareHash, readShareHash } from '@/lib/browser/shareUrl';
import { readStyleParam } from '@/lib/browser/styleParam';
import { readWorkspaceSnapshot, writeWorkspaceSnapshot } from '@/lib/browser/workspaceStorage';
import {
  extrasFromSnapshot,
  sameExtras,
  type RestoredSnapshotExtras,
  type SnapshotExtras,
} from '@/context/snapshotExtras';

type PersistenceInput = {
  editable: EditablePaletteState;
  extractedColors: ExtractedColor[];
  paletteType: PaletteType | undefined;
  illustrationSeed: number;
  offerDraft: boolean;
  /** Restores the palette state from a snapshot read on mount. Must be stable. */
  onHydrate: (snapshot: WorkspaceSnapshot) => void;
};

/**
 * Owns hydration (share hash / localStorage), debounced autosave, the
 * share snapshot and the typography / canvas extras that travel with it.
 */
export function useWorkspacePersistence({
  editable,
  extractedColors,
  paletteType,
  illustrationSeed,
  offerDraft,
  onHydrate,
}: PersistenceInput) {
  const {
    tokenOverridesByTheme,
    clearedSemanticTokens,
    roleNames,
    lockedRolesByTheme,
    savedVibrancy,
    neutralStyle,
    forcedStatusSources,
    forcedStatusColors,
  } = editable;

  // Consume the URL and read the draft once, including during Strict Mode's
  // second run of the mount effects.
  const hydratedRef = useRef(false);
  const [pendingDraft, setPendingDraft] = useState<WorkspaceSnapshot | null>(null);
  const forgetPendingDraft = useCallback(() => setPendingDraft(null), []);
  const [snapshotExtras, setSnapshotExtrasState] = useState<SnapshotExtras>({});
  const setSnapshotExtras = useCallback((next: SnapshotExtras) => {
    setSnapshotExtrasState((current) => (sameExtras(current, next) ? current : next));
  }, []);
  const [restoredExtras, setRestoredExtras] = useState<RestoredSnapshotExtras | null>(null);
  const restoreCounterRef = useRef(0);
  const restoreExtras = useCallback((snapshot: WorkspaceSnapshot) => {
    const extras = extrasFromSnapshot(snapshot);
    restoreCounterRef.current += 1;
    setSnapshotExtrasState(extras);
    setRestoredExtras({ extras, token: restoreCounterRef.current });
  }, []);

  useEffect(() => {
    if (hydratedRef.current) return;
    hydratedRef.current = true;
    // A valid `#p=...` share hash takes precedence over the stored snapshot so
    // an opened link always wins over whatever the visitor had locally.
    const shareHash = readShareHash();
    const shared = shareHash ? decodeShareSnapshot(shareHash) : null;
    if (shareHash) clearShareHash();
    if (offerDraft && (shared || findStyleById(readStyleParam()))) {
      // An explicit entry replaces the draft and must not inherit its project.
      writeCurrentProjectId(null);
      // The studio controller opens an explicitly requested style.
      if (!shared) return;
    }

    const snapshot = shared ?? deserializeWorkspace(readWorkspaceSnapshot());
    if (offerDraft && !shared) {
      if (snapshot?.extractedColors.length) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setPendingDraft(snapshot);
      } else {
        writeCurrentProjectId(null);
      }
      return;
    }
    if (snapshot) {
      // Restore client-only persisted state once the browser document exists.
      onHydrate(snapshot);
      restoreExtras(snapshot);
    }
  }, [offerDraft, onHydrate, restoreExtras]);

  // Debounced autosave only writes real palettes. The welcome screen leaves
  // a pending draft intact while the visitor decides what to do with it.
  useEffect(() => {
    if (extractedColors.length === 0) return;

    const timeout = setTimeout(() => {
      writeWorkspaceSnapshot(
        serializeWorkspace({
          tokenOverridesByTheme,
          clearedSemanticTokens,
          roleNames,
          lockedRolesByTheme,
          savedVibrancy,
          neutralStyle,
          forcedStatusSources,
          forcedStatusColors,
          extractedColors,
          paletteType,
          illustrationSeed,
          ...snapshotExtras,
        }),
      );
    }, 500);

    return () => clearTimeout(timeout);
  }, [
    tokenOverridesByTheme,
    clearedSemanticTokens,
    roleNames,
    lockedRolesByTheme,
    savedVibrancy,
    neutralStyle,
    forcedStatusSources,
    forcedStatusColors,
    extractedColors,
    paletteType,
    illustrationSeed,
    snapshotExtras,
  ]);

  // Current serializable snapshot, for share links and any other consumer that
  // needs the full persistable state without reaching into private sub-state.
  const getShareSnapshot = useCallback(
    (): WorkspaceSnapshot => ({
      tokenOverridesByTheme,
      clearedSemanticTokens,
      roleNames,
      lockedRolesByTheme,
      savedVibrancy,
      neutralStyle,
      forcedStatusSources,
      forcedStatusColors,
      extractedColors,
      paletteType,
      illustrationSeed,
      ...snapshotExtras,
    }),
    [
      snapshotExtras,
      tokenOverridesByTheme,
      clearedSemanticTokens,
      roleNames,
      lockedRolesByTheme,
      savedVibrancy,
      neutralStyle,
      forcedStatusSources,
      forcedStatusColors,
      extractedColors,
      paletteType,
      illustrationSeed,
    ],
  );

  return { getShareSnapshot, setSnapshotExtras, restoredExtras, restoreExtras, pendingDraft, forgetPendingDraft };
}

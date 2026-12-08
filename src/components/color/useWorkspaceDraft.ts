'use client';

import { useEffect } from 'react';

import type { LocalProject } from '@lib/studio/projectModel';
import type { WorkspaceSnapshot } from '@lib/studio/workspaceSnapshot';
import { useLocalProjects } from '@/components/projects/useLocalProjects';
import { useRolePalette } from '@/context/RolePaletteContext';

export function useWorkspaceDraft(
  hasWorkspace: boolean,
  getSnapshot: () => WorkspaceSnapshot,
  resetWorkspace: () => void,
  openProjectSnapshot: (project: LocalProject) => void,
) {
  const { applySnapshot, pendingDraft, forgetPendingDraft } = useRolePalette();
  const projects = useLocalProjects(getSnapshot, hasWorkspace && !pendingDraft);
  const { closeCurrent, setCurrent } = projects;

  useEffect(() => {
    // Starting from a new source after dismissing the prompt replaces the draft.
    // Detach its project before the new workspace can autosave into it.
    if (hasWorkspace && pendingDraft) {
      closeCurrent();
      forgetPendingDraft();
    }
  }, [closeCurrent, forgetPendingDraft, hasWorkspace, pendingDraft]);

  return {
    projects,
    hasPendingDraft: pendingDraft !== null,
    openProject(project: LocalProject) {
      forgetPendingDraft();
      openProjectSnapshot(project);
      setCurrent(project.id);
    },
    resume() {
      if (!pendingDraft) return;
      applySnapshot(pendingDraft);
      forgetPendingDraft();
    },
    startOver() {
      closeCurrent();
      forgetPendingDraft();
      resetWorkspace();
    },
  };
}

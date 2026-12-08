'use client';

import { useEffect, useRef, useState } from 'react';

import { Button } from '@/components/ui/Button';
import { useT } from '@/context/I18nContext';

type ResumeDraftDialogProps = {
  onResume: () => void;
  onStartOver: () => void;
};

export function ResumeDraftDialog({ onResume, onStartOver }: ResumeDraftDialogProps) {
  const t = useT();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <>
      {dismissed ? (
        <Button variant="ghost" className="mt-3" onClick={() => dialogRef.current?.showModal()}>
          {t('start.draft.open')}
        </Button>
      ) : null}
      <dialog
        ref={dialogRef}
        aria-labelledby="resume-draft-title"
        aria-describedby="resume-draft-description"
        onClose={({ currentTarget }) => {
          const action = currentTarget.returnValue;
          currentTarget.returnValue = '';
          if (action === 'resume') onResume();
          else if (action === 'start-over') onStartOver();
          else setDismissed(true);
        }}
        className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-sm overflow-auto overscroll-contain rounded-xl border border-border bg-surface p-5 text-ink shadow-[var(--shadow-float)] backdrop:overflow-hidden backdrop:overscroll-contain backdrop:bg-ink/20"
      >
        <h1 id="resume-draft-title" className="text-chrome-title">{t('start.draft.title')}</h1>
        <p id="resume-draft-description" className="mt-2 text-chrome-body leading-relaxed text-muted">
          {t('start.draft.description')}
        </p>
        <form method="dialog" className="mt-5 flex flex-wrap justify-end gap-2">
          <Button type="submit" value="resume" autoFocus className="min-h-11">
            {t('start.draft.resume')}
          </Button>
          <Button type="submit" value="start-over" variant="ghost" className="min-h-11">
            {t('start.draft.startOver')}
          </Button>
        </form>
      </dialog>
    </>
  );
}

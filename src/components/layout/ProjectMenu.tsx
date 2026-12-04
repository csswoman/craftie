'use client';

import { BookOpen, ChevronDown, FolderOpen } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';

import type { ProjectSaveStatus } from '@/components/projects/useLocalProjects';
import { HELP_ITEMS } from '@/components/layout/workspaceHelp';
import { ThemeToggle } from '@/components/theme/ThemeToggle';
import { useT } from '@/context/I18nContext';
import type { MessageKey } from '@lib/i18n/translate';

const SAVE_STATUS_KEY: Record<ProjectSaveStatus, MessageKey> = {
  idle: 'header.draft',
  saving: 'header.saving',
  saved: 'header.saved',
  error: 'header.saveError',
};

const ITEM_CLASS =
  'flex min-h-12 w-full items-center gap-3 rounded-lg px-3 text-chrome-body font-semibold text-ink transition-colors hover:bg-surface-raised focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/25';

/**
 * Project name and save state in the header. It opens a menu with the
 * project list, docs, theme and the quick guide, so the header keeps only
 * the steps, language and export.
 */
export function ProjectMenu({
  projectName,
  saveStatus,
  onOpenMyProjects,
}: {
  projectName: string | null;
  saveStatus: ProjectSaveStatus;
  onOpenMyProjects: () => void;
}) {
  const t = useT();
  const menuId = useId();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function handlePointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      setOpen(false);
      triggerRef.current?.focus();
    }
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const status = projectName ? t(SAVE_STATUS_KEY[saveStatus]) : t('header.draft');

  return (
    <div ref={rootRef} className="relative min-w-0">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((value) => !value)}
        className="flex min-h-11 min-w-0 items-center gap-2.5 rounded-lg px-2 text-chrome-label transition-colors hover:bg-surface-raised focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/25"
      >
        <span className="truncate text-[0.9375rem] font-bold text-ink">{projectName ?? t('header.untitled')}</span>
        <span role="status" className={`hidden shrink-0 sm:inline ${saveStatus === 'error' ? 'font-semibold text-fail' : 'text-muted'}`}>
          {status}
        </span>
        <ChevronDown className={`size-3.5 shrink-0 text-muted transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      {open ? (
        <div
          id={menuId}
          className="absolute left-0 top-full z-dropdown mt-1.5 w-[min(100vw-2rem,340px)] rounded-xl border border-border bg-bg p-1.5"
          style={{ boxShadow: 'var(--shadow-float)' }}
        >
          <button
            type="button"
            className={ITEM_CLASS}
            onClick={() => {
              setOpen(false);
              onOpenMyProjects();
            }}
          >
            <FolderOpen className="size-4.5 text-muted" aria-hidden="true" strokeWidth={1.8} />
            {t('header.myProjects')}
          </button>
          <Link href="/docs" className={ITEM_CLASS}>
            <BookOpen className="size-4.5 text-muted" aria-hidden="true" strokeWidth={1.8} />
            {t('header.docs')}
          </Link>
          <ThemeToggle variant="menu" />

          <div className="mt-1.5 border-t border-line px-3 pb-1.5 pt-2.5">
            <p className="text-chrome-label font-semibold text-ink">{t('header.quickGuide')}</p>
            <ul className="mt-2 space-y-1.5" aria-label={t('header.featuresAria')}>
              {HELP_ITEMS.map(({ icon: Icon, labelKey, descriptionKey }) => (
                <li key={labelKey} className="flex items-start gap-2 text-chrome-caption leading-snug">
                  <Icon className="mt-0.5 size-4 shrink-0 text-muted" aria-hidden="true" strokeWidth={1.8} />
                  <span className="min-w-0">
                    <span className="font-semibold text-ink">{t(labelKey)}:</span>{' '}
                    <span className="text-muted">{t(descriptionKey)}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </div>
  );
}

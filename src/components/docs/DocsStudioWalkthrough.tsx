'use client';

import Link from 'next/link';

import { useI18n, useT } from '@/context/I18nContext';

const STEPS_ES = [
  {
    title: 'Inspiración',
    body: 'Estilo curado, imagen local (JPG/PNG/WebP) o un color HEX.',
    detail: 'Vacío → «Explorar estilos», subir imagen o «Partir de un color».',
  },
  {
    title: 'Paso 1 · Colores',
    body: 'Paleta de marca a todo el ancho; Sistema (fundaciones, estados) y Acentos (6 slots) en «Colores del sistema».',
    detail: 'Paleta · Tonos · Diseños en la barra del lienzo.',
  },
  {
    title: 'Guía de marca',
    body: 'Abre la vista previa con «Ver guía de marca» (Ctrl/⌘+Enter).',
    detail: 'Progreso «X de 7 listos» al final de «Colores del sistema».',
  },
  {
    title: 'Revisar, guardar y exportar',
    body: 'Tipografía, maquetas, Mis proyectos (menú del nombre del proyecto) y Exportar.',
    detail: 'Exportar se activa con primary, background y on-background.',
  },
] as const;

const STEPS_EN = [
  {
    title: 'Inspiration',
    body: 'Curated style, local image (JPG/PNG/WebP), or a HEX color.',
    detail: 'Empty → "Explore styles", upload image, or "Start from color".',
  },
  {
    title: 'Step 1 · Colors',
    body: 'Full-width brand palette; System (foundations, statuses) and Accents (6 slots) in "System colors".',
    detail: 'Palette · Tones · Layouts in the canvas toolbar.',
  },
  {
    title: 'Brand Guide',
    body: 'Open preview with "View brand guide" (Ctrl/⌘+Enter).',
    detail: 'Progress "X of 7 ready" at the end of "System colors".',
  },
  {
    title: 'Review, Save, and Export',
    body: 'Typography, mockups, My projects (project name menu), and Export.',
    detail: 'Export enables when primary, background, and on-background exist.',
  },
] as const;

export function DocsStudioWalkthrough() {
  const { locale } = useI18n();
  const t = useT();
  const steps = locale === 'en' ? STEPS_EN : STEPS_ES;

  return (
    <section
      aria-labelledby="docs-flow-title"
      className="overflow-hidden rounded-xl border border-border bg-surface"
    >
      <div className="border-b border-border px-4 py-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="docs-flow-title" className="text-sm font-bold text-ink">
              {t('docs.walkthrough.title')}
            </h2>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">
              {t('docs.walkthrough.lead')}
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center rounded-lg bg-primary px-4 py-2 text-sm font-bold text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/25"
          >
            {t('docs.walkthrough.openStudio')}
          </Link>
        </div>
      </div>

      <ol className="grid divide-y divide-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="p-4 sm:border-b sm:border-border sm:p-5 lg:border-b-0 lg:border-r lg:last:border-r-0 sm:odd:border-r"
          >
            <p className="font-mono text-xs font-semibold text-primary">{String(index + 1).padStart(2, '0')}</p>
            <h3 className="mt-2 text-base font-bold text-ink">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
            <p className="mt-3 text-xs leading-relaxed text-muted">{step.detail}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

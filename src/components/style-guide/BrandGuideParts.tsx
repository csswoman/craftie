'use client';

/** Numbered section title used across the brand guide document. */
export function GuideSectionHeading({ index, title }: { index: string; title: string }) {
  return (
    <div className="flex items-baseline gap-4">
      <span className="font-body text-chrome-label font-bold opacity-70">{index}</span>
      <h2 className="text-[2.5rem] leading-tight" style={{ fontFamily: 'var(--guide-heading)', fontWeight: 'var(--guide-heading-weight)' }}>
        {title}
      </h2>
    </div>
  );
}

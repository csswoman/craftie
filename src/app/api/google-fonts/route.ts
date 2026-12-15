import { NextResponse } from 'next/server';

import type { GoogleFontCategory, GoogleFontOption } from '@lib/typography/googleFontsCatalog';
import { parseFontAxes } from '@lib/typography/variableFonts';

const GOOGLE_FONTS_METADATA_URL = 'https://fonts.google.com/metadata/fonts';

// Revalidate the generated (small) response once per day. We intentionally avoid
// caching the raw upstream fetch because its payload (~3.6MB) exceeds Next.js's
// 2MB fetch-cache limit, which would otherwise log a cache warning on every call.
export const revalidate = 86_400;
const VALID_CATEGORIES = new Set<GoogleFontCategory>([
  'serif',
  'sans-serif',
  'display',
  'monospace',
  'handwriting',
]);

type GoogleFontsMetadataResponse = {
  familyMetadataList?: Array<{ family?: unknown; category?: unknown; axes?: unknown }>;
};

function normalizeCategory(category: string): GoogleFontCategory | null {
  const normalized = category.toLocaleLowerCase('en').replace(/\s+/g, '-');
  return VALID_CATEGORIES.has(normalized as GoogleFontCategory)
    ? (normalized as GoogleFontCategory)
    : null;
}

export async function GET() {
  let payload: GoogleFontsMetadataResponse;
  try {
    const response = await fetch(GOOGLE_FONTS_METADATA_URL, { cache: 'no-store' });
    if (!response.ok) throw new Error(`Upstream responded ${response.status}`);
    payload = (await response.json()) as GoogleFontsMetadataResponse;
  } catch {
    return NextResponse.json(
      { error: 'No se pudo obtener el catálogo de Google Fonts.' },
      { status: 502 },
    );
  }
  const fonts: GoogleFontOption[] = (payload.familyMetadataList ?? []).flatMap((item) => {
    if (typeof item.family !== 'string' || typeof item.category !== 'string') {
      return [];
    }

    const category = normalizeCategory(item.category);
    const axes = parseFontAxes(item.axes);
    return category ? [{ family: item.family, category, ...(axes.length ? { axes } : {}) }] : [];
  });

  return NextResponse.json({ fonts });
}

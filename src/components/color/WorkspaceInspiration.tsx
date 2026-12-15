'use client';

import { DESIGN_STYLES, type DesignStyle } from '@lib/styles/presets';
import type { IndustryTemplate } from '@lib/studio/industryTemplates';
import { PALETTE_ROLE_ORDER, type RolePalette } from '@lib/color/rolePalette';
import { StyleGallery } from '@/components/color-engine/StyleGallery';
import { Button } from '@/components/ui/Button';
import { useT } from '@/context/I18nContext';
import { InspirationModal } from './InspirationModal';
import { IndustryTemplateLibrary } from './IndustryTemplateLibrary';
import { MoodBoard } from './MoodBoard';
import type { useMoodBoard } from './useMoodBoard';

export type InspirationMode = 'styles' | 'templates' | 'board';

export function WorkspaceInspiration({
  open, onClose, mode, setMode, board, rolePalette, selectedStyleId, onSelectStyle, onApply, onSelectTemplate,
}: {
  open: boolean;
  onClose: () => void;
  mode: InspirationMode;
  setMode: (mode: InspirationMode) => void;
  board: ReturnType<typeof useMoodBoard>;
  rolePalette: RolePalette | null;
  selectedStyleId: string | null;
  onSelectStyle: (style: DesignStyle) => void;
  onApply: (colors: string[]) => void;
  onSelectTemplate?: (template: IndustryTemplate) => void;
}) {
  const t = useT();
  const activeColors = rolePalette ? [...new Set(PALETTE_ROLE_ORDER.map((role) => rolePalette[role].hex))] : [];
  const modes: InspirationMode[] = onSelectTemplate ? ['styles', 'templates', 'board'] : ['styles', 'board'];
  const activeMode = mode === 'templates' && !onSelectTemplate ? 'styles' : mode;
  return (
    <InspirationModal open={open} onClose={onClose}>
      <div className="mb-3 flex shrink-0 flex-wrap gap-2">
        {modes.map((item) => (
          <Button key={item} data-inspiration-mode aria-pressed={activeMode === item}
            variant={activeMode === item ? 'primary' : 'ghost'} onClick={() => setMode(item)}>
            {t(inspirationLabels[item])}
          </Button>
        ))}
      </div>
      {activeMode === 'board' ? (
        <MoodBoard board={board} activeColors={activeColors} onApply={onApply} />
      ) : activeMode === 'templates' && onSelectTemplate ? (
        <IndustryTemplateLibrary onSelect={onSelectTemplate} />
      ) : (
        <StyleGallery styles={DESIGN_STYLES} selectedStyleId={selectedStyleId} onSelectStyle={onSelectStyle}
          variant="embedded" showHeader={false} />
      )}
    </InspirationModal>
  );
}

const inspirationLabels = {
  styles: 'moodBoard.styles',
  templates: 'templates.title',
  board: 'moodBoard.title',
} as const;

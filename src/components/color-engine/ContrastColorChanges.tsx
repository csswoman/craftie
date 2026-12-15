import { contrastColorChanges } from '@lib/color/smartContrast';
import { useT } from '@/context/I18nContext';

export function ContrastColorChanges({ from, to }: { from: string; to: string }) {
  const t = useT();
  const { lightness, chroma, hue } = contrastColorChanges(from, to);
  const signed = (value: number) => value > 0 ? `+${value}` : String(value);
  const changes = [
    lightness ? t('contrastChanges.lightness', { value: signed(lightness) }) : '',
    chroma ? t('contrastChanges.chroma', { value: signed(chroma) }) : '',
    hue ? t('contrastChanges.hue', { value: signed(hue) }) : '',
  ].filter(Boolean);
  return changes.length ? <p className="text-chrome-caption text-muted">{changes.join(' · ')}</p> : null;
}

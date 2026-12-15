import { contrastRatio } from '../color/contrast';

export type ReadabilitySample = {
  foreground: string;
  background: string;
  size: number;
  weight: number;
  lineHeight: number;
  letterSpacing: number;
  runningText?: boolean;
  lowXHeight?: boolean;
};

export function scoreReadability(sample: ReadabilitySample) {
  const ratio = contrastRatio(sample.foreground, sample.background);
  const large = sample.size >= 24 || (sample.size >= 56 / 3 && sample.weight >= 700);
  const target = large ? 3 : 4.5;
  const sizeTarget = sample.runningText ? (sample.lowXHeight ? 17 : 16) : 14;
  const lineHeightTarget = sample.runningText ? 1.5 : 1.15;
  const sizeFit = Math.min(1, sample.size / sizeTarget);
  const spacingFit = Math.min(1, sample.lineHeight / lineHeightTarget);
  const trackingFit = sample.letterSpacing < -0.04 ? 0.5 : 1;

  const score = Math.round(60 * Math.min(1, ratio / target) + 20 * sizeFit +
    15 * spacingFit + 5 * trackingFit);

  return { ratio, target, score: ratio < target ? Math.min(59, score) : score };
}

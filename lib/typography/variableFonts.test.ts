import { expect, it } from 'vitest';
import { buildVariableFontUrl, parseFontAxes } from './variableFonts';

it('keeps valid Google or local axes and orders ranges as required by CSS2', () => {
  const axes = parseFontAxes([
    { tag: 'wght', min: 100, max: 1000, defaultValue: 400 },
    { tag: 'XTRA', min: 323, max: 603, defaultValue: 468 },
    { tag: 'slnt', min: -10, max: 0, defaultValue: 0 },
    { tag: 'GRAD', min: -200, max: 150, defaultValue: 0 },
    { tag: 'oops', min: 0, max: 1, defaultValue: 2 },
  ]);
  expect(new URL(buildVariableFontUrl('Roboto Flex', axes)).searchParams.get('family'))
    .toBe('Roboto Flex:GRAD,slnt,wght,XTRA@-200..150,-10..0,100..1000,323..603');
});

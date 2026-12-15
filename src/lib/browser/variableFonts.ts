import { buildVariableFontUrl, type FontAxis } from '@lib/typography/variableFonts';

let nextFontId = 0;

export async function loadVariableSpecimen(family: string, axes: FontAxis[], signal: AbortSignal) {
  const response = await fetch(buildVariableFontUrl(family, axes), { signal });
  if (!response.ok) throw new Error('Variable font stylesheet unavailable');
  const css = await response.text();
  signal.throwIfAborted();
  const alias = `craftie-variable-${++nextFontId}`;
  const style = document.createElement('style');
  style.textContent = css.replace(/font-family:\s*[^;]+;/g, `font-family: "${alias}";`);
  document.head.appendChild(style);
  const remove = () => style.remove();
  signal.addEventListener('abort', remove, { once: true });
  try {
    const faces = await document.fonts.load(`16px "${alias}"`, 'Craftie Aa');
    signal.throwIfAborted();
    if (faces.length === 0) throw new Error('Variable font unavailable');
    return alias;
  } catch (error) {
    remove();
    throw error;
  }
}

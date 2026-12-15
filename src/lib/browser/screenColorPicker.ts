type ScreenColorWindow = Window & {
  EyeDropper?: new () => {
    open(options: { signal: AbortSignal }): Promise<{ sRGBHex: string }>;
  };
};

function getEyeDropper() {
  if (typeof window === 'undefined' || !window.isSecureContext) return undefined;
  return (window as ScreenColorWindow).EyeDropper;
}

export function supportsScreenColorPicker(): boolean {
  return Boolean(getEyeDropper());
}

export async function pickScreenColor(signal: AbortSignal): Promise<string | null> {
  const EyeDropper = getEyeDropper();
  if (!EyeDropper) return null;

  try {
    const { sRGBHex } = await new EyeDropper().open({ signal });
    return sRGBHex;
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') return null;
    throw error;
  }
}

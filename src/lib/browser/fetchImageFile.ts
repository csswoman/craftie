const MAX_BYTES = 5 * 1024 * 1024;
const extensions: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

export class ImageUrlError extends Error {
  constructor(readonly key: 'imageUrl.invalid' | 'imageUrl.unavailable' | 'imageUrl.tooLarge' | 'imageUrl.format') {
    super(key);
  }
}

export async function fetchImageFile(value: string): Promise<File> {
  let url: URL | undefined;
  try { url = new URL(value.trim()); } catch { /* Invalid URL. */ }
  if (!url || !['http:', 'https:'].includes(url.protocol) || url.username || url.password) {
    throw new ImageUrlError('imageUrl.invalid');
  }

  let response: Response;
  try {
    response = await fetch(url, {
      mode: 'cors',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    throw new ImageUrlError('imageUrl.unavailable');
  }

  if (!response.ok || !response.body) throw new ImageUrlError('imageUrl.unavailable');
  const type = response.headers.get('content-type')?.split(';')[0].trim().toLowerCase();
  const extension = type && Object.hasOwn(extensions, type) ? extensions[type] : null;
  if (!extension || Number(response.headers.get('content-length')) > MAX_BYTES) {
    void response.body.cancel().catch(() => {});
    throw new ImageUrlError(extension ? 'imageUrl.tooLarge' : 'imageUrl.format');
  }

  const reader = response.body.getReader();
  const chunks: BlobPart[] = [];
  let size = 0;
  try {
    while (true) {
      const { done, value: chunk } = await reader.read();
      if (done) break;
      size += chunk.byteLength;
      if (size > MAX_BYTES) {
        void reader.cancel().catch(() => {});
        throw new ImageUrlError('imageUrl.tooLarge');
      }
      chunks.push(new Uint8Array(chunk));
    }
  } catch (cause) {
    if (cause instanceof ImageUrlError) throw cause;
    throw new ImageUrlError('imageUrl.unavailable');
  } finally {
    reader.releaseLock();
  }

  const name = url.pathname.split('/').pop()?.replace(/\.[^.]+$/, '') || url.hostname;
  return new File(chunks, `${name}.${extension}`, { type });
}

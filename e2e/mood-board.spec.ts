import { expect, test, type Page } from '@playwright/test';

async function makeImage(page: Page, color: string) {
  const data = await page.evaluate((hex) => {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 64;
    const context = canvas.getContext('2d')!;
    context.fillStyle = hex;
    context.fillRect(0, 0, 64, 64);
    return canvas.toDataURL('image/png').split(',')[1];
  }, color);
  return Buffer.from(data, 'base64');
}

const remoteUrl = 'https://references.example/blue.png';

async function serveRemoteImage(page: Page) {
  const body = await makeImage(page, '#4169E1');
  await page.route(remoteUrl, (route) => route.fulfill({
    contentType: 'image/png',
    headers: { 'access-control-allow-origin': '*' },
    body,
  }));
}

test('combines uploaded and remote references and applies their colors to the studio', async ({ page }) => {
  await page.goto('/');
  await serveRemoteImage(page);
  await page.getByRole('button', { name: /estilos.*mood board/i }).click();
  const dialog = page.getByRole('dialog', { name: 'Elegir inspiración' });
  await dialog.getByRole('button', { name: 'Mood board' }).click();
  await dialog.getByLabel('Subir referencias').setInputFiles({
    name: 'green.png',
    mimeType: 'image/png',
    buffer: await makeImage(page, '#408060'),
  });
  await expect(dialog.getByText('green.png')).toBeVisible();
  await dialog.getByLabel('URL de imagen').fill(remoteUrl);
  await dialog.getByRole('button', { name: 'Extraer colores' }).click();

  await dialog.getByRole('button', { name: '#408060' }).click();
  await dialog.getByRole('button', { name: '#4169E1' }).click();
  await dialog.getByRole('button', { name: 'Usar paleta en el estudio' }).click();
  await expect(dialog).toBeHidden();
  await page.getByRole('button', { name: 'Mood board' }).click();
  await expect(dialog.getByText('Paleta del tablero')).toBeVisible();
  await dialog.getByRole('button', { name: 'Quitar blue.png' }).click();
  await expect(dialog.getByText('blue.png')).toBeHidden();
  await expect(dialog.getByRole('button', { name: '#408060' })).toHaveAttribute('aria-pressed', 'true');
  await dialog.getByRole('button', { name: 'Quitar green.png' }).click();
  await expect(dialog.getByText('Paleta activa')).toBeVisible();
  await expect(dialog.getByText('#408060', { exact: true })).toBeVisible();
});

test('extracts and keeps the previous result when a remote image cannot be read', async ({ page }) => {
  await page.goto('/tools/palette-from-image');
  await serveRemoteImage(page);
  const urlInput = page.getByLabel('URL de imagen');
  const extract = page.getByRole('button', { name: 'Extraer colores' });
  await urlInput.fill(remoteUrl);
  await extract.click();
  const color = page.getByRole('button', { name: 'Copiar #4169E1' });
  await expect(color).toBeVisible();

  const blockedUrl = 'https://references.example/blocked.png';
  await page.route(blockedUrl, (route) => route.abort());
  await urlInput.fill(blockedUrl);
  await extract.click();
  await expect(page.getByRole('alert').filter({ hasText: 'sube el archivo' })).toBeVisible();
  await expect(color).toBeVisible();
});

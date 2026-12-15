import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { FONT_PAIRS } from '../lib/typography/pairings';
import { openStudio } from './helpers';

test('opens typography tools, scores the active project and downloads palette icons', async ({ page }) => {
  await openStudio(page);
  await page.getByRole('navigation', { name: 'Pasos del proyecto' })
    .getByRole('button', { name: /Tipografía/ }).filter({ visible: true }).click();

  await page.getByText('Legibilidad del proyecto', { exact: true }).click();
  await expect(page.getByText('Legibilidad estimada', { exact: false })).toBeVisible();
  await expect(page.getByText(/Cuerpo · \d+ px/)).toBeVisible();

  await page.getByText('Iconos Lucide con la paleta', { exact: true }).click();
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Descargar sprite SVG' }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('craftie-lucide.svg');
  const sprite = await readFile(await download.path(), 'utf8');
  expect(sprite.match(/<symbol /g)).toHaveLength(6);
  expect(sprite).toMatch(/stroke="#[A-Fa-f0-9]{6}"/);
});

test('sends the active colors and brief for AI suggestions and applies the returned pair', async ({ page }) => {
  const pair = FONT_PAIRS[0];
  await page.route('**/api/font-pairings', async (route) => {
    expect(route.request().postDataJSON()).toMatchObject({
      palette: { primary: expect.stringMatching(/^#[0-9a-f]{6}$/i) },
      industry: 'Editorial',
      emotion: 'Calma',
      locale: 'es',
    });
    await route.fulfill({ json: { suggestions: [{ id: pair.id, reason: 'Equilibrio editorial.' }] } });
  });
  await openStudio(page);
  await page.getByRole('navigation', { name: 'Pasos del proyecto' })
    .getByRole('button', { name: /Tipografía/ }).filter({ visible: true }).click();
  await page.getByText('Pares con IA', { exact: true }).click();
  await page.getByLabel('Industria').fill('Editorial');
  await page.getByLabel('Emoción buscada').fill('Calma');
  await page.getByRole('button', { name: 'Sugerir pares con Gemini' }).click();
  await expect(page.getByText('Equilibrio editorial.')).toBeVisible();
  await page.getByRole('button', { name: `${pair.heading.family} + ${pair.body.family}`, exact: true }).click();
  await expect(page.getByRole('combobox', { name: 'Titular' })).toHaveValue(pair.heading.family);
  await expect(page.getByRole('combobox', { name: 'Cuerpo' })).toHaveValue(pair.body.family);
});

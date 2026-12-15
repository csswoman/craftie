import { expect, test } from '@playwright/test';
import { openStudio } from './helpers';

test('applies a hue-aware variant that reaches AA', async ({ page }) => {
  await page.goto('/tools/contrast-checker');
  const foreground = page.getByRole('textbox', { name: 'Color del texto', exact: true });
  await foreground.fill('#5C99DC');
  const fix = page.getByRole('listitem').filter({ hasText: 'Ajustar texto' });
  await expect(fix).toContainText(/Matiz [+-]\d+°/);
  await fix.getByRole('button', { name: 'Aplicar' }).click();
  await expect(foreground).not.toHaveValue('#5C99DC');
  await expect(fix).toHaveCount(0);
  await expect(page.getByRole('definition').first()).toHaveText(/AA/);
});

test('applies a four-color harmony in one edit, suggests accents and copies both gradients', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await openStudio(page);
  const primary = page.getByRole('button', { name: /^Primario: / });
  const secondary = page.getByRole('button', { name: /^Secundario: / });
  const secondAccent = page.getByRole('button', { name: /^Acento 2: / });
  const originalPrimary = await primary.getAttribute('aria-label');
  const originalSecondary = await secondary.getAttribute('aria-label');
  const originalSecondAccent = await secondAccent.count() ? await secondAccent.getAttribute('aria-label') : null;
  await page.getByText('Herramientas de color', { exact: true }).click();
  const report = page.locator('section').filter({
    has: page.getByRole('heading', { name: 'Psicología del color' }),
  }).last();
  await expect(report.getByText(/^La paleta puede evocar/)).toBeVisible();
  const originalReport = await report.locator('ul').innerText();
  await page.getByRole('button', { name: 'Tetrádica', exact: true }).click();
  await expect(report.locator('ul')).not.toHaveText(originalReport);
  await expect(primary).toHaveAttribute('aria-label', originalPrimary!);
  await expect(secondary).not.toHaveAttribute('aria-label', originalSecondary!);
  await expect(secondAccent).toBeVisible();
  await expect(secondAccent).not.toHaveAttribute('aria-label', originalSecondAccent ?? '');
  await page.getByRole('button', { name: 'Deshacer', exact: true }).click();
  await expect(secondary).toHaveAttribute('aria-label', originalSecondary!);
  if (originalSecondAccent) {
    await expect(secondAccent).toHaveAttribute('aria-label', originalSecondAccent);
  } else {
    await expect(secondAccent).toHaveCount(0);
  }
  await expect(page.getByRole('button', { name: 'Deshacer', exact: true })).toBeDisabled();

  await page.getByRole('button', { name: /^Aplicar acento #/ }).first().click();
  await expect(page.getByText(/^Acento aplicado/)).toBeVisible();
  for (const [label, type] of [['Lineal', 'linear'], ['Radial', 'radial']]) {
    await page.getByRole('button', { name: `Copiar ${label}` }).click();
    await expect(page.getByText(`CSS copiado · ${label}`)).toBeVisible();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(`background-image: ${type}-gradient(`);
  }
  const grayscale = page.getByRole('button', { name: 'Escala de grises', exact: true });
  await grayscale.click();
  await expect(grayscale).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#craftie-color-vision-filter')).toHaveAttribute('color-interpolation-filters', 'linearRGB');
  await grayscale.click();
  await expect(page.locator('#craftie-color-vision-filter')).toHaveCount(0);
});

test('edits a color in the mobile inspector and accepts a native picker result', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => {
    Object.defineProperty(window, 'EyeDropper', {
      configurable: true,
      value: class { async open() { return { sRGBHex: '#102030' }; } },
    });
  });
  await openStudio(page);
  await page.getByRole('button', { name: /Más acciones de Primario/ }).click();
  await page.getByRole('menuitem', { name: 'Info del color' }).click();
  const dialog = page.getByRole('dialog', { name: /^Detalles de/ });
  const space = dialog.getByLabel('Espacio de color');
  const value = dialog.getByLabel('Valor CSS');
  const apply = dialog.getByRole('button', { name: 'Aplicar color' });
  for (const mode of ['lch', 'hsl', 'oklch', 'rgb']) {
    await space.selectOption(mode);
    await expect(value).toHaveValue(new RegExp(`^${mode}\\(`));
  }
  await value.fill('no es un color');
  await apply.click();
  await expect(value).toHaveAttribute('aria-invalid', 'true');
  await dialog.getByRole('button', { name: 'Cuentagotas' }).click();
  await expect(value).toHaveValue('rgb(16 32 48)');
  await apply.click();
  await expect(dialog.getByText('#102030', { exact: true }).first()).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: /^Primario: .*#102030/ })).toBeVisible();
});

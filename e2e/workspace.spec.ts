import { expect, test } from '@playwright/test';
import { openStudio } from './helpers';

test.describe('workspace', () => {
  test.beforeEach(async ({ page }) => {
    await openStudio(page);
    await expect(page.getByRole('button', { name: 'Exportar' })).toBeVisible();
  });

  test('starts with the brand palette and the system colors drawer', async ({ page }) => {
    await expect(page.getByRole('button', { name: /^Primario: / })).toBeVisible();
    await expect(page.getByRole('button', { name: /^Secundario: / })).toBeVisible();
    await expect(page.getByRole('button', { name: /^Colores del sistema/ })).toBeVisible();
  });

  test('switches between light and dark themes from the project menu', async ({ page }) => {
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.getByRole('button', { name: /^Sin título/ }).click();
    await page.getByRole('button', { name: 'Cambiar a tema claro' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await page.getByRole('button', { name: 'Cambiar a tema oscuro' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });

  test('shows font pairings in the typography tab', async ({ page }) => {
    await page
      .getByRole('navigation', { name: 'Pasos del proyecto' })
      .getByRole('button', { name: /Tipografía/ })
      .filter({ visible: true })
      .click();
    await expect(page.getByText('Buscar pares tipográficos')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Escala tipográfica' })).toBeVisible();
  });

  test('undoes and redoes a palette change', async ({ page }) => {
    const undo = page.getByRole('button', { name: 'Deshacer' });
    const primario = page.getByRole('button', { name: /^Primario: / });
    await expect(undo).toBeDisabled();

    const before = await primario.getAttribute('aria-label');
    await page.getByRole('button', { name: 'Generar color al azar' }).first().click();
    await expect(undo).toBeEnabled();
    await expect(primario).not.toHaveAttribute('aria-label', before ?? '');

    await undo.click();
    await expect(primario).toHaveAttribute('aria-label', before ?? '');
    await page.getByRole('button', { name: 'Rehacer' }).click();
    await expect(primario).not.toHaveAttribute('aria-label', before ?? '');
  });

  test('restores the edited palette after a reload', async ({ page }) => {
    const primario = page.getByRole('button', { name: /^Primario: / });
    await page.getByRole('button', { name: 'Generar color al azar' }).first().click();
    const edited = await primario.getAttribute('aria-label');

    await page.waitForTimeout(1000); // autosave is debounced by 500ms
    await page.reload();
    await expect(page.getByRole('button', { name: /^Primario: / })).toHaveAttribute(
      'aria-label',
      edited ?? '',
    );
  });

  test('opens the export menu', async ({ page }) => {
    await page.getByRole('button', { name: 'Exportar' }).click();
    await expect(page.getByRole('menu', { name: 'Opciones de exportación' })).toBeVisible();
    await expect(page.getByText('CSS variables')).toBeVisible();
  });

  test('lists the source colors in the System colors drawer', async ({ page }) => {
    await page.getByRole('button', { name: /^Colores del sistema/ }).click();
    // Source swatches carry their hex in the accessible name, not as visible text.
    await expect(page.locator('#tools-panel-colors').getByRole('button', { name: /#1F6F54/ })).toBeVisible();
  });

  test('keeps the Colores panel populated when starting from a custom HEX', async ({ page }) => {
    await page.getByRole('button', { name: 'Volver al inicio' }).click();
    await page.getByRole('button', { name: 'Empezar de nuevo' }).click();
    await page.getByLabel('Partir de un color (HEX)').fill('#3A5BA0');
    await page.getByRole('button', { name: 'Crear paleta' }).click();

    await page.getByRole('button', { name: /^Colores del sistema/ }).click();
    await expect(page.locator('#tools-panel-colors').getByRole('button', { name: /#3A5BA0/ }).first()).toBeVisible();
  });
});

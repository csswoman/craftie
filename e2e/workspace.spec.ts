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

  test('offers the edited draft on the home screen before restoring it', async ({ page }) => {
    const primario = page.getByRole('button', { name: /^Primario: / });
    await page.getByRole('button', { name: 'Generar color al azar' }).first().click();
    const edited = await primario.getAttribute('aria-label');

    await page.waitForTimeout(1000); // autosave is debounced by 500ms
    await page.reload();
    const prompt = page.getByRole('dialog', { name: '¿Quieres continuar tu trabajo?' });
    await expect(prompt).toBeVisible();
    await expect(prompt.getByRole('button', { name: 'Continuar mi trabajo' })).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('heading', { name: 'Empieza por aquí' })).toBeVisible();
    await expect(primario).toHaveCount(0);
    await page.getByRole('button', { name: 'Ver borrador guardado' }).click();
    await prompt.getByRole('button', { name: 'Continuar mi trabajo' }).click();
    await expect(page.getByRole('button', { name: /^Primario: / })).toHaveAttribute(
      'aria-label',
      edited ?? '',
    );
  });

  test('discards the draft without deleting the saved project', async ({ page }) => {
    const savedColor = await page.getByRole('button', { name: /^Primario: / }).getAttribute('aria-label');
    await page.getByRole('button', { name: /^Sin título/ }).click();
    await page.getByRole('button', { name: 'Mis proyectos', exact: true }).click();
    const projects = page.getByRole('dialog', { name: 'Mis proyectos' });
    await projects.getByPlaceholder('Nombre del proyecto').fill('Mi paleta guardada');
    await projects.getByRole('button', { name: 'Guardar', exact: true }).click();
    await expect(projects.getByRole('status')).toHaveText('Proyecto guardado.');
    await page.waitForTimeout(1000);

    // localStorage survives a new browser session, independently of sessionStorage.
    await page.evaluate(() => sessionStorage.clear());
    await page.reload();
    const prompt = page.getByRole('dialog', { name: '¿Quieres continuar tu trabajo?' });
    await expect(prompt).toBeVisible();
    await page.waitForTimeout(1000); // allow the project autosave timer to elapse on the home screen
    await prompt.getByRole('button', { name: 'Comenzar de nuevo' }).click();
    await expect(prompt).toHaveCount(0);
    await expect(page.getByRole('heading', { name: 'Empieza por aquí' })).toBeVisible();

    await page.reload();
    await expect(page.getByRole('heading', { name: 'Empieza por aquí' })).toBeVisible();
    await expect(prompt).toHaveCount(0);
    await page.getByRole('button', { name: /Mi paleta guardada/ }).click();
    await expect(page.getByRole('button', { name: /^Primario: / })).toHaveAttribute('aria-label', savedColor ?? '');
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
    await page.getByLabel('Partir de un color').fill('#3A5BA0');
    await page.getByRole('button', { name: 'Crear paleta' }).click();

    await page.getByRole('button', { name: /^Colores del sistema/ }).click();
    await expect(page.locator('#tools-panel-colors').getByRole('button', { name: /#3A5BA0/ }).first()).toBeVisible();
  });

  test('landing preview, swatch details, and oklch/rgb input work interactively', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.getByRole('button', { name: 'Volver al inicio' }).click();
    await page.getByRole('button', { name: 'Empezar de nuevo' }).click();

    // Sample palette sits above the fold on laptop viewports (1280x800).
    const swatch = page.locator('button[aria-pressed]', { hasText: '#5FB7AB' });
    const swatchBox = await swatch.boundingBox();
    expect(swatchBox).not.toBeNull();
    expect((swatchBox?.y ?? 999) + (swatchBox?.height ?? 0)).toBeLessThanOrEqual(800);

    // Explore styles and image upload tiles share equal height.
    const stylesBox = await page.getByRole('button', { name: /Explorar estilos/ }).boundingBox();
    const uploadBox = await page.getByRole('region', { name: /Subir imagen de inspiración/ }).boundingBox();
    expect(stylesBox).not.toBeNull();
    expect(uploadBox).not.toBeNull();
    expect(Math.abs((stylesBox?.height ?? 0) - (uploadBox?.height ?? 0))).toBeLessThanOrEqual(2);

    // Swatch click opens details and updates the live mini UI preview.
    await swatch.click();
    await expect(swatch).toHaveAttribute('aria-pressed', 'true');
    const details = page.getByRole('region', { name: 'Detalles del color seleccionado' });
    await expect(details).toBeVisible();
    await expect(details).toContainText('Escala tonal');
    await expect(details).toContainText('Uso recomendado');

    // Typing rgb() or oklch() updates both the preview CTA and the swatches below.
    const input = page.getByLabel('Partir de un color');
    await input.fill('rgb(31, 111, 84)');
    await expect(page.getByTestId('landing-preview-cta')).toHaveCSS('background-color', 'rgb(31, 111, 84)');
    await expect(page.locator('button[aria-pressed]', { hasText: '#1F6F54' })).toBeVisible();
    await input.fill('oklch(0.55 0.14 250)');
    await page.getByRole('button', { name: 'Crear paleta', exact: true }).click();
    await expect(page.getByRole('button', { name: 'Exportar' })).toBeVisible();
  });
});

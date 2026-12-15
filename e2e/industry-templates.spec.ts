import { expect, test } from '@playwright/test';
import { WORKSPACE_SNAPSHOT_KEY } from '../src/lib/browser/workspaceStorage';

const templates = [
  { name: 'Signal', view: 'dashboard', heading: 'Manrope', primary: '#2453b8' },
  { name: 'Tierra', view: 'store', heading: 'Fraunces', primary: '#8c3c28' },
  { name: 'Folio', view: 'editorial', heading: 'Newsreader', primary: '#6e254a' },
  { name: 'Overdrive', view: 'landing', heading: 'Unbounded', primary: '#5529a8' },
];

for (const template of templates) {
  test(`opens and autosaves the ${template.name} industry template`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    await page.getByRole('button', { name: /estilos.*plantillas/i }).click();
    const dialog = page.getByRole('dialog', { name: 'Elegir inspiración' });
    await dialog.getByRole('button', { name: 'Plantillas', exact: true }).click();
    await expect(dialog.getByRole('heading', { level: 3 })).toHaveCount(4);
    await dialog.getByRole('button', { name: `Usar plantilla ${template.name}` }).click();
    await expect(dialog).toBeHidden();

    await expect.poll(async () => {
      const raw = await page.evaluate((key) => localStorage.getItem(key), WORKSPACE_SNAPSHOT_KEY);
      if (!raw) return null;
      const snapshot = JSON.parse(raw);
      return {
        view: snapshot.canvasView,
        heading: snapshot.typography?.applied.headingFamily,
        primary: snapshot.tokenOverridesByTheme.light.primary?.toLowerCase(),
      };
    }).toEqual({ view: template.view, heading: template.heading, primary: template.primary });
  });
}

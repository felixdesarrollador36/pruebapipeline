import { test, expect } from '@playwright/test';

/**
 * Clase 15 - Esperas
 * - Waits automáticos
 * - waitForSelector / locator.waitFor
 * - waitForTimeout
 * - Buenas prácticas
 */

test.describe('Clase 15 - Esperas', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
  });

  // ---------------------------------------------------------------------------
  // 1. Waits automáticos (auto-waiting)
  // Playwright espera solo antes de click, fill, expect, etc.
  // ---------------------------------------------------------------------------
  test('auto-espera al interactuar con elementos', async ({ page }) => {
    const email = page.getByTestId('mt-input-login-email');
    const password = page.getByTestId('mt-input-login-password');
    const submit = page.getByTestId('mt-button-login-submit');

    // Aserciones web-first también reintentan hasta el timeout (antes del envío)
    await expect(submit).toBeVisible();

    // No hace falta "esperar manualmente": click/fill ya reintentan
    await email.fill('elcristiano9095@gmail.com');
    await password.fill('123456');
    await expect(email).toHaveValue('elcristiano9095@gmail.com');

    await Promise.all([
      page.waitForURL(/\/(dashboard|admin|login)/, { timeout: 15_000 }),
      submit.click(),
    ]);
  });

  test('auto-espera con expect y estados del DOM', async ({ page }) => {
    await expect(page.getByTestId('mt-input-login-email')).toBeVisible();
    await expect(page.getByTestId('mt-input-login-password')).toBeEnabled();
    await expect(page.getByTestId('mt-button-login-submit')).toBeVisible();
  });

  // ---------------------------------------------------------------------------
  // 2. waitForSelector / locator.waitFor
  // Útil cuando necesitas esperar un estado concreto del locator
  // ---------------------------------------------------------------------------
  test('locator.waitFor - visible y attached', async ({ page }) => {
    const email = page.getByTestId('mt-input-login-email');

    await email.waitFor({ state: 'visible', timeout: 10_000 });
    await email.waitFor({ state: 'attached' });

    // Equivalente legacy (menos recomendado que locator.waitFor):
    await page.waitForSelector('[data-testid="mt-input-login-password"]', {
      state: 'visible',
    });
  });

  test('esperar navegación o URL', async ({ page }) => {
    await page.getByTestId('mt-input-login-email').fill('elcristiano9095@gmail.com');
    await page.getByTestId('mt-input-login-password').fill('123456');

    await Promise.all([
      page.waitForURL(/\/(dashboard|admin|login)/, { timeout: 15_000 }),
      page.getByTestId('mt-button-login-submit').click(),
    ]);
  });

  test('waitForLoadState después de ir a otra página', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForLoadState('networkidle').catch(() => {
      // networkidle puede no cumplirse en SPAs con polling; no siempre es obligatorio
    });
  });

  // ---------------------------------------------------------------------------
  // 3. waitForTimeout (evitar en la medida de lo posible)
  // ---------------------------------------------------------------------------
  test('waitForTimeout - solo para demos o depuración', async ({ page }) => {
    // ❌ MAL como estrategia principal: fija 3 s aunque la página ya cargó
    // await page.waitForTimeout(3000);

    // ✅ BIEN: esperar condición real
    await page.getByTestId('mt-button-login-submit').waitFor({ state: 'visible' });

    // Si DEBES pausar para ver el navegador (--headed), usa slowMo en config, no timeouts en el test
  });

  // ---------------------------------------------------------------------------
  // 4. Buenas prácticas (resumen aplicado)
  // ---------------------------------------------------------------------------
  test('buenas prácticas - orden recomendado', async ({ page }) => {
    const submit = page.getByTestId('mt-button-login-submit');

    // 1) Localizadores estables (test id, role, label)
    const email = page.getByTestId('mt-input-login-email');

    // 2) expect() web-first antes de asumir que la UI está lista
    await expect(email).toBeVisible();

    // 3) Acciones con await (auto-wait integrado)
    await email.fill('elcristiano9095@gmail.com');
    await page.getByTestId('mt-input-login-password').fill('123456');

    // 4) Esperar resultado observable (navegación), no tiempo fijo
    await Promise.all([
      page.waitForURL(/\/(dashboard|admin|login)/, { timeout: 15_000 }),
      submit.click(),
    ]);
  });
});

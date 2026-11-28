import { test, expect } from '@playwright/test';

/**
 * Clase 16 - Captura de evidencias
 * - Screenshots
 * - Videos
 * - Trazas (Trace Viewer)
 * - Reportes
 *
 * Configuración global recomendada (playwright.config.ts):
 *
 * use: {
 *   screenshot: 'only-on-failure',
 *   video: 'retain-on-failure',
 *   trace: 'on-first-retry',
 * },
 * reporter: [['html', { open: 'never' }], ['list']],
 *
 * Comandos útiles:
 *   npx playwright test testsQA/clase16-captura-evidencias.spec.js
 *   npx playwright show-report
 *   npx playwright show-trace test-results/.../trace.zip
 */

test.describe('Clase 16 - Captura de evidencias', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
  });

  // ---------------------------------------------------------------------------
  // 1. Screenshots
  // ---------------------------------------------------------------------------
  test('screenshot manual de página completa', async ({ page }, testInfo) => {
    await expect(page.getByTestId('mt-input-login-email')).toBeVisible();

    //crear una constante
    const ruta = testInfo.outputPath('evidencia-login.jpg');

    //captura de pantalla completa
    await page.screenshot({ path: ruta, fullPage: true });

    // Adjuntar al reporte HTML de Playwright
    await testInfo.attach('login-fullpage', {
      path: ruta,
      contentType: 'image/png',
    });
  });

  // test('screenshot de un elemento', async ({ page }, testInfo) => {
  //   await expect(page.getByTestId('mt-button-login-submit')).toBeVisible();

  //   const ruta = testInfo.outputPath('evidencia-boton-login.png');
  //   await page.getByTestId('mt-button-login-submit').screenshot({ path: ruta });

  //   await testInfo.attach('boton-login', {
  //     path: ruta,
  //     contentType: 'image/png',
  //   });
  // });

  // // Comparación visual (baseline); la primera vez genera la imagen de referencia
  // test('screenshot comparativo toHaveScreenshot', async ({ page }) => {
  //   await expect(page.getByTestId('mt-input-login-email')).toBeVisible();
  //   await expect(page).toHaveScreenshot('login-page.png', {
  //     maxDiffPixels: 100,
  //   });
  // });

  // // ---------------------------------------------------------------------------
  // // 2. Videos (grabados según playwright.config.ts → video: '...')
  // // El video queda en test-results/.../video.webm cuando está habilitado
  // // ---------------------------------------------------------------------------
  // test('flujo con video automático en fallo', async ({ page }) => {
  //   await page.getByTestId('mt-input-login-email').fill('elcristiano9095@gmail.com');
  //   await page.getByTestId('mt-input-login-password').fill('123456');
  //   await page.getByTestId('mt-button-login-submit').click();

  //   await expect(page.getByTestId('mt-input-login-email')).toBeVisible({
  //     timeout: 5_000,
  //   });
  // });

  // // ---------------------------------------------------------------------------
  // // 3. Trazas (Trace Viewer)
  // // Con trace: 'on-first-retry' o 'on' / 'retain-on-failure' en config
  // // ---------------------------------------------------------------------------
  // test('ejemplo para inspeccionar con trace', async ({ page }) => {
  //   await page.getByTestId('mt-input-login-email').fill('demo@mentetester.com');
  //   await page.getByTestId('mt-input-login-password').fill('123456');
  //   await page.getByTestId('mt-button-login-submit').click();

  //   // Si el test falla y hay trace, abre:
  //   // npx playwright show-trace test-results/<carpeta>/trace.zip
  // });

  // // ---------------------------------------------------------------------------
  // // 4. Reportes
  // // ---------------------------------------------------------------------------
  // test('adjuntar texto al reporte HTML', async ({ page }, testInfo) => {
  //   await page.getByTestId('mt-input-login-email').fill('elcristiano9095@gmail.com');

  //   const notas = [
  //     'Clase 16 - evidencias',
  //     `Proyecto: ${testInfo.project.name}`,
  //     `Archivo: ${testInfo.file}`,
  //     `Título: ${testInfo.title}`,
  //   ].join('\n');

  //   await testInfo.attach('notas-ejecucion', {
  //     body: notas,
  //     contentType: 'text/plain',
  //   });

  //   await expect(page.getByTestId('mt-button-login-submit')).toBeVisible();
  // });
});

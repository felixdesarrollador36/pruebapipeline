import { test, expect } from '@playwright/test';

test('test de navegacion de la pagina principal mente tester', async ({ page }, testInfo) => {
  await page.goto('https://mentetester.com/');
  await page.getByTestId('mt-nav-inicio').click();
  await page.getByTestId('mt-nav-programas').click();
  await page.getByTestId('mt-nav-temario').click();

  //captura de pantalla completa
  await page.screenshot({ path: testInfo.outputPath('evidencia-navegacion.jpg'), fullPage: true });

  //adjuntar la evidencia al reporte HTML de Playwright
  await testInfo.attach('evidencia-navegacion', {
    path: testInfo.outputPath('evidencia-navegacion.jpg'),
    contentType: 'image/jpeg',
  });
});

async function capturarYAdjuntar(locator, nombre, testInfo) {
  await expect(locator).toBeVisible();
  const ruta = testInfo.outputPath(`${nombre}.png`);
  await locator.screenshot({ path: ruta });
  await testInfo.attach(nombre, {
    path: ruta,
    contentType: 'image/png',
  });
}

test('test de navegacion captura de pantalla de un elemento', async ({ page }, testInfo) => {
  await page.goto('https://mentetester.com/');
  await expect(page).toHaveTitle(/Mente Tester/);

  const pasosNavegacion = [
    { testId: 'mt-nav-inicio', evidencia: 'nav-inicio' },
    { testId: 'mt-nav-programas', evidencia: 'nav-programas' },
    { testId: 'mt-nav-temario', evidencia: 'nav-temario' },
  ];

  for (const paso of pasosNavegacion) {
    const enlace = page.getByTestId(paso.testId);
    await capturarYAdjuntar(enlace, paso.evidencia, testInfo);
    await enlace.click();
    await page.waitForLoadState('domcontentloaded');
  }

  await expect(page.getByTestId('mt-nav-temario')).toBeVisible();
});

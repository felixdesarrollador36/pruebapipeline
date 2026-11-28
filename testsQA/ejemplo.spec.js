import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

// Ejercicio 5
test('abre la página y guarda una captura de pantalla', async ({ page }, testInfo) => {
  const home = new HomePage(page);

  await home.abrir();

  await expect(home.enlaceHeroPrincipal).toBeVisible();

  await home.guardarCaptura(testInfo);
});

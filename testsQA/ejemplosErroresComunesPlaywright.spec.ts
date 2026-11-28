// import { test, expect, Page, Locator } from '@playwright/test';

// /**
//  * Referencia educativa: 5 errores frecuentes en Playwright y cómo evitarlos.
//  * Los tests están deshabilitados para no afectar la suite real.
//  */

// test.describe('Errores comunes en Playwright (solo ejemplos)', () => {
//   test.skip(true, 'Archivo de referencia; no ejecutar en regresión.');

//   // ---------------------------------------------------------------------------
//   // 1. Esperas fijas (waitForTimeout) en lugar de esperas automáticas
//   // ---------------------------------------------------------------------------
//   test('1 - Esperas fijas vs auto-espera', async ({ page }) => {
//     await page.goto('https://mentetester.com/');

//     // ❌ MAL: esperar 5 s “por si acaso” (lento e inestable)
//     await page.waitForTimeout(5000);
//     await page.locator('text=Entrar').click();

//     // ✅ BIEN: Playwright reintenta hasta que el elemento esté listo
//     await page.getByRole('link', { name: 'Entrar', exact: true }).click();

//     // ✅ BIEN: esperar un estado concreto de la página
//     await page.waitForLoadState('domcontentloaded');
//     await page.waitForURL('**/login**', { timeout: 15_000 }).catch(() => {
//       /* URL distinta según la app */
//     });
//     await expect(
//       page.getByRole('link', { name: 'Entrar', exact: true })
//     ).toBeVisible();
//   });

//   // ---------------------------------------------------------------------------
//   // 2. XPath / CSS frágiles en lugar de localizadores orientados al usuario
//   // ---------------------------------------------------------------------------
//   test('2 - Selectores frágiles vs getByRole / getByLabel', async ({ page }) => {
//     await page.goto('https://mentetester.com/');

//     // ❌ MAL: XPath o CSS atados a la estructura del DOM
//     await page.locator('xpath=//div[3]/div[2]/button').click();
//     await page.locator('.btn-primary.submit-form').fill('admin@mentetester.com');
//     await page.locator('#root > div > main > form > input:nth-child(2)').fill('Admin123!');

//     // ✅ BIEN: localizadores que imitan lo que ve el usuario
//     await page.getByRole('link', { name: 'Entrar', exact: true }).click();
//     await page.getByPlaceholder('tu@correo.com').fill('admin@mentetester.com');
//     await page.getByPlaceholder('Tu contraseña').fill('Admin123!');
//     await page.getByRole('button', { name: 'Entrar' }).click();
//     await page.getByLabel('Navegación principal').getByRole('link', { name: 'Inicio' });
//   });

//   // ---------------------------------------------------------------------------
//   // 3. Olvidar await en llamadas asíncronas
//   // ---------------------------------------------------------------------------
//   test('3 - Falta de await', async ({ page }) => {
//     await page.goto('https://mentetester.com/');

//     const botonEntrar = page.getByRole('link', { name: 'Entrar', exact: true });

//     // ❌ MAL: sin await la acción no se espera; el test puede terminar antes
//     botonEntrar.click();
//     expect(page.url()).toContain('login');

//     // ✅ BIEN: cada interacción y aserción web-first con await
//     await botonEntrar.click();
//     await expect(page).toHaveURL(/login|entrar/i);
//   });

//   // ---------------------------------------------------------------------------
//   // 4. Aserciones genéricas vs aserciones web-first
//   // ---------------------------------------------------------------------------
//   test('4 - innerText manual vs expect(locator)', async ({ page }) => {
//     await page.goto('https://mentetester.com/');

//     const titulo = page.getByRole('heading', { level: 1 }).first();

//     // ❌ MAL: leer texto una vez; si el DOM tarda, falla al instante
//     const texto = await titulo.innerText();
//     expect(texto).toBe('De 0 a QA en 6 meses');

//     // ❌ MAL: comprobar visibilidad con lógica manual
//     const visible = await titulo.isVisible();
//     expect(visible).toBe(true);

//     // ✅ BIEN: reintenta hasta timeout configurado
//     await expect(titulo).toHaveText(/De 0 a QA/);
//     await expect(titulo).toBeVisible();
//     await expect(page).toHaveTitle(/Mente Tester/);
//   });

//   // ---------------------------------------------------------------------------
//   // 5. Todo en el spec vs Page Object Model (POM)
//   // ---------------------------------------------------------------------------
//   test('5 - Lógica en el spec vs POM', async ({ page }) => {
//     // ❌ MAL: selectores y flujo repetidos en cada test
//     await page.goto('https://mentetester.com/');
//     await page.getByRole('link', { name: 'Entrar', exact: true }).click();
//     await page.getByPlaceholder('tu@correo.com').fill('admin@mentetester.com');
//     await page.getByPlaceholder('Tu contraseña').fill('Admin123!');
//     await page.getByRole('button', { name: 'Entrar' }).click();
//     await expect(page.getByText('Gestión de cursos')).toBeVisible();

//     // ✅ BIEN: encapsular UI en una clase (ver LoginPage abajo)
//     const loginPage = new LoginPage(page);
//     await loginPage.abrir();
//     await loginPage.iniciarSesion('admin@mentetester.com', 'Admin123!');
//     await loginPage.esperarPanelAdmin();
//   });
// });

// // =============================================================================
// // Ejemplo mínimo de POM (buena práctica del punto 5)
// // =============================================================================

// class LoginPage {
//   readonly page: Page;
//   readonly linkEntrar: Locator;
//   readonly inputEmail: Locator;
//   readonly inputPassword: Locator;
//   readonly botonEntrar: Locator;
//   readonly textoPanelAdmin: Locator;

//   constructor(page: Page) {
//     this.page = page;
//     this.linkEntrar = page.getByRole('link', { name: 'Entrar', exact: true });
//     this.inputEmail = page.getByPlaceholder('tu@correo.com');
//     this.inputPassword = page.getByPlaceholder('Tu contraseña');
//     this.botonEntrar = page.getByRole('button', { name: 'Entrar' });
//     this.textoPanelAdmin = page.getByText('Gestión de cursos');
//   }

//   async abrir() {
//     await this.page.goto('https://mentetester.com/');
//     await expect(this.linkEntrar).toBeVisible();
//   }

//   async iniciarSesion(email: string, password: string) {
//     await this.linkEntrar.click();
//     await this.inputEmail.fill(email);
//     await this.inputPassword.fill(password);
//     await this.botonEntrar.click();
//   }

//   async esperarPanelAdmin() {
//     await expect(this.textoPanelAdmin).toBeVisible();
//   }
// }

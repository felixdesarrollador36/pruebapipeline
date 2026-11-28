// import { test, expect, BrowserContext, Page } from '@playwright/test';

// test.describe('Mente Tester', () => {
//   // Obligatorio cuando varios tests comparten la misma página
//   test.describe.configure({ mode: 'serial' });

//   let context: BrowserContext;
//   let page: Page;

//   async function irAlInicio() {
//     await page.goto('/', {
//       waitUntil: 'commit',
//       timeout: 60_000,
//     });

//     await expect(
//       page.getByRole('link', { name: 'Inicio', exact: true })
//     ).toBeVisible({ timeout: 30_000 });
//   }

//   test.beforeAll(async ({ browser }) => {
//     context = await browser.newContext();
//     page = await context.newPage();
//     await irAlInicio();
//   });

//   test.afterAll(async () => {
//     await context.close();
//   });

//   test('validar titulo de mente tester', async () => {
//     await expect(page).toHaveTitle(/Mente Tester/);
//   });

//   test('confirmar las opciones de mente tester', async () => {
//     await page.getByRole('link', {
//       name: 'Inicio',
//       exact: true
//     }).click();

//     await page.getByRole('link', {
//       name: 'Programas',
//       exact: true
//     }).click();

//     await page
//       .getByLabel('Navegación principal')
//       .getByRole('link', {
//         name: 'Temario',
//         exact: true
//       })
//       .click();

//     await page.getByRole('link', {
//       name: 'Nosotros',
//       exact: true
//     }).click();

//     await page.getByRole('link', {
//       name: 'Testimonios',
//       exact: true
//     }).click();
//   });

//   // test('Validar inicio sesion con credenciales correctas', async () => {
//   //   await irAlInicio();

//   //   await page.getByRole('link', {
//   //     name: 'Entrar',
//   //     exact: true
//   //   }).click();

//   //   await page
//   //     .getByPlaceholder('tu@correo.com')
//   //     .fill('admin@mentetester.com');

//   //   await page
//   //     .getByPlaceholder('Tu contraseña')
//   //     .fill('Admin123!');

//   //   await page.getByRole('button', {
//   //     name: 'Entrar'
//   //   }).click();

//   //   await expect(
//   //     page.getByText('Gestión de cursos')
//   //   ).toBeVisible();

//   //   await page.getByRole('button', {
//   //     name: 'Salir'
//   //   }).click();
//   // });

//   // test('Validar inicio sesion con credenciales Incorrectas', async () => {
//   //   await irAlInicio();

//   //   await page.getByRole('link', {
//   //     name: 'Entrar',
//   //     exact: true
//   //   }).click();

//   //   await page
//   //     .getByPlaceholder('tu@correo.com')
//   //     .fill('admin@mentetester.com');

//   //   await page
//   //     .getByPlaceholder('Tu contraseña')
//   //     .fill('Admin123!@!#!');

//   //   await page.getByRole('button', {
//   //     name: 'Entrar'
//   //   }).click();

//   //   await expect(
//   //     page.getByText('Email o contraseña incorrectos')
//   //   ).toBeVisible();
//   // });

//   // test('validar funcionalidad del boton Ver Programa', async() =>{
//   //   await irAlInicio();

//   //   //hacer click en el boton ver programas
//   //   await page.getByTestId('mt-link-hero-primary').click();

//   //   //confirmar el resultado esperado
    
//   // })

//   // test('Comprobar Funcionalidad de todos los Modulos', async() =>{

//   //   await page.pause();
//   //   await irAlInicio();

//   //   await page.getByTestId('mt-card-home-module-programas').click();
//   //    await irAlInicio();

//   //     await page.getByTestId('mt-card-home-module-practica-guiada').click();
//   //      await irAlInicio();


//   //       await page.getByTestId('mt-card-home-module-testimonios').click();
//   //        await irAlInicio();

//   //        await page.getByTestId('mt-card-home-module-preguntas').click();
//   //         await irAlInicio();

//   //        await page.getByTestId('mt-card-home-module-clase-gratis').click();
//   //         await irAlInicio();


        

//   // })


//   // test('Validar funcionalidad del boton de contacto', async () => {
// });

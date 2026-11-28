import { test, expect } from '@playwright/test';

// test('Acciones', async ({ page }) => {
//  await page.goto('https://www.mentetester.com/');

//  //hacer click en el boton de inicio
//  await page.getByTestId('mt-nav-inicio').click();

 
// });


test('validar login con credenciales correctas', async ({ page }, testInfo) => {
  await page.goto('https://mentetester.com/login');
 
  const ruta = testInfo.outputPath('captura-login-mente-tester.png');

  await page.screenshot({path: ruta, fullPage: true});

  await testInfo.attach('captura-login-mente-tester', {
    path: ruta,
    contentType: 'image/png',
  });
  //llenar el formulario de login
  await page.getByTestId('mt-input-login-email').fill('elcristiano9095@gmail.com');
 

  //llenar campo contraseña
  await page.getByTestId('mt-input-login-password').fill('123456');

  //hacer click en el boton de login
  await page.getByTestId('mt-button-login-submit').click();
});
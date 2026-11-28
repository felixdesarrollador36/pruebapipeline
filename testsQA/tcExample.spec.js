// import { test, expect } from '@playwright/test';

// test('Primer Caso de Prueba', async ({ page }) => {
//     // 1. Abrir el navegador y navegar a la URL
//     await page.goto('https://mentetester.com/login');


//     //mala practica de uso del locator
// //ejemplo de uso del locator
// const inputEmail = page.locator('input[name="email"]');
// await inputEmail.fill('elcristiano9095@gmail.com');


// //buena practica usando el getByRole
// const input = page.getByRole('textbox', { name: 'Email' });
// await input.fill('elcristiano9095@gmail.com');


// //buena practica usando el getByPlaceholder
// const input = page.getByPlaceholder('Enter your email');
// await input.fill('elcristiano9095@gmail.com');

// //buena practica usando el getByText
// const input = page.getByText('Email');
// await input.fill('elcristiano9095@gmail.com');

// //buena practica usando el getByLabel
// const input = page.getByLabel('Email');
// await input.fill('elcristiano9095@gmail.com');


// });


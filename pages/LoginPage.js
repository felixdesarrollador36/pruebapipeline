export class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.formulario = page.getByTestId('mt-form-login');
    this.email = page.getByTestId('mt-input-login-email');
    this.password = page.getByTestId('mt-input-login-password');
    this.botonEntrar = page.getByTestId('mt-button-login-submit');
    this.botonMostrarContrasena = page.getByTestId('mt-button-login-password-toggle');
    this.enlaceOlvidoContrasena = page.getByTestId('mt-link-forgot-password');
    this.enlaceCrearCuenta = page.getByTestId('mt-link-register');
  }

  async abrir() {
    await this.page.goto('/login');
  }

  /**
   * @param {string} email
   * @param {string} password
   */
  async iniciarSesion(email, password) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.botonEntrar.click();
  }

  /**
   * @param {import('@playwright/test').TestInfo} testInfo
   * @param {string} [nombre]
   */
  async guardarCaptura(testInfo, nombre = 'evidencia-login') {
    const ruta = testInfo.outputPath(`${nombre}.png`);

    await this.page.screenshot({ path: ruta, fullPage: true });

    await testInfo.attach(nombre, {
      path: ruta,
      contentType: 'image/png',
    });
  }
}

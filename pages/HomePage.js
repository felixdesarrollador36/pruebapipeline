export class HomePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.enlaceHeroPrincipal = page.getByTestId('mt-link-hero-primary');
  }

  async abrir() {
    await this.page.goto('/');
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

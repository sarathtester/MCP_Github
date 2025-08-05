// utils/basePage.js
// Base class for all Page Objects (POM)

const { expect } = require('@playwright/test');

class BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  async goto(url) {
    await this.page.goto(url);
  }

  async expectTitle(title) {
    await expect(this.page).toHaveTitle(title);
  }
}

module.exports = BasePage;

// pages/DashboardPage.js

class DashboardPage {
  constructor(page) {
    this.page = page;

    this.heading = page.getByRole('heading', { name: 'Dashboard' });
    this.userDropdown = page.locator('.oxd-userdropdown-tab')
    this.logoutMenuItem = page.getByRole('menuitem', { name: 'Logout' });
    this.sidebar = page.getByRole('navigation', { name: 'Sidepanel' });
  }

  async logout() {
    await this.userDropdown.click();
    await this.logoutMenuItem.click();
  }

  async isLoaded() {
    await this.heading.waitFor({ state: 'visible' });
  }
}

module.exports = { DashboardPage };
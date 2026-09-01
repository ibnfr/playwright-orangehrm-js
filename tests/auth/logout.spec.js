// tests/auth/logout.spec.js
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { DashboardPage } = require('../../pages/DashboardPage');

const VALID = {
  username: process.env.ADMIN_USERNAME ?? 'Admin',
  password: process.env.ADMIN_PASSWORD ?? 'admin123',
};

const PROTECTED_URL = '/web/index.php/pim/viewEmployeeList';

test.describe('TS-UI-AUTH-002 — Logout dan manajemen sesi', () => {
  let loginPage;
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);

    await loginPage.loginAs(VALID);
    await dashboardPage.isLoaded();
  });

  test('TC-UI-AUTH-002-1 — logout dari aplikasi', async ({ page }) => {
    await dashboardPage.logout();

    await expect(page).toHaveURL(/auth\/login/);
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('TC-UI-AUTH-002-3 — mengakses URL internal secara langsung setelah logout', async ({ page }) => {
    await dashboardPage.logout();
    await expect(page).toHaveURL(/auth\/login/);

    await page.goto(PROTECTED_URL);

    // Proteksi rute diverifikasi di sisi server, bukan sekadar
    // menyembunyikan menu di tampilan
    await expect(page).toHaveURL(/auth\/login/);
    await expect(loginPage.loginButton).toBeVisible();
    await expect(dashboardPage.sidebar).toBeHidden();
  });
});
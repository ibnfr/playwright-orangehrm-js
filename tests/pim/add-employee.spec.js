// tests/pim/add-employee.spec.js
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { PimPage } = require('../../pages/PimPage');

const VALID = {
  username: process.env.ADMIN_USERNAME ?? 'Admin',
  password: process.env.ADMIN_PASSWORD ?? 'admin123',
};

test.describe('TS-UI-PIM-001 — Penambahan data employee baru', () => {
  let pimPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    pimPage = new PimPage(page);

    await loginPage.loginAs(VALID);
    await page.getByRole('heading', { name: 'Dashboard' }).waitFor({ state: 'visible' });
    await pimPage.gotoAddEmployee();
  });

  test('TC-UI-PIM-001-2 — menambahkan employee tanpa mengisi field mandatory', async ({ page }) => {
    await pimPage.saveButton.click();

    await expect(pimPage.fieldErrors).toHaveCount(2);
    await expect(pimPage.fieldErrors.nth(0)).toHaveText('Required');
    await expect(pimPage.fieldErrors.nth(1)).toHaveText('Required');

    // User tetap berada di halaman form, tidak diarahkan ke detail employee
    await expect(page).toHaveURL(/addEmployee/);
  });
});
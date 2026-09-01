// tests/pim/search-employee.spec.js
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { PimPage } = require('../../pages/PimPage');
const { buildEmployee } = require('../helpers/employee-data');

const VALID = {
  username: process.env.ADMIN_USERNAME ?? 'Admin',
  password: process.env.ADMIN_PASSWORD ?? 'admin123',
};

const NON_EXISTING_NAME = 'ZZZTidakAda';

let employee;
let employeeLain;

// Test data disiapkan sendiri agar tidak bergantung pada isi
// database demo yang bisa berubah atau di-reset sewaktu-waktu
test.beforeAll(async ({ browser }) => {
  test.setTimeout(180000);
  const page = await browser.newPage();
  const loginPage = new LoginPage(page);
  const pimPage = new PimPage(page);

  await loginPage.loginAs(VALID);
  await page.getByRole('heading', { name: 'Dashboard' }).waitFor({ state: 'visible' });

  employee = buildEmployee();
  await pimPage.createEmployee(employee.firstName, employee.lastName);

  employeeLain = buildEmployee();
  await pimPage.createEmployee(employeeLain.firstName, employeeLain.lastName);

  await page.close();
});

test.describe('TS-UI-PIM-003 — Pencarian dan filter data employee', () => {
  let pimPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    pimPage = new PimPage(page);

    await loginPage.loginAs(VALID);
    await page.getByRole('heading', { name: 'Dashboard' }).waitFor({ state: 'visible' });
    await pimPage.gotoEmployeeList();
  });

  test('TC-UI-PIM-003-1 — mencari employee dengan nama parsial', async () => {
    await pimPage.searchByName(employee.firstName);

    await expect(pimPage.resultRows.first()).toBeVisible();
    await expect(pimPage.resultRows.first()).toContainText(employee.firstName);
    await expect(pimPage.noRecordsMessage).toBeHidden();
  });

  test('TC-UI-PIM-003-2 — mencari employee yang tidak terdaftar', async () => {
    await pimPage.searchByName(NON_EXISTING_NAME);

    await expect(pimPage.noRecordsMessage).toBeVisible();
    await expect(pimPage.resultRows).toHaveCount(0);
  });

  test('TC-UI-PIM-003-4 — mereset filter pencarian', async () => {
    await pimPage.searchByName(employee.firstName);
    await expect(pimPage.resultRows).toHaveCount(1);

    await pimPage.resetFilter();

    await expect(pimPage.employeeNameInput).toHaveValue('');
    await expect
      .poll(() => pimPage.getResultCount())
      .toBeGreaterThanOrEqual(2);
  });
});
// tests/auth/login.spec.js
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');

const VALID = {
  username: process.env.ADMIN_USERNAME ?? 'Admin',
  password: process.env.ADMIN_PASSWORD ?? 'admin123',
};

const INVALID_CREDENTIALS_MESSAGE = 'Invalid credentials';

test.describe('TS-UI-AUTH-001 — Login ke aplikasi OrangeHRM', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('TC-UI-AUTH-001-1 — login dengan kredensial Admin yang valid', async ({ page }) => {
    await loginPage.login(VALID.username, VALID.password);

    await expect(page).toHaveURL(/dashboard/);
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  });

  test('TC-UI-AUTH-001-2 — login dengan password tidak sesuai', async ({ page }) => {
    await loginPage.login(VALID.username, 'salahpassword');

    await expect(page).toHaveURL(/auth\/login/);
    await expect(loginPage.errorAlert).toHaveText(INVALID_CREDENTIALS_MESSAGE);
  });

  test('TC-UI-AUTH-001-3 — login dengan username tidak terdaftar', async ({ page }) => {
    await loginPage.login('UserTidakAda', VALID.password);

    // Pesan harus identik dengan kasus password salah agar sistem
    // tidak mengungkap apakah username atau password yang keliru
    await expect(loginPage.errorAlert).toHaveText(INVALID_CREDENTIALS_MESSAGE);
    await expect(page).toHaveURL(/auth\/login/);
  });

  test('TC-UI-AUTH-001-4 — login dengan kolom username dan password kosong', async ({ page }) => {
    await loginPage.loginButton.click();

    await expect(loginPage.fieldErrors).toHaveCount(2);
    await expect(loginPage.fieldErrors.nth(0)).toHaveText('Required');
    await expect(loginPage.fieldErrors.nth(1)).toHaveText('Required');
    await expect(page).toHaveURL(/auth\/login/);
  });

  test('TC-UI-AUTH-001-5 — verifikasi case sensitivity pada username', async ({ page }) => {
    await loginPage.login(VALID.username.toLowerCase(), VALID.password);

    // Hasil eksekusi manual: login diterima, username tidak case sensitive.
    // Perilaku ini masih menunggu konfirmasi requirement dari business user.
    await expect(page).toHaveURL(/dashboard/);
  });
});
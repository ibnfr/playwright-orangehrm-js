// playwright.config.js
require('dotenv').config();

const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',

  // Gagal di CI kalau ada test.only yang tertinggal
  forbidOnly: !!process.env.CI,

  // Instance demo publik cukup sering tidak stabil, jadi satu retry
  // membantu membedakan kegagalan nyata dari gangguan sesaat
  retries: process.env.CI ? 2 : 1,

  // Dibatasi supaya tidak membanjiri instance demo dengan request paralel
  workers: process.env.CI ? 1 : 2,

  reporter: [
    ['html', { open: 'never' }],
    ['list'],
  ],

  use: {
    baseURL: process.env.BASE_URL ?? 'https://opensource-demo.orangehrmlive.com',

    // Bukti hanya diambil saat dibutuhkan, agar ukuran repo tetap wajar
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',

    actionTimeout: 15_000,
    navigationTimeout: 30_000,
  },

  timeout: 60_000,
  expect: { timeout: 10_000 },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
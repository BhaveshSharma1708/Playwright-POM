const { defineConfig, devices } = require('@playwright/test');
const path =require('path');
const authFile= path.join(__dirname,'playwright/.auth/user.json');
module.exports = defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: {
    timeout: 5000,
  },
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    headless: false,
    baseURL: 'https://www.saucedemo.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    browserName: 'chromium',
  },
  projects: [{
    name : 'setup',
    testMatch: '**/*.setup.js'

  },
    {
      name: 'chromium',
      testMatch: '**/*.spec.js',
      use: {
        ...devices['Desktop Chrome'],
        storageState: authFile,
        browserName:'chromium'
      },
      dependencies:['setup']
    },
  ],
});

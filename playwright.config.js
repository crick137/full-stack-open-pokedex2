const { defineConfig } = require('@playwright/test')

module.exports = defineConfig({
  testDir: './e2e-tests',
  timeout: 30000,
  webServer: {
    command: 'npm run start-prod',
    port: 5000,
    reuseExistingServer: !process.env.CI
  },
  use: {
    baseURL: 'http://localhost:5000'
  }
})

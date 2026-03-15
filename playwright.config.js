import { defineConfig } from '@playwright/test';

export default defineConfig({
//   testDir: './tests',
projects: [
    {
      name: 'tests',
      testDir: './tests',
    },
    {
      name: 'tests1',
      testDir: './tests1',
    },
  ],
  use: {
    headless: true,
  },
  reporter: [
  ['list'],
  ['html', { open: 'never' }]
],
use: {
    screenshot: 'on',               // takes screenshot for every test
    video: 'retain-on-failure'      // optional, keep video only on failure
  }
});

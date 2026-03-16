// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  /* Increased timeout to give Firefox more time to launch on older systems */
  timeout: 60000, 
  
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1, // Recommended: at least 1 retry to capture traces
  workers: process.env.CI ? 1 : undefined,

  reporter: [['html', { open: 'on-failure' }]],

  use: {
    headless: false,

    /* KEEPS ASSETS FOR EVERY FAILED TEST */
    // 'on' would save for every test (passed or failed)
    // 'only-on-failure' / 'retain-on-failure' saves every failure in the run
    screenshot: 'only-on-failure', 
    trace: 'retain-on-failure',    
    video: 'retain-on-failure', // Added video for even better debugging
    
    ignoreHTTPSErrors: true,
  },

  projects: [
    {
      name: 'chrome',
      use: { 
        ...devices['Desktop Chrome'],
        channel: 'chrome', 
      },
    },
    {
      name: 'firefox',
      use: { 
        ...devices['Desktop Firefox'],
        /* This helps if Firefox launch is blocked by proxy/certs */
        launchOptions: {
          args: ['--ignore-certificate-errors']
        }
      },
    },
  ],
});
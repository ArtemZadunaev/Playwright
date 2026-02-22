// playwright.config.js
module.exports = {
  testDir: './tests',
  timeout: 30000,
  use: {
    baseURL: 'https://netology.ru',
    headless: false, 
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    video: 'off',
    screenshot: 'off',
    use: {
  baseURL: 'https://netology.ru',
  headless: false,
  viewport: { width: 1280, height: 720 },
  ignoreHTTPSErrors: true,
  video: 'off',
  screenshot: 'off',

  // Скрыть следы автоматизации
  contextOptions: {
    bypassCSP: true,
    javaScriptEnabled: true,
  },

  // Добавляем инициализацию страницы
  launchOptions: {
    slowMo: 500,
    args: [
      '--disable-blink-features=AutomationControlled',
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-infobars',
      '--start-maximized',
    ],
  },
},

    // Добавьте контекст без изоляции
    launchOptions: {
      slowMo: 500, // имитация "человеческих" действий
    },
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...require('@playwright/test').devices['Desktop Chrome'],
        // Убираем флаги, указывающие на автоматизацию
        viewport: { width: 1280, height: 720 },
      },
    },
  ],
};
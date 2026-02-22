import { test, expect } from "@playwright/test";
const { chromium } = require("playwright");
const { email, pass } = require("../user");

test("вход в аккаунт Netology", async ({ page }) => {
  //  переходим
  await page.goto("https://netology.ru/");
   await page.screenshot({ path: 'AuthSucces/1.png' })
  await page.click("text=Войти");
   await page.screenshot({ path: 'AuthSucces/2.png' })
  await page.click("text=Войти по почте");
   await page.screenshot({ path: 'AuthSucces/3.png' })
  await page.fill('[placeholder="Email"]', email);
   await page.screenshot({ path: 'AuthSucces/4.png' })
  await page.fill('[placeholder="Пароль"]', pass);
   await page.screenshot({ path: 'AuthSucces/5.png' })
  await page.click('[data-testid="login-submit-btn"]');

  // Проверка успешного входа
  await expect(page.getByRole("link", { name: "Моё обучение" })).toBeVisible({
    timeout: 20000,
  });
  await page.screenshot({ path: 'AuthSucces/6.png' })

  // Проверка URL после входа
  await expect(page).toHaveURL("https://netology.ru/profile/9780691", {
    timeout: 5000,
  });
});

test("Попытка входа в  аккаунт Netology с невалидными данными", async ({
  page,
}) => {
  await page.goto("https://netology.ru/");
  await page.screenshot({ path: 'AuthUnSucces/1.png' })
  await page.click("text=Войти");
  await page.screenshot({ path: 'AuthUnSucces/2.png' })
  await page.click("text=Войти по почте");
  await page.screenshot({ path: 'AuthUnSucces/3.png' })

  // Заполнение формы входа
  await page.fill('[placeholder="Email"]', "Varvara@yandex.ru");
  await page.fill('[placeholder="Пароль"]', "qwerty123");
  await page.screenshot({ path: 'AuthUnSucces/4.png' })

  // Клик по кнопке входа
  await page.click('[data-testid="login-submit-btn"]');
  await page.screenshot({ path: 'AuthUnSucces/5.png' })

  // Проверка видимости сообщения об ошибке
  const error = page.locator("text=Вы ввели неправильно логин или пароль.");
  await expect(error).toBeVisible({ timeout: 10000 });
  await page.screenshot({ path: 'AuthUnSucces/6.png' })
});

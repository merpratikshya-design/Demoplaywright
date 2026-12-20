
const { test, expect } = require('@playwright/test');

test('Login Test', async ({ page }) => {

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    await page.locator('#username').fill('rahulshettyacademy');

    await page.locator('#password').fill('Learning@830$3mK2');

    await page.locator('#terms').check();

    await page.getByRole('button', { name: 'Sign In' }).click();

    // Wait for navigation
    await page.waitForURL(/angularpractice\/shop/);

    // Verify URL
    //await expect(page).toHaveURL(/angularpractice\/shop/);

});

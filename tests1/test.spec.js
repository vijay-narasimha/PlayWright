import { test, expect } from '@playwright/test';

test.describe('UI Testing Playground Tests', () => {
  test('Home page loads', async ({ page }) => {
    await page.goto('http://www.uitestingplayground.com/home');
    await expect(page).toHaveTitle(/UI Test Automation/);
  });

  test('Navigate to Sample App and login successfully', async ({ page }) => {
    await page.goto('http://www.uitestingplayground.com/sampleapp');

    await page.fill('[name="UserName"]', 'test');
    await page.fill('[name="Password"]', 'pwd');

    await page.click('button:has-text("Log In")');

    await expect(page.locator('#loginstatus')).toHaveText(/Welcome, test!/);
  });

  test('Login fails with wrong password', async ({ page }) => {
    await page.goto('http://www.uitestingplayground.com/sampleapp');

    await page.fill('[name="UserName"]', 'test');
    await page.fill('[name="Password"]', 'wrong');


    await page.click('button:has-text("Log In")');

    await expect(page.locator('#loginstatus')).toHaveText(
      /Invalid username\/password/,
    );
  });

//   test('Test dynamic ID button', async ({ page }) => {
//     await page.goto('http://www.uitestingplayground.com/dynamicid');

//     await page.click('button.btn-primary');
//     await expect(page.locator('button.btn-primary')).toBeVisible();
//   });

});

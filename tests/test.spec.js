import { test, expect } from '@playwright/test';
import users from './users.json';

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





  for (const user of users) {
    test(`Login test for ${user.username} and ${user.password}`, async ({ page }) => {
      await page.goto('http://www.uitestingplayground.com/sampleapp');

      await page.fill('[name="UserName"]', user.username);
      await page.fill('[name="Password"]', user.password);
      await page.click('button:has-text("Log In")');

      if ( user.password === 'pwd') {
        await expect(page.locator('#loginstatus')).toHaveText(
          new RegExp(`Welcome, ${user.username}!`)
        );
      } else {
        await expect(page.locator('#loginstatus')).toHaveText(/Invalid username\/password/);
      }
    });
  }



});

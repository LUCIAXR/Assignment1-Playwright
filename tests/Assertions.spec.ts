import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').press('End');
  await page.locator('[data-test="password"]').press('ArrowDown');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('123456');
  await page.locator('[data-test="login-button"]').click();

  await expect(page.locator('[data-test="error"]')).toBeVisible();

  await expect(page.locator('[data-test="error"]')).toContainText('do not match');
  
  await expect(page.getByPlaceholder('Username')).toHaveClass(/input_error/);

  await expect(page.locator('[data-test="error"]')).not.toBeVisible();

  await expect(page.locator('[data-test="inventory-item-description"]').first());
  await expect(page.locator('[data-test="inventory-list"]')).toContainText('$7.99');
});
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  await expect(page).toHaveURL(/.*inventory.html/); //ยืนยันว่า URL เปลี่ยนไปที่หน้า inventory แล้วครับ
  await expect(page.locator('[data-test="title"]')).toBeVisible();
  await expect(page.locator('[data-test="title"]')).toBeVisible();
  await expect(page.locator('[data-test="title"]')).toContainText('Products'); //ยืนยันว่ามี Heading ชื่อ Products แล้วครับ
  await page.locator('[data-test="item-0-title-link"]').click();
  await page.locator('[data-test="back-to-products"]').click();
  await expect(page.locator('.inventory_item')).toHaveCount(6);//ยืนยันว่ามีสินค้า 6 รายการแล้วครับ
  });
import { test, expect } from '@playwright/test';
import {products } from '../testData/products.json'


test('test', async ({ page }) => {
  await page.goto('https://demoblaze.com/');
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').click();
  await page.locator('#loginusername').fill('AnushaK');
  await page.locator('#loginusername').press('Tab');
  await page.locator('#loginpassword').fill('Catsndogs@12345');
  await page.getByRole('button', { name: 'Log in' }).click();
  products.forEach((product, index) => {
  test(`Add  prodct ${product.ProductName}`, async({ page}) => {
    await page.getByRole('link', { name: product.ProductName }).click();
    page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'Add to cart' }).click();
  await page.getByRole('link', { name: 'Home (current)' }).click();
  await page.getByRole('link', { name: 'Delete' }).nth(2).click();
  await page.getByRole('link', { name: 'Delete' }).nth(2).click();
  await page.getByRole('button', { name: 'Place Order' }).click();
  await page.getByRole('textbox', { name: 'Total: 1830 Name:' }).click();
  await page.getByRole('textbox', { name: 'Total: 1830 Name:' }).fill('AnushaK');
  await page.getByRole('textbox', { name: 'Total: 1830 Name:' }).press('Tab');
  await page.getByRole('textbox', { name: 'Country:' }).fill('India');
  await page.getByRole('textbox', { name: 'Country:' }).press('Tab');
  await page.getByRole('textbox', { name: 'City:' }).fill('Hyderabad');
  await page.getByRole('textbox', { name: 'Credit card:' }).click();
  await page.getByRole('textbox', { name: 'Credit card:' }).fill('123');
  await page.getByRole('textbox', { name: 'Credit card:' }).press('Tab');
  await page.getByRole('textbox', { name: 'Month:' }).fill('May');
  await page.getByRole('textbox', { name: 'Month:' }).press('Tab');
  await page.getByRole('dialog', { name: 'Place order' }).click();
});
  })})
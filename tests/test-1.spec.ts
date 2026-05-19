import {test, expect } from '@playwright/test'
import {products } from '../testData/products.json'


test.describe('Add and Delete Items', () => {
test.beforeEach(async({ page }) => {
   await page.goto('https://demoblaze.com/');
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').click();
  await page.locator('#loginusername').fill('AnushaK');
  await page.locator('#loginusername').press('Tab');
  await page.locator('#loginpassword').fill('Catsndogs@12345');
  await page.getByRole('button', { name: 'Log in' }).click();
})
})




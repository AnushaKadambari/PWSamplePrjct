# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: demoBlaze.spec.ts >> Add and Delete Items >> Delete from Cart
- Location: tests\demoBlaze.spec.ts:28:5

# Error details

```
Error: page.waitForSelector: Target page, context or browser has been closed
Call log:
  - waiting for locator('#tbodyid tr') to be visible

```

# Test source

```ts
  1  | import {test, expect } from '@playwright/test';
  2  | import {products } from '../testData/products.json'
  3  | 
  4  | test.describe('Add and Delete Items', () => {
  5  | 
  6  | test.beforeEach('Login', async({ page }) => {
  7  |     await page.goto('https://www.demoblaze.com/');
  8  | })
  9  | products.forEach((product, index) => {
  10 |   test(`Add  prodct ${product.ProductName}`, async({ page}) => {
  11 |    
  12 |     await page.getByRole('link', { name: product.ProductName }).click();
  13 |      await page.getByRole('link', { name: 'Add to cart' }).click();
  14 |      page.on('dialog', async dialog => {
  15 |      console.log(dialog.message());
  16 |      await dialog.accept();
  17 |      })
  18 |      await page.getByRole('link', { name: 'Cart', exact: true }).click();
  19 |     await expect(page.getByRole('cell', {name: product.ProductName})).toBeVisible();
  20 |     await page.getByRole('link', {name: 'Home'}).click();
  21 |     // await page.getByRole('link', { name: 'Cart', exact: true }).click();
  22 |     // await expect(page.locator('#tbodyid tr')).toHaveCount(3);
  23 | 
  24 | 
  25 | })
  26 | })
  27 | 
  28 | test('Delete from Cart', async({page}) => {
  29 |     await page.getByRole('link', { name: 'Cart', exact: true}).click();
> 30 |     await page.waitForSelector('#tbodyid tr');
     |                ^ Error: page.waitForSelector: Target page, context or browser has been closed
  31 |     const del = page.locator ('#tbodyid tr').filter({hasText: `${products[2]}`})
  32 |  del.getByText('Delete').click()
  33 |    
  34 | //   await page.locator('#tbodyid tr').nth(2).getByText('Delete').click();
  35 | //await page.waitForTimeout(15000)
  36 |     await expect(page.locator('#tbodyid tr')).toHaveCount(2);
  37 | })
  38 | test('Place Order and confirm', async({page}) => {
  39 |      await page.getByRole('link', { name: 'Cart', exact: true }).click();
  40 |       await page.getByRole('button', { name: 'Place Order' }).click();
  41 |       await page.waitForTimeout(15000)
  42 |       await page.getByRole('textbox', { name: 'Name:' }).fill('AnushaK');
  43 |   
  44 |       await page.getByRole('textbox', { name: 'Country:' }).fill('India');
  45 |       await page.getByRole('textbox', { name: 'City:' }).fill('Hyderabad');
  46 |       await page.getByRole('textbox', { name: 'Credit card:' }).fill('123456');
  47 |       await page.getByRole('textbox', { name: 'Month:' }).fill('May');
  48 |        await page.getByRole('textbox', { name: 'Year:' }).fill('2026');
  49 |       await page.getByRole('button', { name: 'Purchase' }).click();
  50 |       await expect(page.getByRole('heading', { name: 'Thank you for your purchase!'})).toBeVisible();
  51 | 
  52 |     })
  53 | 
  54 | })
  55 | 
  56 | 
```
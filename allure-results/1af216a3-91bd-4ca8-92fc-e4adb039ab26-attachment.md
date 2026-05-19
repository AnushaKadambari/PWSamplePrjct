# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: demoBlaze.spec.ts >> Add and Delete Items >> Add  prodct Nokia lumia 1520
- Location: tests\demoBlaze.spec.ts:11:13

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('cell', { name: 'Nokia lumia 1520' })
Expected: visible
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByRole('cell', { name: 'Nokia lumia 1520' })

```

# Test source

```ts
  1  | import {test, expect } from '@playwright/test';
  2  | import {products } from '../testData/products.json'
  3  | 
  4  | test.describe('Add and Delete Items', () => {
  5  | 
  6  |     test.beforeEach('Demoblaze Valid Login Test', async({ page }) => {
  7  |     await page.goto('https://www.demoblaze.com/')
  8  | 
  9  |     })
  10 |     products.forEach((product, index) => {
  11 |         test(`Add  prodct ${product.ProductName}`, async({ page}) => {
  12 |     
  13 |         await page.getByRole('link', { name: product.ProductName }).click();
  14 |         await page.getByRole('link', { name: 'Add to cart' }).click();
  15 |         page.on('dialog', async dialog => {
  16 |         console.log(dialog.message());
  17 |         await dialog.accept();
  18 |         })
  19 |         await page.getByRole('link', { name: 'Cart', exact: true }).click();
> 20 |         await expect(page.getByRole('cell', {name: product.ProductName})).toBeVisible();
     |                                                                           ^ Error: expect(locator).toBeVisible() failed
  21 |         await page.getByRole('link', {name: 'Home'}).click();
  22 |         await page.getByRole('link', { name: 'Cart', exact: true }).click();
  23 |      //   await expect(page.locator('#tbodyid tr')).toHaveCount(index);
  24 |     })
  25 | })
  26 | 
  27 | test('Delete from Cart', async({page}) => {
  28 |     await page.getByRole('link', { name: 'Cart', exact: true}).click();
  29 |     await page.waitForSelector('#tbodyid tr');
  30 |     const del = page.locator ('#tbodyid tr').filter({hasText: `${products[2]}`})
  31 |  del.getByText('Delete').click()
  32 |    
  33 | //   await page.locator('#tbodyid tr').nth(2).getByText('Delete').click();
  34 | //await page.waitForTimeout(15000)
  35 |     await expect(page.locator('#tbodyid tr')).toHaveCount(2);
  36 | })
  37 | // test('Place Order and confirm', async({page}) => {
  38 | //      await page.getByRole('link', { name: 'Cart', exact: true }).click();
  39 | //       await page.getByRole('button', { name: 'Place Order' }).click();
  40 | //       await page.waitForTimeout(15000)
  41 | //       await page.getByRole('textbox', { name: 'Name:' }).fill('AnushaK');
  42 |   
  43 | //       await page.getByRole('textbox', { name: 'Country:' }).fill('India');
  44 | //       await page.getByRole('textbox', { name: 'City:' }).fill('Hyderabad');
  45 | //       await page.getByRole('textbox', { name: 'Credit card:' }).fill('123456');
  46 | //       await page.getByRole('textbox', { name: 'Month:' }).fill('May');
  47 | //        await page.getByRole('textbox', { name: 'Year:' }).fill('2026');
  48 | //       await page.getByRole('button', { name: 'Purchase' }).click();
  49 | //       await expect(page.getByRole('heading', { name: 'Thank you for your purchase!'})).toBeVisible();
  50 | 
  51 | //     })
  52 | 
  53 | })
  54 | 
  55 | 
```
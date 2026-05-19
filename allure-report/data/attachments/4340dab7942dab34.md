# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: demoBlaze.spec.ts >> Add and Delete Items >> Add  prodct Nexus 6
- Location: tests\demoBlaze.spec.ts:10:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('cell', { name: 'Nexus 6' })
Expected: visible
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByRole('cell', { name: 'Nexus 6' })

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - text:             
  - navigation [ref=e2]:
    - generic [ref=e3]:
      - link "PRODUCT STORE" [ref=e4] [cursor=pointer]:
        - /url: index.html
        - img [ref=e5]
        - text: PRODUCT STORE
      - list [ref=e7]:
        - listitem [ref=e8]:
          - link "Home (current)" [ref=e9] [cursor=pointer]:
            - /url: index.html
            - text: Home
            - generic [ref=e10]: (current)
        - listitem [ref=e11]:
          - link "Contact" [ref=e12] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=e13]:
          - link "About us" [ref=e14] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=e15]:
          - link "Cart" [ref=e16] [cursor=pointer]:
            - /url: cart.html
        - listitem [ref=e17]:
          - link "Log in" [ref=e18] [cursor=pointer]:
            - /url: "#"
        - listitem
        - listitem
        - listitem [ref=e19]:
          - link "Sign up" [ref=e20] [cursor=pointer]:
            - /url: "#"
  - generic [ref=e24]:
    - generic:
      - list [ref=e25]:
        - listitem [ref=e26] [cursor=pointer]
        - listitem [ref=e27] [cursor=pointer]
        - listitem [ref=e28] [cursor=pointer]
      - link:
        - /url: "#myCarousel-2"
      - link:
        - /url: "#myCarousel-2"
  - generic [ref=e31]:
    - generic [ref=e34]:
      - heading "About Us" [level=4] [ref=e35]
      - paragraph [ref=e36]: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
    - generic [ref=e39]:
      - heading "Get in Touch" [level=4] [ref=e40]
      - paragraph [ref=e41]: "Address: 2390 El Camino Real"
      - paragraph [ref=e42]: "Phone: +440 123456"
      - paragraph [ref=e43]: "Email: demo@blazemeter.com"
    - heading "PRODUCT STORE" [level=4] [ref=e47]:
      - img [ref=e48]
      - text: PRODUCT STORE
  - contentinfo [ref=e49]:
    - paragraph [ref=e50]: Copyright © Product Store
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
> 19 |     await expect(page.getByRole('cell', {name: product.ProductName})).toBeVisible();
     |                                                                       ^ Error: expect(locator).toBeVisible() failed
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
  30 |     await page.waitForSelector('#tbodyid tr');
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
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: addtocartAndDel.spec.ts >> Add and Delete Items >> Add  prodct Nexus 6
- Location: tests\addtocartAndDel.spec.ts:28:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator:  locator('#nameofuser')
Expected: visible
Received: hidden
Timeout:  5000ms

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('#nameofuser')
    9 × locator resolved to <a href="#" id="nameofuser" class="nav-link"></a>
      - unexpected value "hidden"

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - dialog "Log in" [ref=e2]:
    - document [ref=e3]:
      - generic [ref=e4]:
        - generic [ref=e5]:
          - heading "Log in" [level=5] [ref=e6]
          - button "Close" [ref=e7] [cursor=pointer]: ×
        - generic [ref=e9]:
          - generic [ref=e10]:
            - generic [ref=e11]: "Username:"
            - textbox [ref=e12]: AnushaK
          - generic [ref=e13]:
            - generic [ref=e14]: "Password:"
            - textbox [ref=e15]: Catsdogs@123456
        - generic [ref=e17]:
          - button "Close" [ref=e18]
          - button "Log in" [active] [ref=e19]
  - text:             
  - navigation [ref=e20]:
    - link "PRODUCT STORE" [ref=e21] [cursor=pointer]:
      - /url: index.html
      - img [ref=e22]
      - text: PRODUCT STORE
    - list [ref=e24]:
      - listitem [ref=e25]:
        - link "Home (current)" [ref=e26] [cursor=pointer]:
          - /url: index.html
          - text: Home
          - generic [ref=e27]: (current)
      - listitem [ref=e28]:
        - link "Contact" [ref=e29] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e30]:
        - link "About us" [ref=e31] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e32]:
        - link "Cart" [ref=e33] [cursor=pointer]:
          - /url: cart.html
      - listitem [ref=e34]:
        - link "Log in" [ref=e35] [cursor=pointer]:
          - /url: "#"
      - listitem
      - listitem
      - listitem [ref=e36]:
        - link "Sign up" [ref=e37] [cursor=pointer]:
          - /url: "#"
    - generic [ref=e39]:
      - list [ref=e40]:
        - listitem [ref=e41] [cursor=pointer]
        - listitem [ref=e42] [cursor=pointer]
        - listitem [ref=e43] [cursor=pointer]
      - img "Second slide" [ref=e46]
      - button "Previous" [ref=e47] [cursor=pointer]:
        - generic [ref=e49]: Previous
      - button "Next" [ref=e50] [cursor=pointer]:
        - generic [ref=e52]: Next
  - generic [ref=e54]:
    - generic [ref=e56]:
      - link "CATEGORIES" [ref=e57] [cursor=pointer]:
        - /url: ""
      - link "Phones" [ref=e58] [cursor=pointer]:
        - /url: "#"
      - link "Laptops" [ref=e59] [cursor=pointer]:
        - /url: "#"
      - link "Monitors" [ref=e60] [cursor=pointer]:
        - /url: "#"
    - list [ref=e63]:
      - listitem [ref=e64]:
        - button "Previous" [ref=e65]
      - listitem [ref=e66]:
        - button "Next" [ref=e67] [cursor=pointer]
  - generic [ref=e69]:
    - generic [ref=e72]:
      - heading "About Us" [level=4] [ref=e73]
      - paragraph [ref=e74]: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
    - generic [ref=e77]:
      - heading "Get in Touch" [level=4] [ref=e78]
      - paragraph [ref=e79]: "Address: 2390 El Camino Real"
      - paragraph [ref=e80]: "Phone: +440 123456"
      - paragraph [ref=e81]: "Email: demo@blazemeter.com"
    - heading "PRODUCT STORE" [level=4] [ref=e85]:
      - img [ref=e86]
      - text: PRODUCT STORE
  - contentinfo [ref=e87]:
    - paragraph [ref=e88]: Copyright © Product Store
```

# Test source

```ts
  1  | import {test, expect } from '@playwright/test';
  2  | import {products } from '../testData/products.json'
  3  | 
  4  | 
  5  | test.describe('Add and Delete Items', () => {
  6  | 
  7  | 
  8  |     test.beforeEach(async({ page }) => {
  9  |        // test('test', async ({ page }) => {
  10 |         await page.goto('https://www.demoblaze.com/')
  11 |        // await page.waitForTimeout(2000)
  12 |        await page.getByRole('link', { name: 'Log in' }).click()
  13 |         const modal = page.locator('#logInModal')
  14 |         await expect(modal).toBeVisible()
  15 |        await page.locator('#loginusername').fill('AnushaK')
  16 |        await page.locator('#loginpassword').fill('Catsdogs@123456')
  17 |        await page.getByRole('button', { name: 'Log in' }).click();
> 18 |        await expect(page.locator('#nameofuser')).toBeVisible()
     |                                                  ^ Error: expect(locator).toBeVisible() failed
  19 |        
  20 |        
  21 |     //    const message = page.locator('#nameofuser');
  22 |     //    await expect(message).toHaveText('Welcome AnushaK');
  23 |     //    await expect(message).toBeVisible();
  24 |     })
  25 |     //add 3 items from json
  26 | 
  27 | products.forEach((product, index) => {
  28 |   test(`Add  prodct ${product.ProductName}`, async({ page}) => {
  29 |     await page.getByRole('link', { name: product.ProductName }).click();
  30 |      await page.getByRole('link', { name: 'Add to cart' }).click();
  31 | 
  32 |        //await page.getByRole('link', { name: 'Samsung galaxy s6' }).click();
  33 |    page.on('dialog', async dialog => {
  34 |      console.log(dialog.message());
  35 |      await dialog.accept();
  36 |   
  37 | })
  38 | await page.getByRole('link', { name: 'Cart', exact: true }).click();
  39 | await expect(page.getByRole('cell', {name: product.ProductName})).toBeVisible();
  40 | await page.getByRole('link', {name: 'Home(current)'}).click();
  41 | })
  42 | })
  43 |         
  44 | 
  45 | // test('Delete from Cart', async({page}) => {
  46 | //     await page.getByRole('link', { name: 'Cart', exact: true }).click();
  47 | //     const del = page.locator (('#tbodyid tr')).filter({hasText: `${products[2].ProductName}`})
  48 | //     del.getByText('Delete').click()
  49 | //     await expect(page.locator('#tbodyid tr')).toHaveCount(2)
  50 | // })
  51 | 
  52 | // test('Place Order and confirm', async({page}) => {
  53 | //      await page.getByRole('link', { name: 'Cart', exact: true }).click();
  54 | //       await page.getByRole('button', { name: 'Place Order' }).click();
  55 | //       await page.waitForTimeout(15000)
  56 | //       await page.getByRole('textbox', { name: 'Name:' }).fill('AnushaK');
  57 |   
  58 | //       await page.getByRole('textbox', { name: 'Country:' }).fill('India');
  59 | //       await page.getByRole('textbox', { name: 'City:' }).fill('Hyderabad');
  60 | //       await page.getByRole('textbox', { name: 'Credit card:' }).fill('123456');
  61 | //       await page.getByRole('textbox', { name: 'Month:' }).fill('May');
  62 | //        await page.getByRole('textbox', { name: 'Year:' }).fill('2026');
  63 | //       await page.getByRole('button', { name: 'Purchase' }).click();
  64 | //       await expect(page.getByRole('heading', { name: 'Thank you for your purchase!'})).toBeVisible();
  65 | 
  66 | //     })
  67 | 
  68 | })
  69 | 
```
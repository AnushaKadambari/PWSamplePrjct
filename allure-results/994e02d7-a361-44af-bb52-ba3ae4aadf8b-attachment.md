# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test-7.spec.ts >> test
- Location: tests\test-7.spec.ts:3:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('link', { name: 'Delete' }).nth(2)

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
            - /url: "#"
        - listitem
        - listitem [ref=e17]:
          - link "Log out" [ref=e18] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=e19]:
          - link "Welcome AnushaK" [ref=e20] [cursor=pointer]:
            - /url: "#"
        - listitem
  - generic [ref=e22]:
    - generic [ref=e23]:
      - heading "Products" [level=2] [ref=e24]
      - table [ref=e26]:
        - rowgroup [ref=e27]:
          - row "Pic Title Price x" [ref=e28]:
            - columnheader "Pic" [ref=e29]
            - columnheader "Title" [ref=e30]
            - columnheader "Price" [ref=e31]
            - columnheader "x" [ref=e32]
        - rowgroup [ref=e33]:
          - row "Nexus 6 650 Delete" [ref=e34]:
            - cell [ref=e35]:
              - img [ref=e36]
            - cell "Nexus 6" [ref=e37]
            - cell "650" [ref=e38]
            - cell "Delete" [ref=e39]:
              - link "Delete" [ref=e40] [cursor=pointer]:
                - /url: "#"
    - generic [ref=e41]:
      - heading "Total" [level=2] [ref=e42]
      - heading "650" [level=3] [ref=e45]
      - button "Place Order" [ref=e46]
  - generic [ref=e48]:
    - generic [ref=e51]:
      - heading "About Us" [level=4] [ref=e52]
      - paragraph [ref=e53]: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
    - generic [ref=e56]:
      - heading "Get in Touch" [level=4] [ref=e57]
      - paragraph [ref=e58]: "Address: 2390 El Camino Real"
      - paragraph [ref=e59]: "Phone: +440 123456"
      - paragraph [ref=e60]: "Email: demo@blazemeter.com"
    - heading "PRODUCT STORE" [level=4] [ref=e64]:
      - img [ref=e65]
      - text: PRODUCT STORE
  - contentinfo [ref=e66]:
    - paragraph [ref=e67]: Copyright © Product Store
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('test', async ({ page }) => {
  4  |   await page.goto('https://demoblaze.com/');
  5  |   await page.getByRole('link', { name: 'Log in' }).click();
  6  |   await page.locator('#loginusername').click();
  7  |   await page.locator('#loginusername').fill('AnushaK');
  8  |   await page.locator('#loginpassword').click();
  9  |   await page.locator('#loginpassword').fill('Catsndogs@12345');
  10 |   await page.getByRole('button', { name: 'Log in' }).click();
  11 |   await page.getByRole('link', { name: 'Samsung galaxy s6' }).click();
  12 |   page.once('dialog', dialog => {
  13 |     console.log(`Dialog message: ${dialog.message()}`);
  14 |     dialog.dismiss().catch(() => {});
  15 |   });
  16 |   await page.getByRole('link', { name: 'Add to cart' }).click();
  17 |   await page.getByRole('link', { name: 'Cart', exact: true }).click();
  18 |   await page.getByRole('link', { name: 'Home (current)' }).click();
  19 |   await page.getByRole('link', { name: 'Nokia lumia' }).click();
  20 |   await page.getByRole('link', { name: 'Cart', exact: true }).click();
  21 |   await page.getByRole('link', { name: 'Home (current)' }).click();
  22 |   await page.getByRole('link', { name: 'Nokia lumia' }).click();
  23 |   page.once('dialog', dialog => {
  24 |     console.log(`Dialog message: ${dialog.message()}`);
  25 |     dialog.dismiss().catch(() => {});
  26 |   });
  27 |   await page.getByRole('link', { name: 'Add to cart' }).click();
  28 |   await page.getByRole('link', { name: 'Cart', exact: true }).click();
  29 |   await page.getByRole('link', { name: 'Home (current)' }).click();
  30 |   await page.getByRole('link', { name: 'Nexus' }).click();
  31 |   page.once('dialog', dialog => {
  32 |     console.log(`Dialog message: ${dialog.message()}`);
  33 |     dialog.dismiss().catch(() => {});
  34 |   });
  35 |   await page.getByRole('link', { name: 'Add to cart' }).click();
  36 |   await page.getByRole('link', { name: 'Cart', exact: true }).click();
> 37 |   await page.getByRole('link', { name: 'Delete' }).nth(2).click();
     |                                                           ^ Error: locator.click: Test timeout of 30000ms exceeded.
  38 |   await page.getByRole('button', { name: 'Place Order' }).click();
  39 |   await page.getByRole('textbox', { name: 'Total: 1180 Name:' }).click();
  40 |   await page.getByRole('textbox', { name: 'Total: 1180 Name:' }).press('NumLock');
  41 |   await page.getByRole('textbox', { name: 'Total: 1180 Name:' }).fill('Anusha');
  42 |   await page.getByRole('textbox', { name: 'Total: 1180 Name:' }).press('Tab');
  43 |   await page.getByRole('textbox', { name: 'Country:' }).fill('India');
  44 |   await page.getByRole('textbox', { name: 'Country:' }).press('Tab');
  45 |   await page.getByRole('textbox', { name: 'City:' }).fill('Hyderabad');
  46 |   await page.getByRole('textbox', { name: 'City:' }).press('Tab');
  47 |   await page.getByRole('textbox', { name: 'Credit card:' }).fill('123');
  48 |   await page.getByRole('textbox', { name: 'Credit card:' }).press('Tab');
  49 |   await page.getByRole('textbox', { name: 'Month:' }).fill('May');
  50 |   await page.getByRole('textbox', { name: 'Month:' }).press('Tab');
  51 |   await page.getByRole('textbox', { name: 'Month:' }).click();
  52 |   await page.getByRole('textbox', { name: 'Month:' }).press('Tab');
  53 | });
```
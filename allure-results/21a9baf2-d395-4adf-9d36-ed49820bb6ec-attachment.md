# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test-8.spec.ts >> test
- Location: tests\test-8.spec.ts:3:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('textbox', { name: 'Total: 1470 Name:' })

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
          - row "Samsung galaxy s6 360 Delete" [ref=e34]:
            - cell [ref=e35]:
              - img [ref=e36]
            - cell "Samsung galaxy s6" [ref=e37]
            - cell "360" [ref=e38]
            - cell "Delete" [ref=e39]:
              - link "Delete" [ref=e40] [cursor=pointer]:
                - /url: "#"
          - row "Nokia lumia 1520 820 Delete" [ref=e41]:
            - cell [ref=e42]:
              - img [ref=e43]
            - cell "Nokia lumia 1520" [ref=e44]
            - cell "820" [ref=e45]
            - cell "Delete" [ref=e46]:
              - link "Delete" [ref=e47] [cursor=pointer]:
                - /url: "#"
          - row "Samsung galaxy s6 360 Delete" [ref=e48]:
            - cell [ref=e49]:
              - img [ref=e50]
            - cell "Samsung galaxy s6" [ref=e51]
            - cell "360" [ref=e52]
            - cell "Delete" [ref=e53]:
              - link "Delete" [ref=e54] [cursor=pointer]:
                - /url: "#"
          - row "Nexus 6 650 Delete" [ref=e55]:
            - cell [ref=e56]:
              - img [ref=e57]
            - cell "Nexus 6" [ref=e58]
            - cell "650" [ref=e59]
            - cell "Delete" [ref=e60]:
              - link "Delete" [ref=e61] [cursor=pointer]:
                - /url: "#"
    - generic [ref=e62]:
      - heading "Total" [level=2] [ref=e63]
      - heading "2190" [level=3] [ref=e66]
      - button "Place Order" [ref=e67]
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
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('test', async ({ page }) => {
  4  |   await page.goto('https://demoblaze.com/');
  5  |   await page.getByRole('link', { name: 'Log in' }).click();
  6  |   await page.locator('#loginusername').click();
  7  |   await page.locator('#loginusername').fill('AnushaK');
  8  |   await page.locator('#loginusername').press('Tab');
  9  |   await page.locator('#loginpassword').fill('Catsndogs@12345');
  10 |   await page.locator('#loginpassword').press('Enter');
  11 |   await page.getByRole('button', { name: 'Log in' }).click();
  12 |   await page.getByRole('link', { name: 'Samsung galaxy s6' }).click();
  13 |   await page.getByRole('link', { name: 'Home (current)' }).click();
  14 |   await page.getByRole('heading', { name: 'Nokia lumia' }).click();
  15 |   page.once('dialog', dialog => {
  16 |     console.log(`Dialog message: ${dialog.message()}`);
  17 |     dialog.dismiss().catch(() => {});
  18 |   });
  19 |   await page.getByRole('link', { name: 'Add to cart' }).click();
  20 |   await page.getByRole('link', { name: 'Home (current)' }).click();
  21 |   await page.getByText('The Motorola Google Nexus 6').click();
  22 |   await page.getByRole('link', { name: 'Nexus' }).click();
  23 |   page.once('dialog', dialog => {
  24 |     console.log(`Dialog message: ${dialog.message()}`);
  25 |     dialog.dismiss().catch(() => {});
  26 |   });
  27 |   await page.getByRole('link', { name: 'Add to cart' }).click();
  28 |   await page.getByRole('link', { name: 'Cart', exact: true }).click();
  29 |   await page.getByRole('link', { name: 'Home (current)' }).click();
  30 |   await page.getByRole('link', { name: 'Nokia lumia' }).click();
  31 |   page.once('dialog', dialog => {
  32 |     console.log(`Dialog message: ${dialog.message()}`);
  33 |     dialog.dismiss().catch(() => {});
  34 |   });
  35 |   await page.getByRole('link', { name: 'Add to cart' }).click();
  36 |   await page.getByRole('link', { name: 'Cart', exact: true }).click();
  37 |   await page.getByRole('link', { name: 'Home (current)' }).click();
  38 |   await page.getByRole('link', { name: 'Samsung galaxy s6' }).click();
  39 |   page.once('dialog', dialog => {
  40 |     console.log(`Dialog message: ${dialog.message()}`);
  41 |     dialog.dismiss().catch(() => {});
  42 |   });
  43 |   await page.getByRole('link', { name: 'Add to cart' }).click();
  44 |   await page.getByRole('link', { name: 'Cart', exact: true }).click();
  45 |   await page.getByRole('button', { name: 'Place Order' }).click();
  46 |   await page.getByRole('dialog', { name: 'Place order' }).getByLabel('Close').click();
  47 |   await page.getByRole('link', { name: 'Delete' }).nth(2).click();
  48 |   await page.getByRole('link', { name: 'Cart' }).click();
  49 |   await page.getByRole('button', { name: 'Place Order' }).click();
> 50 |   await page.getByRole('textbox', { name: 'Total: 1470 Name:' }).click();
     |                                                                  ^ Error: locator.click: Test timeout of 30000ms exceeded.
  51 |   await page.getByRole('textbox', { name: 'Total: 1470 Name:' }).fill('Anu');
  52 |   await page.getByRole('textbox', { name: 'Total: 1470 Name:' }).press('Tab');
  53 |   await page.getByRole('textbox', { name: 'Country:' }).fill('India');
  54 |   await page.getByRole('textbox', { name: 'Country:' }).press('Tab');
  55 |   await page.getByRole('textbox', { name: 'Total: 1470 Name:' }).click();
  56 |   await page.getByRole('textbox', { name: 'Total: 1470 Name:' }).fill('Anu');
  57 |   await page.getByRole('textbox', { name: 'Total: 1470 Name:' }).press('Tab');
  58 |   await page.getByRole('textbox', { name: 'Country:' }).press('Tab');
  59 |   await page.getByRole('textbox', { name: 'City:' }).fill('Hyd');
  60 |   await page.getByRole('textbox', { name: 'City:' }).press('Tab');
  61 |   await page.getByRole('textbox', { name: 'Credit card:' }).fill('123');
  62 |   await page.getByRole('textbox', { name: 'Credit card:' }).press('Tab');
  63 |   await page.getByRole('textbox', { name: 'Month:' }).fill('May');
  64 |   await page.getByRole('textbox', { name: 'Month:' }).press('Tab');
  65 |   await page.getByRole('textbox', { name: 'Month:' }).click();
  66 |   await page.getByRole('textbox', { name: 'Month:' }).press('Tab');
  67 |   await page.getByRole('textbox', { name: 'Year:' }).press('Tab');
  68 |   await page.getByLabel('Place order').getByText('Close').press('Tab');
  69 |   await page.locator('div').filter({ hasText: 'Credit card:' }).nth(4).click();
  70 |   await page.getByRole('dialog', { name: 'Place order' }).getByLabel('Close').click();
  71 | });
```
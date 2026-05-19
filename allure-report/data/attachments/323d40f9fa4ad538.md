# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: launchContext.spec.ts >> Launch Context Test
- Location: tests\launchContext.spec.ts:3:5

# Error details

```
Error: page.waitForTimeout: Target page, context or browser has been closed
```

# Test source

```ts
  1  | import { chromium, test , expect } from "@playwright/test";
  2  | 
  3  | test('Launch Context Test', async() => {
  4  |     const browser = await chromium.launch({
  5  |         headless: false
  6  |     })
  7  |     const  contextOne = await browser.newContext()
  8  |     const pageOne = await contextOne.newPage()
  9  |     await pageOne.setViewportSize({ width: 1080, height: 720})
  10 |     await pageOne.waitForTimeout(2000)
  11 |     await pageOne.goto('https://jqueryui.com/autocomplete/')
  12 |     contextOne.close()
  13 | 
  14 |     const  contextTwo = await browser.newContext()
  15 |     const pageTwo = await contextTwo.newPage()
  16 |     await pageOne.setViewportSize({ width: 980, height: 600})
> 17 |     await pageOne.waitForTimeout(2000)
     |                   ^ Error: page.waitForTimeout: Target page, context or browser has been closed
  18 |     await pageOne.goto('https://automationbookstore.dev/')
  19 |     await pageOne.waitForTimeout(2000)
  20 | 
  21 |      const pageThree = await contextTwo.newPage()
  22 |      await pageThree.setViewportSize( {width: 800, height: 500})
  23 |      await pageThree.goto('https://demo.playwright.dev/todomvc/#/')
  24 |      await pageThree.waitForTimeout(2000)
  25 |     
  26 | 
  27 | 
  28 | })
```
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: apiTesting\mockAPITest.spec.ts >> API Moking testing >> Read the HAR file
- Location: tests\apiTesting\mockAPITest.spec.ts:39:10

# Error details

```
Error: page.routeFromHAR: ENOENT: no such file or directory, open 'C:\Workspace\PWSamplePrjct\har\tags.har'
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test'
  2  | 
  3  | test.describe('API Moking testing', () => {
  4  |     test('Mock tag list - replase tags', async ({ page }) => {
  5  | 
  6  |         //Mock tags at Network layer
  7  |         await page.route('https://conduit-realworld-example-app.fly.dev/api/tags', async route => {
  8  |             const json = {
  9  |                 'tags': ['playwright', 'Mock API']
  10 |             }
  11 |             route.fulfill({ json})
  12 |         })
  13 |         await page.goto('https://conduit-realworld-example-app.fly.dev/')
  14 |         await page.waitForTimeout(3000)
  15 |         await expect(page.getByRole('button', { name : 'playwright'})).toBeVisible()
  16 |     })
  17 |     test('Mock tag list - append new tags', async ({ page }) => {
  18 | 
  19 |         //Mock tags at Network layer
  20 |         await page.route('https://conduit-realworld-example-app.fly.dev/api/tags', async route => {
  21 |             const response = await route.fetch()
  22 |             const json = await response.json()
  23 |             console.log(json)
  24 |             json.tags.unshift('playwright')
  25 |             await route.fulfill({ response, json})
  26 |         })
  27 |         await page.goto('https://conduit-realworld-example-app.fly.dev/')
  28 |          await page.waitForTimeout(3000)
  29 |         await expect(page.getByRole('button', { name : 'playwright'})).toBeVisible()
  30 |     })
  31 |     test('Record theHAR file', async({ page }) => {
  32 |         await page.routeFromHAR('./har/tags.har', {
  33 |             url: 'https://conduit-realworld-example-app.fly.dev/api/tags',
  34 |             update: true
  35 |         })
  36 |         await page.goto('https://conduit-realworld-example-app.fly.dev/')
  37 |     })
  38 |     //playwrightMockAPI
  39 |     test.only('Read the HAR file', async({ page }) =>
  40 |     {
> 41 |        await page.routeFromHAR('./har/tags.har', {
     |                   ^ Error: page.routeFromHAR: ENOENT: no such file or directory, open 'C:\Workspace\PWSamplePrjct\har\tags.har'
  42 |             url: 'https://conduit-realworld-example-app.fly.dev/api/tags',
  43 |             update: false
  44 |         })
  45 |         await page.goto('https://conduit-realworld-example-app.fly.dev/')
  46 |          await page.waitForTimeout(3000)
  47 |         await expect(page.getByRole('button', { name : 'playwright'})).toBeVisible()
  48 |     })
  49 | })
```
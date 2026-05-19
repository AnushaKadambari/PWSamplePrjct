# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: alert.spec.ts >> Various Alerts Tests >> Prompt Test
- Location: tests\alert.spec.ts:29:10

# Error details

```
ReferenceError: alertText1 is not defined
```

```
Error: locator.click: Test ended.
Call log:
  - waiting for getByRole('button', { name: 'Prompt Alert' })
    - locator resolved to <button id="promptBtn" onclick="myFunctionPrompt()">Prompt Alert</button>
  - attempting click action
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - performing click action

```

# Test source

```ts
  1  | import{test, expect} from '@playwright/test'
  2  | 
  3  | test.describe('Various Alerts Tests', () => {
  4  | 
  5  |     test.beforeEach(async({page}) => {
  6  |         await page.goto('https://testautomationpractice.blogspot.com/')
  7  |     })
  8  | 
  9  |     test('SimpleAlertnTest', async ({ page}) =>{
  10 |         page.on('dialog', async(alertBox) => {
  11 |             const alertText = alertBox.message()
  12 |             expect(alertText).toBe( 'I am an alert box!')
  13 |             await alertBox.accept()
  14 |         })
  15 |         await page.getByRole('button', {name: 'Simple Alert'}).click()
  16 |     })
  17 | 
  18 |     //Alert:2
  19 |     test('ConfirmationAlert Test', async ({ page}) =>{
  20 |         page.on('dialog', async(alertBox2) => {
  21 |             const alertText1 = alertBox2.message()
  22 |             expect(alertText1).toBe( 'Press a button!')
  23 |             await alertBox2.accept()
  24 |         })
  25 |         await page.getByRole('button', {name: 'Confirmation Alert'}).click()
  26 |     })
  27 | 
  28 |     //Alert3:
  29 |      test('Prompt Test', async ({ page}) =>{
  30 |         page.on('dialog', async(alertBox3) => {
  31 |             const alertMessage = alertBox3.message()
  32 |             expect(alertText1).toBe( 'HarryPotter')
  33 |             await alertBox2.accept()
  34 |         })
> 35 |         await page.getByRole('button', {name: 'Prompt Alert'}).click()
     |                                                                ^ Error: locator.click: Test ended.
  36 |     })
  37 | })
  38 | 
  39 | 
```
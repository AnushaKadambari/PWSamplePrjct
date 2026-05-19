# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: firstSample.spec.ts >> Locators usig filters
- Location: tests\firstSample.spec.ts:25:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Samsung galaxy s6' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByRole('heading', { name: 'Samsung galaxy s6' })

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
  1  | import { test, expect } from '@playwright/test'
  2  | 
  3  | test('Sample Locator Test', async({page}) => {
  4  |     await page.goto('https://testautomationpractice.blogspot.com/')
  5  |     const pwLink = page.getByRole('link', { name: 'PlaywrightPractice'})
  6  |     await pwLink.click()
  7  |     await expect(page).toHaveTitle(/PlaywrightPractice/)
  8  |     const inpBox = page.getByRole('textbox', {name: 'Username:' })
  9  |     await inpBox.fill('TestUser')
  10 | 
  11 |     console.log(await inpBox.inputValue())
  12 |     expect(await inpBox.inputValue()).toBe('TestUser')
  13 | 
  14 |     await page.getByRole('button', {name: 'START'}).click()
  15 |     const newBtn = page.getByRole('button', { name: 'STOP'})
  16 |     expect(await newBtn.textContent()).toBe('STOP')
  17 | 
  18 |     // await page.getByLabel('Email Address:').fill('user1@gmail.com')
  19 | 
  20 |     // await page.getByPlaceholder('Enter your full name').fill('Test User')
  21 | 
  22 |     // const toolTipTxt = await page.getByTitle('tooltip text').textContent()
  23 |     // console.log('Tooltip Text: ', toolTipTxt)
  24 | })
  25 | test('Locators usig filters', async({page}) => {
  26 |     await page.goto('https://www.demoblaze.com/')
  27 |     await page.waitForTimeout(10000)
  28 |     const itemLink = page.locator('div.card-block a')
  29 |     const itemsCount = await itemLink.count()
  30 |     expect(itemsCount).toBe(9)
  31 | 
  32 |     await expect(itemLink).toHaveCount(9)
  33 | 
  34 |     console.log('Getting the text of all the items: ', await itemLink.allInnerTexts())
  35 | 
  36 |     //Method1: to get all text and select an item
  37 |     // // for(let i=0; i< itemsCount; i++){
  38 |     // //     const itemText = await itemLink.nth(i).textContent()
  39 |     // //     console.log('Item text: ', itemText)
  40 |     // //     if(itemText?.trim() === 'Samsung galaxy s6'){
  41 |     // //         await itemLink.nth(i).click()
  42 |     // //         break
  43 |     // //     }
  44 |     // // }
  45 |     // await page.waitForTimeout(2000)
  46 |     // //Method2: to get all text and select an item
  47 |     //  const texts = await itemLink.evaluateAll(list => 
  48 |     //     list.map(item => item.textContent)
  49 |     //  )
  50 |     //  console.log('All Texts: ',texts)
  51 |     //  await itemLink.nth(0).click()
  52 |     //  await page.waitForTimeout(2000)
  53 | 
  54 |     //  //Method3: Using filter to select an item
  55 |      await itemLink.filter({hasText: 'Samsung galaxy s6'}).click()
  56 |         await page.waitForTimeout(2000)
  57 | 
> 58 |         await expect(page.getByRole('heading', {name: 'Samsung galaxy s6'})).toBeVisible()
     |                                                                              ^ Error: expect(locator).toBeVisible() failed
  59 |     
  60 |     //   })
  61 |     })
```
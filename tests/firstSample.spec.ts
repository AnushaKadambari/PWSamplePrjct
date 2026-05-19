import { test, expect } from '@playwright/test'

test('Sample Locator Test', async({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    const pwLink = page.getByRole('link', { name: 'PlaywrightPractice'})
    await pwLink.click()
    await expect(page).toHaveTitle(/PlaywrightPractice/)
    const inpBox = page.getByRole('textbox', {name: 'Username:' })
    await inpBox.fill('TestUser')

    console.log(await inpBox.inputValue())
    expect(await inpBox.inputValue()).toBe('TestUser')

    await page.getByRole('button', {name: 'START'}).click()
    const newBtn = page.getByRole('button', { name: 'STOP'})
    expect(await newBtn.textContent()).toBe('STOP')

    // await page.getByLabel('Email Address:').fill('user1@gmail.com')

    // await page.getByPlaceholder('Enter your full name').fill('Test User')

    // const toolTipTxt = await page.getByTitle('tooltip text').textContent()
    // console.log('Tooltip Text: ', toolTipTxt)
})
test('Locators usig filters', async({page}) => {
    await page.goto('https://www.demoblaze.com/')
    await page.waitForTimeout(10000)
    const itemLink = page.locator('div.card-block a')
    const itemsCount = await itemLink.count()
    expect(itemsCount).toBe(9)

    await expect(itemLink).toHaveCount(9)

    console.log('Getting the text of all the items: ', await itemLink.allInnerTexts())

    //Method1: to get all text and select an item
    // // for(let i=0; i< itemsCount; i++){
    // //     const itemText = await itemLink.nth(i).textContent()
    // //     console.log('Item text: ', itemText)
    // //     if(itemText?.trim() === 'Samsung galaxy s6'){
    // //         await itemLink.nth(i).click()
    // //         break
    // //     }
    // // }
    // await page.waitForTimeout(2000)
    // //Method2: to get all text and select an item
    //  const texts = await itemLink.evaluateAll(list => 
    //     list.map(item => item.textContent)
    //  )
    //  console.log('All Texts: ',texts)
    //  await itemLink.nth(0).click()
    //  await page.waitForTimeout(2000)

    //  //Method3: Using filter to select an item
     await itemLink.filter({hasText: 'Samsung galaxy s6'}).click()
        await page.waitForTimeout(2000)

        await expect(page.getByRole('heading', {name: 'Samsung galaxy s6'})).toBeVisible()
    
    //   })
    })
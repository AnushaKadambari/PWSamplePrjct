import{test, expect} from '@playwright/test'

test.describe('Checkbox and Radio Button Tests', () => {

    test.beforeEach(async({page}) => {
        await page.goto('https://testautomationpractice.blogspot.com/')
    })

    test('Chectbox Test', async({page})=>
    {
        await page.getByRole('checkbox', { name: 'Sunday'}).check()
        const mondayCheckbox = page.getByRole('checkbox', { name: 'Monday'})
        await mondayCheckbox.check()
        await page.getByRole('checkbox', { name: 'Tuesday'}).check()
        await expect(mondayCheckbox).toBeChecked()
        await mondayCheckbox.uncheck()
        await expect(mondayCheckbox).not.toBeChecked()
    })
    test('Multi Select Dropdown Test', async({page}) =>{
        const mulSel = page.locator('#animals')
        mulSel.scrollIntoViewIfNeeded()
        await mulSel.selectOption(
            [{ label:'Cheetah' },
                {index: 4},
                {value: 'lion'}
            ])
            await page.waitForTimeout(2000)
    })  
    
})
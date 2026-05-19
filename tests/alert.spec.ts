import{test, expect} from '@playwright/test'

test.describe('Various Alerts Tests', () => {

    test.beforeEach(async({page}) => {
        await page.goto('https://testautomationpractice.blogspot.com/')
    })

    test('SimpleAlertnTest', async ({ page}) =>{
        page.on('dialog', async(alertBox) => {
            const alertText = alertBox.message()
            expect(alertText).toBe( 'I am an alert box!')
            await alertBox.accept()
        })
        await page.getByRole('button', {name: 'Simple Alert'}).click()
    })

    //Alert:2
    test('ConfirmationAlert Test', async ({ page}) =>{
        page.on('dialog', async(alertBox2) => {
            const alertText1 = alertBox2.message()
            expect(alertText1).toBe( 'Press a button!')
            await alertBox2.accept()
        })
        await page.getByRole('button', {name: 'Confirmation Alert'}).click()
    })

    //Alert3:
     test('Prompt Test', async ({ page}) =>{
        page.on('dialog', async(alertBox3) => {
            const alertMessage = alertBox3.message()
            expect(alertText1).toBe( 'HarryPotter')
            await alertBox2.accept()
        })
        await page.getByRole('button', {name: 'Prompt Alert'}).click()
    })
})


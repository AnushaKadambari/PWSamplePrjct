import {test, expect } from '@playwright/test';

test.describe('Various Mouse Action Tests', () =>{
    test.beforeEach(async({page}) =>{
        await page.goto('https://testautomationpractice.blogspot.com/')
    })

    test('Double click Tets', async({page}) =>{
        await page.getByRole('button', {name: 'Copy Text'}).dblclick()
        await page.locator('#field2').click({button: 'right'})
        await page.waitForTimeout(2000)
    })
    

    test('Move to Element and Click Test', async({page}) =>{
        await page.getByRole('button', {name: 'Point Me'}).hover()
        await page.getByRole('link', {name: 'Laptops'}).click()
    })

    test('Scroll to Element Test', async({page}) => {
        await page.mouse.wheel(0, 1200)
        await page.waitForTimeout(2000)
    })
})
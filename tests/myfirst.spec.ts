import { test, expect } from '@playwright/test'
//import { test } from './paramData.ts'
import {users } from './users.json'

// test('Valid Login Test', async ({page}) => {
//     await page.goto
// })

// const usernames = ['standard_user', 'visual_user']
// for(const username of usernames) {
//     test(`valid login with ${username}`, async({ page}) => {
//         await page.goto('https://www.saucedemo.com/');
//         await page.locator('[data-test="username"]').fill(username)
//         await page.locator('[data-test="password"]').fill('secret_sauce');
//         await page.locator('[data-test="login-button"]').click();
//         await expect(page.locator('[data-test="title"]')).toContainText('Products');
//     })

    users.forEach((user, index) => {
        test(`Login into App with User ${user.username}`, async({ page}) => {
             await page.goto('https://www.saucedemo.com/');
        await page.locator('[data-test="username"]').fill(user.username)
        await page.locator('[data-test="password"]').fill(user.password);
        await page.locator('[data-test="login-button"]').click();
        await expect(page.locator('[data-test="title"]')).toContainText('Products');
    })
 }) 
    

    



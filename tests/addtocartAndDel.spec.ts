import {test, expect } from '@playwright/test';
import {products } from '../testData/products.json'


test.describe('Add and Delete Items', () => {


    test.beforeEach(async({ page }) => {
       // test('test', async ({ page }) => {
        await page.goto('https://www.demoblaze.com/')
       // await page.waitForTimeout(2000)
       await page.getByRole('link', { name: 'Log in' }).click()
        const modal = page.locator('#logInModal')
        await expect(modal).toBeVisible()
       await page.locator('#loginusername').fill('AnushaK')
       await page.locator('#loginpassword').fill('Catsdogs@123456')
       await page.getByRole('button', { name: 'Log in' }).click();
       await expect(page.locator('#nameofuser')).toBeVisible()
       
       
    //    const message = page.locator('#nameofuser');
    //    await expect(message).toHaveText('Welcome AnushaK');
    //    await expect(message).toBeVisible();
    })
    //add 3 items from json

products.forEach((product, index) => {
  test(`Add  prodct ${product.ProductName}`, async({ page}) => {
    await page.getByRole('link', { name: product.ProductName }).click();
     await page.getByRole('link', { name: 'Add to cart' }).click();

       //await page.getByRole('link', { name: 'Samsung galaxy s6' }).click();
   page.on('dialog', async dialog => {
     console.log(dialog.message());
     await dialog.accept();
  
})
await page.getByRole('link', { name: 'Cart', exact: true }).click();
await expect(page.getByRole('cell', {name: product.ProductName})).toBeVisible();
await page.getByRole('link', {name: 'Home(current)'}).click();
})
})
        

// test('Delete from Cart', async({page}) => {
//     await page.getByRole('link', { name: 'Cart', exact: true }).click();
//     const del = page.locator (('#tbodyid tr')).filter({hasText: `${products[2].ProductName}`})
//     del.getByText('Delete').click()
//     await expect(page.locator('#tbodyid tr')).toHaveCount(2)
// })

// test('Place Order and confirm', async({page}) => {
//      await page.getByRole('link', { name: 'Cart', exact: true }).click();
//       await page.getByRole('button', { name: 'Place Order' }).click();
//       await page.waitForTimeout(15000)
//       await page.getByRole('textbox', { name: 'Name:' }).fill('AnushaK');
  
//       await page.getByRole('textbox', { name: 'Country:' }).fill('India');
//       await page.getByRole('textbox', { name: 'City:' }).fill('Hyderabad');
//       await page.getByRole('textbox', { name: 'Credit card:' }).fill('123456');
//       await page.getByRole('textbox', { name: 'Month:' }).fill('May');
//        await page.getByRole('textbox', { name: 'Year:' }).fill('2026');
//       await page.getByRole('button', { name: 'Purchase' }).click();
//       await expect(page.getByRole('heading', { name: 'Thank you for your purchase!'})).toBeVisible();

//     })

})

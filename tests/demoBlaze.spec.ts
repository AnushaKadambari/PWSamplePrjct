import {test, expect } from '@playwright/test';
import {products } from '../testData/products.json'

test.describe('Add and Delete Items', () => {

    test.beforeEach('Demoblaze Valid Login Test', async({ page }) => {
    await page.goto('https://www.demoblaze.com/')

    })
    products.forEach((product, index) => {
        test(`Add  prodct ${product.ProductName}`, async({ page}) => {
    
        await page.getByRole('link', { name: product.ProductName }).click();
        await page.getByRole('link', { name: 'Add to cart' }).click();
        page.on('dialog', async dialog => {
        console.log(dialog.message());
        await dialog.accept();
        })
        await page.getByRole('link', { name: 'Cart', exact: true }).click();
        await expect(page.getByRole('cell', {name: product.ProductName})).toBeVisible();
        await page.getByRole('link', {name: 'Home'}).click();
        await page.getByRole('link', { name: 'Cart', exact: true }).click();
     //   await expect(page.locator('#tbodyid tr')).toHaveCount(index);
    })
})

test('Delete from Cart', async({page}) => {
    await page.getByRole('link', { name: 'Cart', exact: true}).click();
    await page.waitForSelector('#tbodyid tr');
    const del = page.locator ('#tbodyid tr').filter({hasText: `${products[2]}`})
 del.getByText('Delete').click()
   
//   await page.locator('#tbodyid tr').nth(2).getByText('Delete').click();
//await page.waitForTimeout(15000)
    await expect(page.locator('#tbodyid tr')).toHaveCount(2);
})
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


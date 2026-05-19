# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: apiTesting\petDetails.spec.ts >> API Testing-CRUD Methods >> Create new pet details
- Location: tests\apiTesting\petDetails.spec.ts:37:9

# Error details

```
TypeError: jsonData.status is not a function
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test'
  2  | import  pet  from '../../testData/pet.json'
  3  | 
  4  | test.describe('API Testing-CRUD Methods', () => {
  5  | 
  6  |     test('fetch pet details', async({request}) =>{
  7  |         const response = await request.get('/booking')
  8  |         const resStatus = response.status()
  9  |         console.log(resStatus)
  10 |         expect(response.status()).toBe(200)
  11 |         expect(response.ok()).toBeTruthy()
  12 |         const headers = response.headers()
  13 |         console.log('Headers.....', headers['content-type'])
  14 |         expect(headers['content-type']).toEqual('application/json; charset=utf-8')
  15 |         const jsonData = await response.json()
  16 |         console.log('Json data list...', jsonData)
  17 |     })
  18 | 
  19 |     test('Fetch pet details', async({request}) =>{
  20 |         const response = await request.get('https://petstore.swagger.io/v2/pet/548661')
  21 |         const resStatus = response.status()
  22 |         console.log(resStatus)
  23 |         expect(response.status()).toBe(200)
  24 |        // expect(response.ok()).toBeTruthy()
  25 |         const headers = response.headers()
  26 |         console.log('Headers.....', headers['content-type'])
  27 |         //expect(headers['content-type']).toEqual('application/json; charset=utf-8')
  28 |         expect(headers['content-type']).toEqual('application/json')
  29 |         const jsonData = await response.json()
  30 |         console.log('Json data list...', jsonData)
  31 |         expect(jsonData.category.name).toBe('kangs name')
  32 |         expect(jsonData.tags[0].name).toBe('kangs tag 548661')
  33 |         
  34 |         //  expect(jsonData.firstname).toBe('Jane')
  35 |         //  expect(jsonData.bookingdates.checkin).toBe('2018-01-01')
  36 |     })
  37 |     test('Create new pet details', async({request}) =>{
  38 |         const response = await request.post('https://petstore.swagger.io/v2/pet',
  39 |             {
  40 |                  headers:{
  41 |                     'accept': 'application/json',
  42 |                     'Content-Type': 'application/json'
  43 |                  },
  44 |                  data: pet
  45 |             }
  46 |         )
  47 |         console.log(response.status())
  48 |         const jsonData = await response.json()
  49 |         console.log(await response.json())
  50 |         expect(response.status()).toBe(200)
  51 |         expect(jsonData.name).toBe('Puppy')
  52 |         expect(jsonData.tags[1].name).toBe('mini')
  53 |          expect(jsonData).toHaveProperty('name','Puppy')
> 54 |          expect(jsonData.status()).toContain('available')
     |                          ^ TypeError: jsonData.status is not a function
  55 |          
  56 | 
  57 |     })
  58 |     
  59 | })
  60 | 
```
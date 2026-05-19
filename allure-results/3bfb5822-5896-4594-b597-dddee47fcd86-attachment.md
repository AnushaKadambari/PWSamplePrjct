# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: apiTesting\petDetails.spec.ts >> API Testing-CRUD Methods >> Update pet details
- Location: tests\apiTesting\petDetails.spec.ts:60:9

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "chocky"
Received: "choky"
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test'
  2  | import  pet  from '../../testData/pet.json'
  3  | import updatePet from '../../testData/updatePet.json'
  4  | 
  5  | test.describe('API Testing-CRUD Methods', () => {
  6  | 
  7  |     test('fetch pet details', async({request}) =>{
  8  |         const response = await request.get('/booking')
  9  |         const resStatus = response.status()
  10 |         console.log(resStatus)
  11 |         expect(response.status()).toBe(200)
  12 |         expect(response.ok()).toBeTruthy()
  13 |         const headers = response.headers()
  14 |         console.log('Headers.....', headers['content-type'])
  15 |         expect(headers['content-type']).toEqual('application/json; charset=utf-8')
  16 |         const jsonData = await response.json()
  17 |         console.log('Json data list...', jsonData)
  18 |     })
  19 | 
  20 |     test('Fetch pet details', async({request}) =>{
  21 |         const response = await request.get('https://petstore.swagger.io/v2/pet/548661')
  22 |         const resStatus = response.status()
  23 |         console.log(resStatus)
  24 |         expect(response.status()).toBe(200)
  25 |        // expect(response.ok()).toBeTruthy()
  26 |         const headers = response.headers()
  27 |         console.log('Headers.....', headers['content-type'])
  28 |         //expect(headers['content-type']).toEqual('application/json; charset=utf-8')
  29 |         expect(headers['content-type']).toEqual('application/json')
  30 |         const jsonData = await response.json()
  31 |         console.log('Json data list...', jsonData)
  32 |         expect(jsonData.category.name).toBe('kangs name')
  33 |         expect(jsonData.tags[0].name).toBe('kangs tag 548661')
  34 |         
  35 |         //  expect(jsonData.firstname).toBe('Jane')
  36 |         //  expect(jsonData.bookingdates.checkin).toBe('2018-01-01')
  37 |     })
  38 |     test('Create new pet details', async({request}) =>{
  39 |         const response = await request.post('https://petstore.swagger.io/v2/pet',
  40 |             {
  41 |                  headers:{
  42 |                     'accept': 'application/json',
  43 |                     'Content-Type': 'application/json'
  44 |                  },
  45 |                  data: pet
  46 |             }
  47 |         )
  48 |         console.log(response.status())
  49 |         const jsonData = await response.json()
  50 |         console.log(await response.json())
  51 |         expect(response.status()).toBe(200)
  52 |         expect(jsonData.name).toBe('Puppy')
  53 |         expect(jsonData.tags[1].name).toBe('mini')
  54 |          expect(jsonData).toHaveProperty('name','Puppy')
  55 |          expect(jsonData.status).toContain('available')
  56 |          
  57 | 
  58 |     })
  59 | 
  60 |     test('Update pet details', async({request}) =>{
  61 |         const response = await request.put('https://petstore.swagger.io/v2/pet',
  62 |             {
  63 |                  headers:{
  64 |                     'accept': 'application/json',
  65 |                     'Content-Type': 'application/json'
  66 |                  },
  67 |                  data: updatePet
  68 |             }
  69 |         )
  70 |         console.log(response.status())
  71 |         const jsonData = await response.json()
  72 |         console.log(await response.json())
  73 |         expect(response.status()).toBe(200)
> 74 |         expect(jsonData.name).toBe('chocky')
     |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  75 |         //expect(jsonData.tags[1].name).toBe('mini')
  76 |         // expect(jsonData).toHaveProperty('name','Puppy')
  77 |          expect(jsonData.status).toContain('available')
  78 |          
  79 | 
  80 |     })
  81 |     
  82 | })
  83 | 
```
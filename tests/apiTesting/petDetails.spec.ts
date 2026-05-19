import { test, expect } from '@playwright/test'
import  pet  from '../../testData/pet.json'
import updatePet from '../../testData/updatePet.json'

test.describe('API Testing-CRUD Methods', () => {

    test('fetch pet details', async({request}) =>{
        const response = await request.get('/booking')
        const resStatus = response.status()
        console.log(resStatus)
        expect(response.status()).toBe(200)
        expect(response.ok()).toBeTruthy()
        const headers = response.headers()
        console.log('Headers.....', headers['content-type'])
        expect(headers['content-type']).toEqual('application/json; charset=utf-8')
        const jsonData = await response.json()
        console.log('Json data list...', jsonData)
    })

    test('Fetch pet details', async({request}) =>{
        const response = await request.get('https://petstore.swagger.io/v2/pet/548661')
        const resStatus = response.status()
        console.log(resStatus)
        expect(response.status()).toBe(200)
       // expect(response.ok()).toBeTruthy()
        const headers = response.headers()
        console.log('Headers.....', headers['content-type'])
        //expect(headers['content-type']).toEqual('application/json; charset=utf-8')
        expect(headers['content-type']).toEqual('application/json')
        const jsonData = await response.json()
        console.log('Json data list...', jsonData)
        expect(jsonData.category.name).toBe('kangs name')
        expect(jsonData.tags[0].name).toBe('kangs tag 548661')
        
        //  expect(jsonData.firstname).toBe('Jane')
        //  expect(jsonData.bookingdates.checkin).toBe('2018-01-01')
    })
    test('Create new pet details', async({request}) =>{
        const response = await request.post('https://petstore.swagger.io/v2/pet',
            {
                 headers:{
                    'accept': 'application/json',
                    'Content-Type': 'application/json'
                 },
                 data: pet
            }
        )
        console.log(response.status())
        const jsonData = await response.json()
        console.log(await response.json())
        expect(response.status()).toBe(200)
        expect(jsonData.name).toBe('Puppy')
        expect(jsonData.tags[1].name).toBe('mini')
         expect(jsonData).toHaveProperty('name','Puppy')
         expect(jsonData.status).toContain('available')
         

    })

    test('Update pet details', async({request}) =>{
        const response = await request.put('https://petstore.swagger.io/v2/pet',
            {
                 headers:{
                    'accept': 'application/json',
                    'Content-Type': 'application/json'
                 },
                 data: updatePet
            }
        )
        console.log(response.status())
        const jsonData = await response.json()
        console.log(await response.json())
        expect(response.status()).toBe(200)
        expect(response).toBeOK()
        expect(jsonData.name).toBe('choky')
        //expect(jsonData.tags[1].name).toBe('mini')
        // expect(jsonData).toHaveProperty('name','Puppy')
         expect(jsonData.status).toContain('available')
         

    })
    
})

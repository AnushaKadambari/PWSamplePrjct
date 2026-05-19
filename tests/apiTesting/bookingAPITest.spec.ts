import { test, expect, request } from '@playwright/test'

test.describe('API Testing-CRUD Methods', () => {

    test('fetch all bookings', async({request}) =>{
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

    test('Fetch booking details', async({request}) =>{
        const response = await request.get('/booking/81')
        const resStatus = response.status()
        console.log(resStatus)
        expect(response.status()).toBe(200)
        expect(response.ok()).toBeTruthy()
        const headers = response.headers()
        console.log('Headers.....', headers['content-type'])
        expect(headers['content-type']).toEqual('application/json; charset=utf-8')
        const jsonData = await response.json()
        console.log('Json data list...', jsonData)
         expect(jsonData.firstname).toBe('Jane')
         expect(jsonData.bookingdates.checkin).toBe('2018-01-01')
    })
    
    test('Generate a token', async({request}) =>{
        let strToken: string
        const response = await request.post('/auth',{
            headers:{
                'Content-Type': 'application/json'
            },
            data:{
                "username": "admin",
                "password" : "password123"
            }
        })
        const resStatus = response.status()
        const jsonData = await response.json()
        console.log('Token generated....', jsonData.token)
        strToken=jsonData.token
        const delResponse = await request.delete('/booking/81',{
            headers:{
                'Content-Type': 'application/json',
                'Cookie': 'token=' + strToken
            }
        })
        console.log(delResponse.status())
    })
    test('Fetch all Users', async({ request}) => {
        const response = await request.get('https://reqres.in/api/users/4',
            {
                 headers:{
                'x-api-key': 'reqres_e935237c065d40f384fcc759eb86b888'
                }
            }
           
        )
        const resStatus = response.status()
        console.log(resStatus)
        console.log(await response.json())
    })
})
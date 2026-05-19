const {test,expect, request } = require("@playwright/test");
test('@api Apitest-post request-create user',async({request})=>{
const response=await request.post("https://jsonplaceholder.typicode.com/users",{
   data:{
    name:'John Do',
    email:'john@gmail.com',
   } 
})
 expect(response.status()).toBe(201)//assertion
const responsebody=await response.json()
expect(responsebody.name).toBe('John Do')//assertion
console.log(responsebody.name)
console.log(responsebody.email)

}
)
test('@api apitest-get request-retrieve user details',async({request})=>{
    const response=await request.get("https://jsonplaceholder.typicode.com/users")
    expect(response.ok()).toBeTruthy()
    const body=await response.json()
    expect(body.length).toBeGreaterThan(0)
    console.log(body)
    console.log(body[0].address.geo)
   
})
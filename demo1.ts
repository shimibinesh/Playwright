let message:string="hello" //need to specify datatype in typescript
console.log(message)
//message=2 //this will throw error.bcoz we r trying to assign a number to a variable defined as string.
let studage:number=20
console.log(studage)
let numberarray:number[]=[1,2,3]
console.log(numberarray)
let isinactive:boolean=false
console.log(isinactive)
let data:any="hello"//'any' type tells the typescript to skip type checking for this variable.
console.log(data)
data=2 //we can ssign number 2 to data variable without complaining(because data was typed as 'any')
console.log(data)
//function
function add(a:number,b:number):number{
  return a+b;  
}
console.log(add(3,4))
//objects
let user:{name:string,age:number}={name:"Bob",age:34};
//user.location:string="USA"  //external assignation of properties is not possible in typescript.
console.log(user)



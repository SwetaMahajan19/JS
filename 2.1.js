
//String Template Literals(Natural way of writing a strin which is easier to read)

const firstName = 'Piyush'
const job = 'Trainer'
const birthYear = 1991
const year = 2030

const str1 = "I'm " + firstName + ', a ' + (year - birthYear) + ' years old ' + job + '!'
console.log(str1)

const str2 = `I'm ${firstName}, a ${year - birthYear} years old ${job}!`
console.log(str2)

//My name is Piyush Gupta
//My + name + is + Piyush + Gupta

console.log(`I counted ${3 + 4} sheep`)
console.log("I counted ${3 + 4} sheep")

let username = 'Ziggy31'
console.log(`Welcome back, ${username}`)

//null -> Intentional absence of a value 
//null is explicit; it must be assigned. 

let loggedInUser = null

//undefined - Variables that don't have any value are automatically undefined. 
//It is implicit/automatic

let color
console.log(color)

//Math utility object

console.log(Math.PI)

const PI = 3.14

console.log(Math.round(4.9))    //5
console.log(Math.abs(-500))
console.log(Math.pow(4, 2))         //4 raise to the power 2
console.log(4 ** 2)     //4 raise to the power 2

console.log(Math.floor(4.9))    //4

const number = 4 ** 2
console.log(number)

//JS + TS + Playwright

//Function Scope

function helpMe(){
    let msg = 'Hello World'     //Local variable
    console.log(msg)
}

helpMe()
console.log(msg)        //ReferenceError: msg is not defined


function lol(){
    let person = 'Tom'
    const age = 45
    var color = 'Teal'
}

lol()

//Hard Stop
console.log(person)
console.log(age)
console.log(color)

//Re-declaration is not allowed using the let and const keywords. 
//1. It is possible to re-declare the variable using the var keyword. 
var hi = 'hi'
var hi = 3

console.log(hi)

let bird = 'mandarin duck'

function birdWatch(){
    var bird = 'golden pheasant'    //Local variable gets the first priority. 
    console.log(bird)               //Local variable
}

birdWatch()
console.log(bird)               //Global variable

//Block Scope {}

let radius = 10

//if condition is a block
if(radius > 0){
   const PI = 3.14          //PI is local to this block
   let circ = 2 * PI * radius   //circ is lcoal to this block
}

console.log(radius)
console.log(PI)
console.log(circ)

//Let & `const` have different scoping rules than `var`. 

//This condition is always satisified
if(true){
    var animal = 'eel'
}

console.log(animal)

//1. It is possible to re-declare the variable using the var keyword. 
//2. There is no block scope for var variable.


//for, while, for..of, for..in

//2. Function Expression
//Function expression is another way of defining a function.
// Here the function itself doesn’t have a name. We are storing the
// function inside a variable. In JS, functions are objects. 

function sum(x, y){
    return x + y
}

// const sum = function (x, y){
//     return x + y
// }

console.log(sum(4, 5))

//Callback function

function callTwice(func){
    func()
    func()
}

function laugh(){
    console.log('HAHAHAHAHAHAHAHAHAHAH')
}

//I am not running the `laugh` function in line number 99. I am simply passing it.
callTwice(laugh)

//setTimeout() function - Built-in function. It will run a certain block of
// code after a certain number of milliseconds. 5000 milliseconds is 5 seconds. 

//setTimeout(callback, delay)

function grumpus(){
    console.log("Hey There")
}

setTimeout(grumpus, 2500)

//A function without a name is called an anonymous function. 

//Function -> Reusability
//Callback
setTimeout(function (){
    console.log("Hey There")
}, 2500)
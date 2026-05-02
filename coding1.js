
let a = 10
let b = 20

//Real goal 

//First solution - Use a temporary variable
// let temp = a        //RHS -> LHS
// a = b       //Take the current value of b and store it into a

// b = temp

// console.log(a, b)
// console.log(b)

//Second solution - Destructuring

//Third solution - Without using temp memory location

a = a + b
b = a - b
a = a - b

console.log(a, b)

//Bold
//Loud
//Confident
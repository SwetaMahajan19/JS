
//Comparison operators

/*
>
<
>=
<=
==      Loose equality(Dont use it)
!=      Loose not equality(Dont use it)
===     Strict equality
!==     Strict not equality
*/

10 > 1

//All the comparison operators return a Boolean value(true/false)

console.log("hello".length >= "hello!".length)

//There are two versions of equality: == and ===
//== It simply checks the value. It simply ignores the data type. 
//== Automatically converts(coercion) one value into another type. 

console.log(7 == '7')       //true
console.log(7 === '7')      //false

//Truthy & Falsy values
//All values in JavaScript are truthy except for these six false values.
/*
false
0
""      Empty string/nothing
null
undefined
NaN
*/

//variable declaration + assignment
let mystery = 5

//Decision making block
// console.log(Boolean(""))

if(5){      //Automatic type conversion(coercion). Boolean(5)
    console.log('TRUTHY')
} else {
    console.log('FALSY')
}

//Logical operators
//AND   - &&
//OR    - ||
//NOT   - !

//AND - &&
//Both sides need to be true in order for the final/whole thing to be true. 
//If the left side is true, then only I'll execute the right side. 
console.log(1 <= 4 && 'a' === 'a')
console.log(1 <= 4 && 'a' === 'b')      //true && false is false


'abc'.length === 3 && 1 + 1 === 4

//OR - ||
//Either of the sides need to be true in order for the final/whole thing to be true. 
//We are looking for at least one true.
//If the left side is false, then only I'll execute the right side. 

console.log(1 <= 4 || 'a' === 'b')      //true || false is true

console.log(0 || undefined)

//true || true
//true || false
//false || true
//false || false

console.log(undefined || 2)

//Logical NOT operator
//! operator returns true if the expression is false. 
//! operator returns false if the expression is true. 

!true
console.log(!false)

console.log(!null)

console.log(!(0 === 0))
console.log(!(3 <= 4))

//Figure this out
console.log(!!5)

//Operator precedence
//Not operator has the highest priority and AND has a higher priority than OR.
//!
//AND
//OR 

//You can alter this using brackets/parentheses
//BODMAS
//PEMDAS

let x = 8
// console.log((x == 7 || x === 3) && x > 10)

//Short circuiting
//OR - If the left side is true, JavaScript will not execute the right-hand side. 
//AND - If the left side is false, JavaScript will not execute the right-hand side. 

console.log(x == 7 || x === 3 )      //We are looking for at least one true. 

console.log(x == 7 && x === 3)       //We are looking for both the true. 

// && stops early if the left side is falsy.
// || stops early if the left side is truthy.

//ternary operator(3)
//Unary - 1
//Binary - 2

//condition ? expIfTrue : expIfFalse

let num = 2
if(num === 7){
    console.log("hello")
    console.log('Lucky')        //Single expression
} else {
    console.log('BAD')          //Single expression
}

num === 7 ? console.log('Lucky') : console.log('BAD')

//It's like a nice shortcut. It can shorten your code.

// On MAC, press Command + Control + Space.
// On Windows, press Windows key + dot(.).
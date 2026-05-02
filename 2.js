
//Clean coding practices


//1. boolean
//Booleans are simply true or false values. 
//true
//false

let isLoggedIn = true
let isWaterWet = true

//Is something done?    True/False

//Variables can change their types, and this is called dynamic typing.
//int data = 10

//DONT DO THIS
let numOfDonuts = 12
numOfDonuts = 100
numOfDonuts = true      //Now it's a Boolean. 
numOfDonuts = "Hi There"    //Now it's the string. 

//Strings
//Strings are pieces of text or groups of characters.

//We wrap them in quotes(either single or double quotes or Backticks)
//  `   Backtick

// let firstName = 'Zig"gy'
let msg = "Hi There"
let animal = `Tig'"er`

console.log(animal)

//typeof operator
console.log(typeof "Piyush")

//'Piy'ush'

//"Play"wright"

"Playwr'ight"

//String concatenation
let firstName = "Piyush"
let lastName = "Gupta"
let finalString = firstName + lastName

console.log(finalString)

/*
+ Addition/concatenation
1 + 2
1 + "2"

*/

//String indexing
console.log("CHI CKEN".length)
console.log("CHICKEN"[0])
console.log("CHICKEN"[6])

//0
//Every string has a property called length. Even spaces do matter.

let str1 = "My song"
str1[0]
console.log(str1[6])            //Never use the hard-coded number. 
console.log(str1[str1.length - 1]) 
console.log(str1[-2]) 
//String methods
console.log(str1.at(0))

//String methods
//string.someMethodName()

//Strings are immutable
//Garbage collection
let msg1 = "You are grounded"

msg1 = msg1.toUpperCase()

// console.log(msg1.toUpperCase())     //We are creating a new string in the memory

console.log(msg1)

console.log('    leave me alone      '.trim())

//Method chaining

let color = '           purple               '
color = color.trim().toUpperCase()


console.log(color.trim().toUpperCase())

"purple"

//1. Do we have "l" character in this string?  includes()
//2. What is the index of "l" character        indexOf() 

console.log("purple".includes("l"))     //true
console.log("purple".indexOf("l"))      //4


//slice()

let str2 = "This is a super long string"
// str2 = str2.slice(5)

console.log(str2)

console.log(str2.slice(5, 10))   //5 - 8

//replace(replaceWhat, replaceWith)
console.log("baseball is entertaining".replace("entertaining", "ok"))

console.log('ha ha ha'.replace('ha', 'hee'))
console.log('ha ha ha'.replaceAll('ha', 'hee'))

//JavaScript is case sensitive. 
let text = 'JavaScript is fun'
console.log(text.includes("script"))
console.log(text.includes("Script"))

//split()
// The split() method is used to break a string into smaller parts
// and put those parts into an array.
// You give it a separator (like a space, a comma, or any character),
// and it will split the string wherever it finds that separator.

let text1 = "Hello World"
console.log(text1.split(" "))

let fruits = "apple,banana,grapes"
console.log(fruits.split(","))

let name = "Javascript"
console.log(name.split(""))         //"" is called as empty string(nothing)
console.log(name.split('')) 

const age = "5" + "4"       //"54"

console.log(age)

console.log("pecan pie"[7])
console.log("PUP"[3])       //undefined 

let song = "london calling"
song = song.toUpperCase()

console.log(song)

let park = 'Yellowstone'
const index = park.indexOf('stone')     //-1

console.log(index)

let yell = 'GO AWAY!!'
console.log(yell.indexOf('!'))

//'GARBAGE'     -> RBAGE        -> RAGE
console.log('GARBAGE'.slice(2).replace("B", ""))

let counter = 10

//Math utility object
//PI = 3.14

console.log(Math.PI)

console.log(Math.round(4.1))

console.log(Math.abs(-567))

console.log(Math.pow(4, 2))     //4 raise to the power of 2
console.log(Math.pow(5, 3))     

console.log(Math.floor(4.9999))     //4

//Random numbers
//piyush125

//Math.random() generates a fractional value between 0 and 1.
//0.9999999999 

//1 - 10
Math.floor(Math.random() * 10) + 1
console.log(Math.floor(Math.random() * 10) + 1)
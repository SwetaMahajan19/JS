
//Arrays

//Do we have a relationship in this data?       Yes
//Do we need ordering/indexing?         Yes

//This is quite hard to manage. 
//It is very hard to manage 50 variables. 
const student1 = "Ravi"
const student2 = "Neha"
const student3 = "Praveen"
const student4 = "Laxmi"
const student5 = "Shriya"

"Piyush"

//shoppingList is just a pointer
let shoppingList = ['ketchup', 'milk', 'eggs']

console.log(shoppingList[0])
console.log(shoppingList[1])
console.log(shoppingList[2])        //Hard-coded index. Never do this

console.log(shoppingList[shoppingList.length - 1]) 


//Both strings & arrays are indexed.
//If you try to access an index that is not present, it gives undefined. 
console.log(shoppingList[3])            //undefined

//Modifying arrays

shoppingList[0] = 'Curd'
shoppingList[3] = 'Water'

console.log(shoppingList)

//push(), pop(), unshift(), shift()

//Push is used to add one or more elements, at the end/RHS of the array.
//Pop is used to remove exactly one element from the right hand side or end of the array 

//Push and unshift are for adding. Pop and shift are for removing. 

let colors = ['blue', 'red', 'green']

colors.push('black')
colors.push('magenta', 'white')
console.log(colors)

colors.pop()
colors.pop()
colors.shift()
colors.unshift('cyan')
console.log(colors)

//includes() and indexOf()
//includes - If an element is present in the array or not. Boolean(true/false)

//indexOf() - Tell me where the element is present? If not present, Javascript will give you -1

let array1 = [1, 2, 3]

console.log(array1.includes(2))     //true
console.log(array1.indexOf(2))      //1  
console.log(array1.indexOf(20))     //-1

console.log(array1.reverse())

//join() - It joins all the array elements together and make one string. 
//The default separator is a comma. 

let elements = ['Fire', 'Air', 'Water']

console.log(elements.join())        //,
console.log(elements.join(""))
console.log(elements.join("-"))

//slice() - It simply creates a copy of an array. 

let elements1 = elements.slice(1)
console.log(elements.slice(1))
console.log(elements.slice())       //Give me the exact copy 

//sort() - Sorts an array. We are modifying the same array in place.
// We are not creating a new copy. 
let months = ['March', 'Jan', 'Feb', 'Dec']
let months1 = months.slice().sort()
console.log(months)

//Introduction to reference types

//Declaration + assignment. 
let fruit = "orange"        //fruit
let color = fruit          //color. Copy the value of fruit memory location and store it into colour. 

//Is the value of fruit strictly equal to colour or not? 
console.log(fruit === color)

//In the case of primitives, we are comparing the values, not the memory addresses. 
//In the case of arrays, we are comparing the memory addresses, not the value. 

//ARR1 and ARR2 are reference variables, and they are stored in the stack memory. 
let arr1 = [1, 2, 3]        //This is a completely new array
let arr2 = [1, 2, 3]        //This is a completely new array because I am using [] means a brand new array
// let arr2 = arr1             //Create a new/second pointer ARR2 which is pointing to the same array ARR1. 

console.log(arr1 === arr2)      //Is 777 same as 888. false

//Arrays are always stored in the heap memory location. 
//Arrays are not primitives. Arrays are reference types. 


//Always use const with arrays. Never ever use let with arrays

const number = 10
number = 12         //TypeError: Assignment to constant variable.

const myEggs = ['egg1', 'egg2']

myEggs.push('egg3')
myEggs.pop()
myEggs.pop()

console.log(myEggs)

//Changing pointer is not allowed for a const array, but for a let array it is allowed. 

myEggs = [1, 2, 3]      //TypeError: Assignment to constant variable.

const newArr = []
console.log(newArr.pop())
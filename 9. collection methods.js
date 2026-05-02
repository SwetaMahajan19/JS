
//Array methods - forEach, map, filter, arrow functions and implicit return.

//1. forEach()
//forEach is a method in JavaScript that internally uses a loop to iterate over elements.
//Accepts a callback function. Calls the callback once per element in the array
//We dont need return keyword
//n refers to each element of the array

const nums = [9,8,7,6,5,4,3,2,1];

//On the nums array, run this callback on every element

//function means reusability
nums.forEach(function (num){
    console.log(num)
})

//forEach is a method that behaves like a loop, but it is not a loop.

//Arrow functions   =>          ->

//If the array has nine elements, this callback or the instruction would be executed nine times. 
nums.forEach((num) => {
    console.log(num)
})

//Array of objects
const books = [
   {
       title: 'Five Point Someone',
       author: 'Chetan Bhagat',
       rating: 4.2
   },
   {
       title: 'Time Money Freedom',
       author: 'Ray Milton',
       rating: 4.5
   },
   {
       title: 'You Are SuperNatural',
       author: 'Joe Dispenza',
       rating: 4.6
   },
]

// for(let i = 0; i < books.length; i++){
//     console.log(books[i].title)
// }

books.forEach((book, index) => {
    console.log(book.title, index)
})

//Inside the Above function, we have exactly one line of code. 

//2. map()
//It is used to create a new array from an existing array by applying some logic
//on each element of the array. It does not alter/update the original array. Use
//the return keyword inside the callback.

//The map function always gives you the same length array as the original array. 

const texts = ["rofl", "lol", "omg", "ttyl"]

const caps = texts.map(str => {
    return str.toUpperCase()
})

console.log(texts)
// console.log(caps)

//Implicit Return(Automatic return)
//Even without the return statement, you will still return. 

const caps1 = texts.map(str => str.toUpperCase().split("").join("."))
console.log(caps1)      //[ 'ROFL', 'LOL', 'OMG', 'TTYL' ]

//Implicit return - In scenarios where we want to return just one expression as
//shown above, we can rewrite this arrow function using parentheses instead of
//curly braces. We also need to omit the return keyword. We can't use a return
//statement or we will get an error. We cant use semicolon also after x*x

//3. filter()
//Accepts a callback function. Creates a new array with all elements that pass
//the test provided by the implementation function/condition. Use the return
//keyword inside the callback.

const nums1 = [9,8,7,6,5,4,3,2,1]

//Fetch all the even numbers from array

const evens = nums1.filter(num => {
    return num % 2 === 0
})

//Only Return num if the condition is true
const evens1 = nums1.filter(num => num % 2 === 0)

console.log(evens)

console.log(nums1.filter(num => num <= 5))

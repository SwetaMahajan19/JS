
//The world of loops

console.log("Hello World")
console.log("Hello World")
console.log("Hello World")
console.log("Hello World")

//Loops allow us to repeat code. 
//for, while, for..of, for..in
//forEach()

//1 for loop
//Use the for loop when you know in advance how many times you want to run the loop. 

//for(initialization; condition; increment/decrement){ Loop body}

//i = 11
//true

//i -> Loop counter variable
//Iteration - Each loop execution is one iteration. 
for(let i = 1; i < 10; i = i + 1){       //10 <= 10 true, 10 < 10 is false
    console.log("Hello", i)
}

console.log(i)

for(let i = 1; i < 10; i += 2){       //10 <= 10 true, 10 < 10 is false
    console.log("Hello", i)
}

//Infinite loop
//In the case of infinite loops, the condition always remains true
//and that's why the loop keeps running. 
for(let i = 20; i >= 0; i++){       
    console.log(i)
}

for(let i = 20; i <= 100; i++){       
    console.log(i)
}

//For loops & arrays

//------------------->
//i = 0
//We go all the way till length
//i++
const animals = ['lion', 'tiger', 'bear']

//Not recommended. 
// console.log(animals[0])
// console.log(animals[1])
// console.log(animals[2])

for(let i = 0; i < animals.length; i++){
    console.log(animals[i])
}

//Array of objects
const students = [
    {
        firstName: 'Artemis',
        grade: 97
    },
    {
        firstName: 'hera',
        grade: 72
    },
    {
        firstName: 'Apollo',
        grade: 84
    },
]

// for(let i = 0; i < students.length; i++){
//     console.log(students[i].firstName)
// }

for(let i = 0; i < students.length; i++){
    const student = students[i]
    console.log(`${student.firstName} scored ${student.grade}`)
}

//------------------->
//i = 0
//We go all the way till length
//i++

//<----------------------
//i = length - 1
//We are moving from right side all the way till 0th index
//i--

const word = 'stressed'
//<----------------------
//Step 1
//d
//e
//s
//......s

//Step 2
//d
//de
//des
//dess
//.....
//....
//desserts

let reverse = " "

//"" + d    -> "d"
//"d" + "e" -> "de"

for(let i = word.length - 1; i >= 0; i--){
    // console.log(word[i])
    reverse = reverse + word[i]
}

console.log(reverse)

//reverse() Only works for arrays. 

console.log("stressed".split("").reverse().join(""))

//while loop
//Use the while loop when you don't know how many times you want to solve a particular problem.

//while(condition){}


//0 - 9
//Target 5
//Guess 3   4   2    1  3   5

//Generate a random number between 0 and 9. 
const target = Math.floor(Math.random() * 10)
let guess = Math.floor(Math.random() * 10)

//5 !== 5
// while(guess !== target){
//     console.log(`Target: ${target}, Guess: ${guess}`)
//     guess = Math.floor(Math.random() * 10)
// }

while(true){            //Infinite loop
    if(target === guess )   break
    console.log(`Target: ${target}, Guess: ${guess}`)
    guess = Math.floor(Math.random() * 10)
}

console.log(`Target: ${target}, Guess: ${guess}`)
console.log('YOU WON!!!')

//for..of loop
//Enhanced for loop(for each loop)
//It is a nice way to iterate over arrays and strings, basically any iterable. 

const animals1 = ['lion', 'tiger', 'bear']

// for(let i = 0; i < animals.length; i++){
//     console.log(animals[i])
// }

for(const animal of animals1){
    console.log(animal)
}

for(const str of "piyush"){
    console.log(str)
}

//for..in loop is exclusively for objects 

const palette = {
    red: '#red',
    yellow: '#yellow',
    blue: '#blue'
}

//I cannot use a for-of loop with an object. 
//TypeError: palette is not iterable
// for(const key of palette){
//     console.log(key)
// }

for(const key in palette){
    console.log(key, palette[key])
}

const clothes = ['jacket', 't-shirt'];
clothes.length = 0;
console.log(clothes[0])
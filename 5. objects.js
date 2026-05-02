
//context is missing.
//What is what?
// const fitbitData = [
//     308727,
//     1826,
//     211.70
// ]

//The purpose of a key is to give meaning to the value.
//There is no indexing in objects.  
// const fitbitData = {
//     totalSteps: 308727,
//     totalFloors: 1826,
//     totalMiles: 211.70,
//     workoutsThisWeek: '5 of 7'
// }

const fitbitData = {
    'totalSteps'      : 308727,
    totalFloors     : 1826,
    totalMiles      : 211.70,
    workoutsThisWeek: '5 of 7'
}

console.log(fitbitData)
console.log(fitbitData.totalFloors)         //Preferred choice
console.log(fitbitData['totalFloors'])      //Dont use it.


//Object is just a container that contains information in the form of key-value pairs.

//In JavaScript, keys are automatically converted to strings/stringified
//In objects, keys are unique. 

let data = {a: 1}

const palette = {
    red: '#red',
    yellow: '#yellow',
    blue: '#blue'
}

palette.red
palette['red']      //Don't use this syntax if the key is not dynamic. 

//We use the square brackets for a dynamic expression/keys

let color = 'yellow'

//If you try to access a key which is not present in object, JavaScript will simply return undefined
console.log(palette.color)  //Do we have a key called "colour"? So it simply returns undefined. 
console.log(palette['color'])   //Do we have a key called "colour"? So it simply returns undefined. 
console.log(palette[color])         //Dynamic key

'piyush'

//Adding and updating properties
const userReviews = {}          //Empty object initially

userReviews['queenBee'] = 4.0       //DONT USE THIS SYNTAX
// userReviews.queenBee = 4.0
userReviews.mrSmith = 3.5

console.log(userReviews)

//Nested array and object
const student = {
    firstName: 'David',
    lastName: 'Jones',
    strengths: ['Music', 'Arts'],
    exams: {
        midTerm: 90,
        final: 85
    }
}

// const student1 = {}     //A brand new object with brand new memory location
const student1 = student   //Create a second pointer called student1 which is pointing to the same object student. 
console.log(student === student1)

console.log(student.strengths[1])
console.log(student.exams.midTerm)
console.log(student['exams']['midTerm'])        //Never use it.


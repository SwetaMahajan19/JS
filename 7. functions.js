
//Functions

//Function Definition

//1. Syntax - Function Declaration
function grumpus(){
    console.log("Line 1")
    console.log("Line 2")
    console.log("Line 3")
}

grumpus()

//Arguments vs Parameters

function greet(nickName){
    console.log(nickName)
    console.log('HI')
}

// greet('Piyush')
greet()     //nickName is undefiend

//Function with multiple arguments

function add(a, b){
    console.log(a + b)
}

add(3, 4)

//Return statment

function add(a, b){
    return a + b        //Immediately the function will end.
}

const result = add(4, 5)
console.log(result)
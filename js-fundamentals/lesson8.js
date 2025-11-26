// declerative funbctions
function helloOne() {
  console.log("Hello One")
}

helloOne()

// anonymous function
var helloTwo = function() {
    console.log("Hello Two")
}

helloTwo()

// ES6 Arrow function
var helloThree = () => {
    console.log("Hello Three")
}

helloThree()

// function with arguments
function printName(name, lastName) {
    console.log("Hello " + name + " " + lastName)
}

printName("Alice", "Johnson")

// function with return value
function addNumbers(number) {
    var result = number * 10
    return result
}
var myResult = addNumbers(5)
console.log("Result: " + myResult)

// import function from another file
import { printAge } from '../helpers/printHelper.js'
printAge(30)

// import everything from another file
import * as printHelper from '../helpers/printHelper.js'
printHelper.printAge(25)
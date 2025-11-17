// Objects

var person = {
    firstName: "John",
    lastName: "Doe"
};

person.age = 30; // Adding a new property
console.log(person.age); // Output: 30

console.log(person.firstName); // Output: John
console.log(person["lastName"]); // Output: Doe

console.log(`${person.firstName} ${person.lastName}`); // Output: John Doe

// Arrays

let fruits = ["Apple", "Banana", "Cherry"];
console.log(fruits[0]); // Output: Apple

fruits[1] = "Blueberry"; // Updating an element
console.log(fruits); // Output: ["Apple", "Blueberry", "Cherry"]
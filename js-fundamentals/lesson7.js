// Loops

for (let i = 1; i <= 5; i++) { // start state; condition; increment
  console.log("Iteration number: " + i);
}

// for of loop
let colors = ["red", "green", "blue"];
for (let color of colors) {
  console.log(color);
}

// while loop
let count = 1;
while (count <= 5) {
  console.log("Count is: " + count);
  count++;
}

// do while loop
let num = 1;
do {
  console.log("Number is: " + num);
  num++;
} while (num <= 5);

// Break and Continue
for (let i = 1; i <= 10; i++) {
  if (i === 6) {
    break; // exits the loop when i is 6
  }
  console.log(i);
}

// ForEach method
let fruits = ["apple", "banana", "cherry"];
fruits.forEach(function(fruit) {
  console.log(fruit); // outputs each fruit
});
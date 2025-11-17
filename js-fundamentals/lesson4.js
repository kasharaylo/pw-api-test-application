// Relational and comparison operators
console.log(5 > 3);    // true
console.log(2 < 4);    // true
console.log(7 >= 7);   // true
console.log(6 <= 5);   // false

// Equality operators
console.log(10 == '10');   // true (loose equality)
console.log(10 === '10');  // false (strict equality)
console.log(5 != '5');     // false (loose inequality)
console.log(5 !== '5');    // true (strict inequality)

// Comparing different types
console.log('5' > 3);      // true (string is converted to number)
console.log('abc' < 'def'); // true (lexicographical comparison)
console.log(null == undefined); // true
console.log(null === undefined); // false

// Special cases
console.log(NaN == NaN);   // false
console.log(NaN === NaN);  // false
console.log(Infinity > 1000); // true
console.log(-Infinity < -1000); // true
// //  1. Function Definitions (10 Questions)

// // // Q1: Write a function "greet" that prints "Hello World".

// // function greet() {
// //   //   return "Hello Word";
// //   console.log("Hello Word");
// // }
// // // console.log(greet());
// // greet();

// // Q2: Write a function "add" that takes two numbers and returns their sum.

// // function add(num1, num2) {
// //   return num1 + num2;
// // }
// // console.log(add(5, 8));

// // // Q3: Write a function "multiply" that returns the product of 3 and 4.
// // function multiply() {
// //   return 3 * 4;
// // }
// // console.log(multiply());

// // // Q4: Write a function "square" that returns the square of a number.

// // function square(num) {
// //   return num * num;
// // }
// // console.log(square(2));

// // // Q5: Write a function "sayMyName" that prints your name.

// // function sayMyName(name) {
// //   return name;
// // }
// // console.log(sayMyName("Agam"));

// // // Q6: Write a function "isEven" that checks if a number is even.

// // function isEven(num) {
// //   if (num % 2 == 0) {
// //     console.log(`${num} is even`);
// //   } else {
// //     console.log(`${num} is odd`);
// //   }
// // }
// // isEven(8);
// // isEven(7);
// // isEven(87);

// // // Q7: Write a function "getFullName" that joins firstName and lastName.

// // function getFullName(firstName, lastName) {
// //   console.log(`${firstName} ${lastName}`);
// // }
// // getFullName("Saurabh", "Srivastav");

// // // Q8: Write a function "findMax" that returns the larger of two numbers.

// // function findMax(num1, num2) {
// //   if (num1 > num2) {
// //     return num1;
// //   } else {
// //     return num2;
// //   }
// // }
// // console.log(findMax(4, 6));

// // // Q9: Write a function "toUpper" that converts a string to uppercase.

// // function toUpper(str) {
// //   return str.toUpperCase();
// // }
// // console.log(toUpper("agam"));

// // // Q10: Write a function "calculateArea" that returns area of a rectangle.

// // function calculateArea(l, w) {
// //   return l * w;
// // }
// // console.log(calculateArea(4, 8));

// // 🔹 2. Arrow Functions (10 Questions)

// // // Q11: Convert this function into an arrow function:

// // function hello() { return "Hello"; }

// // let arroFun = () => {
// //   return "hello";
// // };
// // console.log(arroFun());

// // // Q12: Write an arrow function "double" that doubles a number.

// // let double = (num) => {
// //   return 2 * num;
// // };
// // console.log(double(9));
// // console.log(double(21));
// // console.log(double(7));
// // console.log(double(97));

// // // Q13: Write an arrow function "triple" that triples a number.

// // let triple = (num) => {
// //   return 3 * num;
// // };
// // console.log(triple(9));
// // console.log(triple(21));
// // console.log(triple(7));
// // console.log(triple(97));

// // // Q14: Write an arrow function "isPositive" that checks if a number > 0.

// // let isPositive = (num) => {
// //   if (num > 0) {
// //     return "positive";
// //   } else {
// //     return "not positive";
// //   }
// // };
// // console.log(isPositive(8));
// // console.log(isPositive(-8));

// // // Q15: Write an arrow function "greetUser" that takes name → returns "Hello <name>".

// // let greetUser = (name) => {
// //   return `" ${name} Jai mata di`;
// // };
// // console.log(greetUser("Prem se bolo"));

// // // Q16: Write an arrow function that returns sum of 3 numbers.

// // let sum = (a, b, c) => {
// //   return a + b + c;
// // };
// // console.log(sum(8, 7, 9));

// // // Q17: Write an arrow function to return square root of a number.

// // let squareRoot = (num) => {
// //   return Math.sqrt(num);
// // };
// // console.log(squareRoot(49));

// // // Q18: Use arrow function with map() to double each element in [1,2,3].

// // let numbers = [1, 2, 3];
// // console.log(
// //   numbers.map((num) => {
// //     return num * 2;
// //   })
// // );

// // // Q19: Write an arrow function "lastChar" that returns last char of a string.

// // let lastChar = (str) => (str.length > 0 ? str[str.length - 1] : "Empty string");
// // console.log(lastChar("jai"));

// // // Q20: Write an arrow function "isAdult" that returns true if age ≥ 18.

// // const isAdult = (age) => {
// //   if (age >= 18) {
// //     return "hua chokra jawa re ";
// //   } else {
// //     return "nan naha munna rahi hu ";
// //   }
// // };

// // console.log(isAdult(25));
// // console.log(isAdult(5));

// // 🔹 3. Function Parameters (10 Questions)

// // // Q21: Write a function "printNumber" that takes one parameter and prints it.

// // let printNumber = (num) => {
// //   return num;
// // };
// // console.log(printNumber(8));

// // // Q22: Write a function "sum" that takes two parameters and returns sum.

// // const sum = (a, b) => {
// //   return a + b;
// // };
// // console.log(sum(8, 78));

// // // Q23: Write a function "greet" that takes a name and prints "Hi <name>".

// // function greet(name) {
// //   return `h
// //   Hi ${name}`;
// // }
// // console.log(greet("Agam"));

// // // Q24: Write a function "areaCircle" with radius parameter (πr^2).

// // function areaCircle(r) {
// //   return r * r * 3.14;
// // }
// // console.log(areaCircle(10));

// // // Q25: Write a function with 3 parameters (a,b,c) that returns average.

// // function avg(a, b, c) {
// //   return (a + b + c) / 3;
// // }
// // console.log(avg(2, 3, 4));

// // // Q26: Write a function "power" with parameters (base, exponent).

// // function power(base, exponent) {
// //   return Math.pow(base, exponent);
// // }
// // console.log(power(2, 8));

// // // Q27: Write a function with default parameter: greet("Sam","Hi") → prints "Hi Sam".

// // function greet(name = "sam", greet = "hi") {
// //   console.log(`${greet} ${name}`);
// // }
// // greet();

// // // Q28: Write a function using rest parameters to add unlimited numbers.

// // function restFun(...numbers) {
// //   console.log(numbers.reduce((sum, num) => (sum += num), 0));
// // }
// // restFun(5, 4);

// // // Q29: Write a function "multiplyAll" that multiplies all numbers in an array param.

// // function multiplyAll(param) {
// //   console.log(param.reduce((product, num) => product * num, 1));
// // }

// // multiplyAll([5, 4, 8]);

// // // Q30: Write a function "joinStrings" that joins 3 strings with space.

// // function joinStrings(str1, str2) {
// //   console.log(`${str1} ${str2}`);
// // }
// // joinStrings("Agam", "Srivastav");

// ## 🔹 4. Function Invocation (5 Questions)

// 1. Write an IIFE (Immediately Invoked Function Expression) that prints `"Hello"`.

// ((meassage = "Hello") => {
//   console.log(meassage);
// })();

// 2. Create a function `cube()` that returns cube of a number → call with `3`.

// function cube(num) {
//   return num * num * num;
// }
// console.log(cube(3));

// 3. Write a function `printDate()` that logs the current date and time.

// function printDate() {
//   let now = new Date();
//   console.log(now.toDateString());
//   console.log(now.toTimeString());
// }

// printDate();

// 4. Call one function from inside another (e.g., `outer()` calls `inner()`).

// function outer() {
//   let a = 3;
//   function inner() {
//     return a;
//   }
//   return inner;
// }
// const output = outer();
// console.log(output());

// 5. Use `setTimeout()` to call a function after 2 seconds.

// setTimeout(() => {
//   console.log("Jai Mata Di");
// }, 5000);
// console.log("Prem se bolo");

// ## 🔹 5. Function this (5 Questions)

// 1. What does `this` print inside a normal function vs object method?

//in normal function this refers to global object
//  in object method this refer to object

// 2. Create an object with property `name` and method `sayName()` using `this`.

// const person = {
//   name: "Agam",
//   sayName: function () {
//     return this.name;
//   },
// };
// console.log(person.sayName());

// 3. Use `this` in a constructor function to assign properties.

// 4. Show difference between `this` in arrow function vs normal function.
// 5. Write a nested object → access `this` in both outer and inner methods.

// ---

// ## 🔹 6. Function call() (5 Questions)

// 1. Use `call()` to borrow method from another object.
// 2. Write a function `greet()` and use `call()` with different names.
// 3. Use `call()` with `Math.max` to find max in an array.
// 4. Create a person object with method `intro()` → call() on another object.
// 5. Show that `call()` can change the value of `this`.

// ---

// ## 🔹 7. Function apply() (5 Questions)

// 1. Use `apply()` to call a function with array arguments.
// 2. Use `apply()` with `Math.min` on an array.
// 3. Write a `sum()` function → call it using `apply([2,3])`.
// 4. Compare difference between `call()` and `apply()`.
// 5. Use `apply()` to borrow method from another object.

// ---

// ## 🔹 8. Function bind() (5 Questions)

// 1. Create an object with a method → use `bind()` to lock `this`.
// 2. Use `bind()` to permanently attach a function to an object.
// 3. Create function `multiply(x,y)` → use `bind()` with `x=2`.
// 4. Use `bind()` with `setTimeout` to preserve `this`.
// 5. Compare `call()` vs `apply()` vs `bind()`.

// ---

// ## 🔹 9. Function Closures (5 Questions)

// 1. Write a closure that remembers a variable `count` (increment each time).

// function outer() {
//   let count = 0;
//   function inner() {
//     console.log(count++);
//   }
//   return inner;
// }
// const output = outer();
// output();
// output();
// output();
// output();

// 2. Write a closure that generates unique IDs.

// 3. Create a closure `greet(name)` that remembers your name.

// function outer() {
//   let name = "Agam";
//   function greet() {
//     console.log(`Hi ${name}`);
//   }
//   return greet;
// }
// const message = outer();
// message();

// 4. Write a closure for private counter with `increment` and `decrement`.

function counter() {
  let count = 0;
  function increment() {
    count++;
    console.log(`increment ${count}`);
  }
  function decrement() {
    count--;
    console.log(`decrement ${count}`);
  }
  function getCount() {
    return count;
  }
}
const result = counter();
result();
result();
result();
result();
result();

// 5. Write a closure for a simple banking system → deposit & withdraw.

// ---

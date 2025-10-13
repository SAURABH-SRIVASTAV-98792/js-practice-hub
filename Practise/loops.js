

// ✅ **JS Loops**

// ---

// ## 🌀 **1. JavaScript Loops — (for, while, do...while, for...of, for...in)**

// ### Q1️⃣

// Write a `for` loop to print numbers **1 to 10**.
// for(let i =1; i<=10; i++){
//     console.log(i);
// }

// ### Q2️⃣

// Write a `while` loop to print all **even numbers between 1 and 20**.
// let i=1;
// while(i<20){
//     if(i%2==0){
//         console.log(i)
//     }
//     i++
// }

// ### Q3️⃣

// Write a loop that prints the **sum of all numbers from 1 to 100**.
// let sum =0;
// for(let i=1;i<=100;i++){
// sum += i
// }
// console.log(sum);
// ### Q4️⃣

// Given an array:

// ```js
//  const fruits = ["apple", "banana", "mango", "grapes"];
// for(const fruit of fruits){
//     console.log(fruit)
// }

// Use a `for...of` loop to print each fruit.

// ### Q5️⃣

// Given an object:

// ```js
//  const person = { name: "Agam", age: 10, city: "Delhi" };
// for(key in person){
//     console.log(key);
//     console.log(person[key]);
// }

// Use a `for...in` loop to print each key and its value.

// ---

// ✅ **JS Iterables**
// ## 🍎 **2. JavaScript Iterables — (things we can loop over)**

// ### Q1️⃣

// Create a string `"HELLO"` and use a `for...of` loop to print each letter.
// const str = "HELLO"
// for(letters of str){
//     console.log(letters)
// }
// ### Q2️⃣

// Given an array:

// ```js
// const colors = ["red", "green", "blue"];

// for(color of colors){
//     console.log(color)
// }
// Use a `for...of` loop to print all colors.

// ### Q3️⃣

// Make a `Set` of fruits:

// ```js
// const fruits = new Set(["apple", "banana", "mango"]);
// for(fruit of fruits){
//     console.log(fruit)
// }

// Loop through it using `for...of` and print each fruit.

// ### Q4️⃣

// Create a `Map` of students and their grades:

// ```js
// const students = new Map([   ["Agam", "A+"],
//    ["Ravi", "B"],
//    ["Priya", "A"]
// ]);
// for([name,grade] of students){
//     console.log(`${name} got ${grade}`)
// }
// ```

// Use a `for...of` loop to print each student's name and grade.

// ### Q5️⃣

// Create your own array, then use the **spread operator** (`...`) to copy its values into a new array and print both arrays.

// ---
// ✅ **JS Iterators**
// ## ⚙️ **3. JavaScript Iterators — (getting items one by one)**

// ### Q1️⃣

// Create an array:

// ```js
//  const numbers = [10, 20, 30];
//  const myIterator = numbers[Symbol.iterator]();
//  console.log(myIterator.next().value);
//  console.log(myIterator.next().value);
//  console.log(myIterator.next().value);
 
// ```

// Get its iterator using `[Symbol.iterator]()` and use `.next()` to print all values one by one.

// ### Q2️⃣

// Use a `while` loop with `.next()` to get all values from this array:

// ```js
// const animals = ["dog", "cat", "lion"];
// const myIterator = animals[Symbol.iterator]();
// let result = myIterator.next();

// while(!result.done){
//     console.log(result.value)
// result =myIterator.next()
// }

// ### Q3️⃣

// Make a string `"CODE"`, get its iterator, and print each letter using `.next()`.

// const str = "AGAM"
// const myIterator = str[Symbol.iterator]();
// console.log(myIterator.next().value);
// console.log(myIterator.next().value);
// console.log(myIterator.next().value);
// console.log(myIterator.next().value);
// ### Q4️⃣

// Create a custom iterator that gives numbers 1, 2, 3 when `.next()` is called 3 times.

// *(Hint: return an object with `next()` method that increases a counter.)*
// function numberIterator() {
//     let num = 1;
//     return {
// next:function(){
//     if(num<3){
//         return{value:num++ ,done:false}
//     }
//     else{
//         return{value:undefined,done:true}
//     }
// }
//     }
// }
// const myIterator = numberIterator();
// console.log(myIterator.next().value);
// console.log(myIterator.next().value);
// console.log(myIterator.next().value);
// console.log(myIterator.next().value);
// ### Q5️⃣

// Explain what happens when you call `.next()` **after** the iterator is finished.
// (Try printing `.next()` one more time and see the result!)
// const str = "AGAM"
// const myIterator = str[Symbol.iterator]();
// console.log(myIterator.next().value);
// console.log(myIterator.next().value);
// console.log(myIterator.next().value);
// console.log(myIterator.next().value);
// console.log(myIterator.next().value); //undefine
// ---
// ✅ **JS Generators**
// ## 🧙 **4. JavaScript Generators — (functions that pause and continue)**

// ### Q1️⃣

// Write a generator function that yields `"Hello"`, `"World"`, `"!"`, then test it using `.next()`.
// function*generator(){
//     yield "Hello";
//     yield "Word";
//     yield "!"
// }
// const str = generator();
// console.log(str.next());
// console.log(str.next());
// console.log(str.next());
// console.log(str.next());
// ### Q2️⃣

// Create a generator that yields numbers **1 to 5**, then use a loop to print all values.
// function*generator(){
//     // yield numbers = [1,2,3,4,5];
//     for(let i=1;i<=5;i++){
//         yield i
//     }
// }
// const gen = generator();
// for(x  of gen){
//     console.log(x)
// }

// ### Q3️⃣

// Make a generator that yields **even numbers** from 2 to 10.
// function*generator(){
//     for(let i=2;i<=10;i++){
//         yield i;
//     }
// }
// const gen = generator();
// for(x of gen){
//     if(x%2==0){
//         console.log(x)
//     }
// }

//2`nd solution
// function* evenNumbers() {
//   for (let i = 2; i <= 10; i+=2) {
//     yield i;
//   }
// }
// const gen = evenNumbers();
// for (x of gen) {
//   console.log(x)
// }
// ### Q4️⃣

// Make a generator that yields names from an array:

// ```js


// function*generator(){
//     const names = ["Agam", "Aliya", "Sam"];
//     for(x of names){
//         yield x
//     }
// }
// const gen = generator();
// console.log(gen.next().value);
// console.log(gen.next().value);
// console.log(gen.next().value);
// console.log(gen.next().value);
// and prints them one by one using `.next()`.

// ### Q5️⃣

// Write a generator that acts like a **counter** — it never ends and keeps giving the next number every time you call `.next()`.

// *(Hint: use `while(true)` inside the generator.)*
function*generator(){
    let i = 0;
    while(true){
        yield i;
        i++
    }
}
const gen = generator();
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);
// ---


//  1. Array Methods
// // Q1: Add "Mango" to the end of this array using a method

// let fruits = ["Apple", "Banana", "Orange"];
// fruits.push("Mango");
// console.log(fruits);

// // Q2: Remove the last element from the array

// let colors = ["Red", "Blue", "Green"];
// colors.pop("Green");
// console.log(colors);

// // Q3: Join all elements of this array into a single string separated by '-'

// let animals = ["Dog", "Cat", "Elephant"];
// let result = animals.join("_");
// console.log(result);

// // Q4: Use slice() to copy only ["Banana", "Orange"] from the array

// let items = ["Apple", "Banana", "Orange", "Mango"];
// let result = items.slice(1, 3);
// console.log(result);

// // Q5: Replace "Banana" with "Kiwi" using splice()

// let basket = ["Apple", "Banana", "Orange"];
// let result = basket.splice(1, 1, "Kiwi");
// console.log(result);
// console.log(basket);

// 🔹 2. Array Search

// // Q6: Find the index of "Car" in the array

// let vehicles = ["Bike", "Car", "Bus"];
// let result = vehicles.indexOf("Car");
// console.log(result);
// console.log(vehicles);

// // Q7: Check if "Dog" exists in the array

// let pets = ["Cat", "Rabbit", "Parrot"];
// console.log(pets.includes("Dog"));

// // Q8: Find the first number greater than 15

// let numbers = [5, 10, 20, 30];
// console.log(numbers.find((num) => num > 15));

// // Q9: Use filter() to return all numbers greater than 50

// let scores = [40, 55, 75, 30, 90];
// console.log(scores.filter((num) => num > 50));

// // Q10: Check if the array includes "Mango"

// let fruitsList = ["Apple", "Mango", "Pineapple"];
// console.log(fruitsList.includes("Mango"));

// 🔹 3. Array Sort

// // Q11: Sort the array alphabetically

// let names = ["John", "Alex", "Emma"];
// let sortedArr = names.sort();
// console.log(sortedArr);
// console.log(names);

// // Q12: Sort the numbers in ascending order

// let nums = [40, 10, 100, 5];
// let sortedArr = nums.sort((a, b) => a - b);
// console.log(sortedArr);
// console.log(nums);

// // Q13: Sort the numbers in descending order

// let prices = [250, 50, 1000, 300];
// prices.sort((a, b) => b - a);
// console.log(prices);

// // Q14: Reverse this array

// let letters = ["a", "b", "c", "d"];
// letters.reverse();
// console.log(letters);

// // Q15: Find the highest number using sort()

// let marks = [45, 90, 12, 67];
// marks.sort((a, b) => a - b);
// console.log(`max: ${marks[3]}`);

// 🔹 4. Array Iterations

// // Q16: Use forEach to print all fruits

// let fruitsArr = ["Apple", "Banana", "Grapes"];
// fruitsArr.forEach((value) => {
//   console.log(value);
// });
// console.log(fruitsArr);
// console.log(result);

// // Q17: Use map() to double each number

// let numArr = [1, 2, 3, 4];
// let result = numArr.map((num) => num * 2);
// console.log(numArr);
// console.log(result);

// // Q18: Use filter() to get even numbers

// let arr = [10, 15, 20, 25, 30];
// let result = arr.filter((num) => num % 2 == 0);
// console.log(result);

// // Q19: Use reduce() to find the sum of numbers

// let numbersArr = [5, 10, 15, 20];

// let result = numbersArr.reduce((num, sum) => (sum += num), 5);
// console.log(result);

// // Q20: Use some() to check if any number is greater than 50

// let checkNums = [10, 20, 30, 40];
// console.log(checkNums.some((num) => num > 50));

// 🔹 5. Array Reference

// // Q21: What will happen here? Explain.

// let a = ["Apple", "Banana"];
// let b = a;
// b.push("Mango");
// console.log(a); //["Apple","Banana","Mango"]

// // Q22: Create a copy of the array so that changes in b don’t affect a

// let x = [1, 2, 3];
// let y = [...x];
// y.push(4); // make a copy of x
// console.log(y);
// console.log(x);

// // Q23: Compare two arrays x == y. Will it return true?

// let arr1 = [1, 2];
// let arr2 = [1, 2];
// console.log(arr1 == arr2);

// 🔹 6. Array Const

// // Q24: Declare an array as const and add one new element

// const fruitsConst = ["Apple", "Orange"];
// fruitsConst.push("Mango");
// console.log(fruitsConst);

// // Q25: Try reassigning the whole array (what happens?)

// const cities = ["Delhi", "Mumbai"];
// cities = ["London", "Paris"]; // what will happen?
// //error

// // Q26: Change the second element of this const array to "Banana"

const myFruits = ["Mango", "Apple", "Grapes"];
myFruits[1] = "Banana";
console.log(myFruits);

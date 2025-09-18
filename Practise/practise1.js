// find

// const languages = ["c", "c++", "js", "java"];
// console.log(languages.includes("j"));

// filter

// let arr = [2, 4, 5, 61, 6, 8, 9];
// console.log(arr.filter((num) => num > 5));

// sorting
// let arr = [20, 15, 25, 10, 5, 30, 4, 55];
// console.log(arr.sort((a, b) => b - a));

// reverse

// let arr = ["b", "c", "a", "f", "d"];
// console.log(arr.reverse());

// max and min

// let arr = [30, 23, 40, 12, 75, 45, 90];
// arr.sort((a, b) => a - b);
// console.log(`min:${arr[0]}`);
// // arr.sort((a, b) => b - a);
// // console.log(`max: ${arr[0]}`);
// console.log(`max:${arr[6]}`);

// merge two array

// let arr1 = [1, 2, 3];
// let arr2 = [4, 5];
// let arr3 = [6, 7, 8];
// // console.log(arr1.concat(arr2, arr3));
// console.log(...arr1, ...arr2, ...arr3);

// array to string

const arr = ["jai", "mata", "di"];
// console.log(arr.toString());
const sentence = arr.reduce((acc, index) => acc + "-" + index);
console.log(sentence);

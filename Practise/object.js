// # 📘 JavaScript Objects – Beginner Practice Questions

// ---

// ## **1. Object Definitions**

// **Questions:**

// 1. Create an object `car` with `make`, `model`, and `year`. Print the `make`.

// const car = {
//   make: 2024,
//   model: "Audi",
// };
// console.log(car.make);

// 2. Make an empty object `student`, then add `name` and `rollNo` later. Print it.

// const student = {};
// student.name = "Agam";
// student.rollNo = 28;
// console.log(`Name: ${student.name} Rool No.: ${student.rollNo}`);

// 3. Define a `book` object using object literal with `title`, `author`, `pages`. Log all.

// const book = {
//   title: "Fiction",
//   author: "Jay",
//   pages: 500,
// };
// console.log(book);

// 4. Create a `person` object with nested object `address` having `city` and `zip`. Print `city`.

// const person = {
//   address: {
//     city: "Basti",
//     zip: 272002,
//   },
// };
// console.log(person.address.city);

// 5. Compare defining an object with **object literal** and with **`new Object()`**.

// const obj1 = {};
// const obj2 = new Object();
// console.log(obj1 == obj2);

// ## **2. Object Properties**

// **Questions:**

// 1. Access `person.age` if `person = {name:"John", age:25}`.

// const person = {
//     name:"john",
//     age:25
// }
// console.log(person.age);

// 2. Add a new property `country` to an existing `person` object.

// const person = {
//   name: "john",
//   age: 25,
// };
// person.country = "USA";
// console.log(person.country);

// 3. Delete the `age` property from `person` object.

// const person = {
//   name: "john",
//   age: 25,
// };
// person.country = "USA";
// delete person.age;
// console.log(person);

// 4. Use bracket notation to access `person["name"]`.

// const person = {
//   name: "john",
//   age: 25,
// };
// person.country = "USA";
// console.log(person["name"]);

// 5. Check if `person` has property `"age"` using `"age" in person`.

// ## **3. Object Methods**

// **Questions:**

// 1. Create `person` with method `sayHello()` that prints `"Hello"`.

// const person = {
//   name: "john",
//   age: 25,
//     sayHello: function() {  console.log("Hello"); }
// };
// person.sayHello();

// 2. Add a method `fullName()` returning first and last name joined.
// const person = {
//   firstName: "john",
//   lastName: "doe",
//     fullName: function() {  console.log(`${this.firstName} ${this.lastName}`); }
// };
// person.fullName();
// 3. Add `getAge()` method to return `age`.

// const person = {
//   firstName: "john",
//   lastName: "doe",
//   age: 25,
//   fullName: function () {
//     console.log(`${this.firstName} ${this.lastName}`);
//   },
//   getAge: function () {
//     return this.age;
//   },
// };
// person.fullName();
// person.getAge();
// console.log(person.getAge());
// 4. Make `calculator` object with methods `add(x,y)` and `sub(x,y)`.

// const calculator = {
//   add: function (x, y) {
//     return x + y;
//   },
//   sub: function (x, y) {
//     return x - y;
//   },
// };
// calculator.add();
// console.log(calculator.add(5, 3)); // 8

// calculator.sub();

// console.log(calculator.sub(5, 3)); // 2
// 5. Create object `dog` with method `bark()` returning `"Woof!"`.

// const dog = { bark: function(){return "Woof"}}
// dog.bark();
// console.log(dog.bark());

// ---

// ## **4. Object Display**

// **Questions:**

// 1. Convert `person` object to string using `JSON.stringify()`.

// const person = {name:"john",age:25};
// const personStr = JSON.stringify(person);
// console.log(personStr);

// 2. Print all keys of `person` using `Object.keys()`.
// const person = {name:"john",age:25};
// const keys = Object.keys(person);
// console.log(keys);

// 3. Print all values of `person` using `Object.values()`.
// const person = {name:"john",age:25};
// const values = Object.values(person);
// console.log(values);

// 4. Display entries of `person` using `Object.entries()`.

// const person = { name: "john", age: 25 };
// const entries = Object.entries(person);
// console.log(entries);
// 5. Loop through `person` with `for...in` and display each key and value.

// ---

// ## **5. Object Constructors**

// **Questions:**

// 1. Write a constructor function `Person(name, age)` and create two objects.

// const Person = function(name, age) {
//   this.name = name;
//   this.age = age;
// }
// const person1 = new Person("Alice", 30);
// const person2 = new Person("Bob", 25);
// console.log(person1);
// console.log(person2);
// 2. Add a method `sayHi()` inside a constructor function.
// const Person = function(name,age)
// {
//     this.name = name;
//     this.age = age;
// }
// const person1 = new Person("Alice", 30);
// Person.prototype.sayHi = function(greet){
//     return this.greet = greet

// }
// console.log(person1.sayHi("hi"));
// 3. Create constructor `Car(make, model)` and log two cars.

// const Car = function(make,model){
//     this.make =  make;
//     this.model = model;
// }
// const car1 = new Car("2000","xuv")
// console.log(car1)
// const car2 = new Car("2008","thor")
// console.log(car2)
// 4. Add a default property `year` to the constructor.

// const Car = function(make,model,year = "2005"){
//     this.make =  make;
//     this.model = model;
//     this.year = year
//  }
//  const car1 = new Car("2000","xuv")
// console.log(car1)
// 5. Use `new` keyword to make object instances from a constructor.
// const Car = function(make,model){
//     this.make =  make;
//     this.model = model;
// }
// const car1 = new Car("2000","xuv")
// console.log(car1)
// const car2 = new Car("2008","thor")
// console.log(car2)
// ---

// ## **6. Object this**

// **Questions:**

// 1. Inside `person` object, add method `greet()` that prints `"Hi, I am " + this.name`.

// const person = {
//     name:"Agam",
//     greet: function(){
//         return `Hi, I am ${this.name}`
//     }
// }
// console.log(person.greet());

// 2. Make an object `student` with property `name`, use `this` inside a method to return the name.

// const student = {
//   name: "Agam",
//   greet: function () {
//     return `Hi, I am ${this.name}`;
//   },
// };
// console.log(student.greet());

// 3. Show what happens when you call a function without object (global `this`).

// 4. Demonstrate `this` inside a constructor function.
// 5. Write arrow function inside object and check how `this` behaves.

// const student = {
//   name: "Agam",
//   greet:  () => {
//     return `Hi, I am ${this.name}`;
//   },
// };
// console.log(student.greet());
// ---

// ## **7. Object Destructuring**

// **Questions:**

// 1. Destructure `const person = {name:"Alice", age:20}` to get `name`.
// const person = {name:"Alice", age:20}
// let{name} = person;
// console.log(name);

// 2. Destructure `car` with `make`, `model`, `year` into variables.
// const car = {
//     make:"maruti",
//     model:"xuv",
//     year:2002
// }
// let{make,model,year} = car;
// console.log(make);
// console.log(model);
// console.log(year);

// 3. Rename during destructuring: `{name: fullName}`.
// const person = {name:"Alice", age:20}
// let { name: fullName } = person;
// console.log(fullName);
// 4. Destructure nested object: `{address:{city}}`.
// 5. Use default value in destructuring if property doesn’t exist.
// const person = { name: "Alice", age: 20 };
// let { city = "Ayodhya" } = person;
// console.log(city);

// another

// const person = { name: "Bob", age: 30, city: "Delhi" };

// let { city = "Ayodhya" } = person;
// console.log(city); // Delhi (uses actual value, not default)

// ---

// ## **8. Object Prototypes**

// **Questions:**

// 1. Create a constructor `Person`, then add `Person.prototype.sayHello`.

// const person = function(name,age){
//     this.name = name;
//     this.age = age;
// }
// person.prototype.sayHello = function()
// {
//     return `hello ${this.name}`
// }
// const person1 = new person("alice",24)
// console.log(person1.sayHello());
// console.log(person1)

// 2. Add `species = "Human"` to all `Person` objects using prototype.

// const Person = function(name,age){
//     this.name = name;
//     this.age = age;
// }
// Person.prototype.species = function()
// {
//     return "Human"
// }
// const person1 = new Person("alice",24)
// const person2 = new Person("John",25)
// console.log(person1.species());
// console.log(person2.species());

// 3. Make `Car` constructor and add `drive()` method in prototype.
// const Car = function(model,year){
//     this.model = model;
//     this.year = year;
// }
// Car.prototype.drive = function(){
//     return "you can drive"
// }
// const car1 = new Car("xuv",2004)
// console.log(car1.drive())
// 4. Override a prototype method in one instance.
// const Car = function (model, year) {
//   this.model = model;
//   this.year = year;
// };

// Car.prototype.drive = function () {
//   return "you   drive IS YOUR own way";
// };
// const car1 = new Car("xuv", 2004);

// const car2 = new Car("thor", 2009);
// car1.drive = function () {
//   return "you can drive";
// };
// console.log(car1.drive());
// console.log(car2.drive());

// 5. Check an object’s prototype using `__proto__`.
// const Car = function(model,year){
//     this.model = model;
//     this.year = year;
// }
// car1.prototype.drive = function(){
//     return "you can drive"
// }
// const car1 = new Car("xuv",2004)
// const car2 = new car("thor",2009)
// console.log(car1.__proto__)
//---

// ## **9. Object Iterations**

// **Questions:**

// 1. Use `for...in` to loop through object properties.
// 2. Use `Object.keys(obj).forEach(...)` to print keys.
// 3. Use `Object.values(obj)` to print all values.
// 4. Convert `Object.entries(obj)` into array and loop.
// 5. Count number of properties in an object.

// ---

// ## **10. Object Management**

// **Questions:**

// 1. Merge two objects using `Object.assign`.
// 2. Clone an object using spread syntax `{...obj}`.
// 3. Freeze object using `Object.freeze` and try changing property.
// 4. Seal object using `Object.seal` and try adding property.
// 5. Compare two objects shallowly (== vs JSON.stringify).

// ---

// ## **11. Object Get / Set**

// **Questions:**

// 1. Use getter to return `fullName` from firstName + lastName.
// 2. Use setter to change `age` property with validation.
// 3. Create object with both getter and setter for `email`.
// 4. Define `temperature` object with getter converting Celsius to Fahrenheit.
// 5. Practice using `Object.defineProperty` with getter and setter.

// ---

// ## **12. Object Protection**

// **Questions:**

// 1. Create an object and freeze it with `Object.freeze()`. Try modifying.
// 2. Create sealed object using `Object.seal()`. Add new property, check behavior.
// 3. Prevent extensions using `Object.preventExtensions()`. Try adding a new key.
// 4. Check if object is frozen using `Object.isFrozen(obj)`.
// 5. Check if object is sealed using `Object.isSealed(obj)`.

// ---

// ## **13. Object Reference**

// **Questions:**

// 1. Assign object `a` to `b`. Change property in `b`, log `a`.
// 2. Compare two objects `{x:1}` and `{x:1}` using `==` and `===`.
// 3. Show that copying an object by reference affects original.
// 4. Clone object properly with `Object.assign` or spread operator.
// 5. Create nested object and show shallow copy issue vs deep copy.

// ---

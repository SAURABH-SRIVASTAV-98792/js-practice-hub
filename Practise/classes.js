// * **JS Classes**
// * **JS Class Inheritance**
// * **JS Static methods**

// ---

// ## 🧩 **1️⃣ JavaScript Classes (Basics)**

// ### **Q1. Create a simple class**
// class person {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }
//   introduce() {
//     return `Hi, I am ${this.name} and I am ${this.age} years old`;
//   }
// }

//  const obj = new person("John", 23);
//  console.log(obj);
//  console.log(obj.introduce());

// Create a class `Person` with:

// * properties: `name`, `age`
// * method: `introduce()` → returns `"Hi, I’m Alice and I’m 25 years old."`

// ```js
// // Example:
// const p1 = new Person("Alice", 25);
// console.log(p1.introduce());
// ```

// ---

// ### **Q2. Add a method that updates data**

// Add an `updateAge(newAge)` method to change a person’s age.

// ---

// class person  {
//     constructor(name,age){
//         this.name = name;
//         this.age =age;
//     }
//     updateAge(newAge){
//         this.age = newAge;
//         return `${this.name} new age is ${this.age}`
//     }
// }
// const p1 = new person("Alice",28)
// console.log(p1.updateAge(24));
// ### **Q3. Default values**

// Create a `Book` class with default `price = 200`.
// If user doesn’t pass price, use the default value.

// class book {
//     constructor(name,price =  200){
//         this.name = name;
//         this.price = price;
//     }
// }
// const b1 = new book("History");
// const b2 = new book("Fiction" , 299)
// console.log(b1);
// console.log(b2);
// // ---

// ### **Q4. Private fields**

// Create a class `Account` with private field `#balance`.
// Add methods:

// * `deposit(amount)`
// * `getBalance()`

// class Account {
//     constructor(balance){
//         this.balance = balance;
//     }
//     deposite(amount){
//         this.amount = amount;
//        // return `This ${this.amount} is deposite to my account`
//     }
//     getBalance(){
// return `My balance after deposite is ${this.balance + this.amount}`
//     }
// }
// const a1 = new Account(4000)
// a1.deposite(500);
// console.log(a1.getBalance());

// ---

// ### **Q5. Multiple objects**

// Create multiple `Car` objects from a `Car` class and print all models using an array.

// class Car{
//     constructor(model,year){
//         this.model = model;
//         this.year = year;
//     }
// }
// const c1 =  new Car("BMW",2005);
// const c2 = new Car("XUV", 2008);
// const c3 = new Car("Thor", 2005);
// const c4 = new Car("Audi", 2005);
// const modelArr = [c1,c2,c3,c4];
// const models = modelArr.map(Car => Car.model)
// console.log(modelArr);
// console.log(models);
// ---

// ## 🧬 **2️⃣ Class Inheritance**

// ### **Q1. Basic inheritance**

// Create a class `Animal` with a method `makeSound()`.
// Then extend it with `Dog` class which overrides `makeSound()` → `"Woof!"`.

// class Animal {

//     makeSound(){
// return "Animal make a sound"
//     }
// }
// class Dog extends Animal{
//    makeSound(){
//     return "woof"
//    }
// }
//    const d1 = new Dog();
//    console.log(d1.makeSound());
// ---

// ### **Q2. Call parent constructor**

// Create `Person` → `Student` class.
// `Person` has `name`, `age`.
// `Student` adds `grade`.
// Use `super()` to call parent constructor.

// class Person {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }
// }
// class Student extends Person {
//   constructor(name, age, grade) {
//     super(name, age);

//     this.grade = grade;
//   }
//   show() {
//     return ` ${this.name} is ${this.age} years old and got a grade ${this.grade}`;
//   }
// }
// const s1 = new Student("John", 23, "A");
// console.log(s1.show());

// ---

// ### **Q3. Method overriding**

// `Vehicle` → `Bike`
// Both have `move()` method, but `Bike` prints `"Bike is moving fast!"`.

// class Vehicle{
//     move(){
//         return "Vehicle is moving"
//     }
// }
// class Bike extends Vehicle{
//     move(){
//         return "bike is moving fast!"
//     }
// }
// const b1 = new Bike();
// console.log(b1.move());

// ---

// ### **Q4. Add new child methods**

// `Employee` → `Manager`
// `Employee` has `work()`.
// `Manager` adds `manageTeam()`.

// class Employee {
//     work(){
//         return 'do some work'
//     }
// }
// class Manager extends Employee {
//     manageTeam(){
//         return  " manager mange teams"
//     }
// }
// const m1 = new Manager();
// console.log(m1.manageTeam())

// ---

// ### **Q5. Chain inheritance**

// Create 3 levels:
// `LivingThing` → `Animal` → `Human`
// Each has a method that prints its level.
// class LivingThing{
//     think(){
//         return `All living thing can think`
//     }
// }
// class Animal extends LivingThing{
//     think(){
//         return ` Animal also can think but in simple way`
//     }
// }
// class Human extends Animal {
//     think(){
//         return  ` Human can think better than Animal`
//     }
// }
// const h1 = new Human();
// console.log(h1.think());
// ---

// ## ⚙️ **3️⃣ Static Methods**

// ### **Q1. Basic static method**

// Create a class `MathHelper` with a static method `add(a,b)` returning the sum.
// Call it without creating an object.

// class MathHelper{
//     static add(a,b){
// return a+b;
//     }
// }
// console.log(MathHelper.add(4,5))
// ---

// ### **Q2. Compare objects**

// `Student` class with `marks`.
// Add static method `compare(s1, s2)` → returns who has higher marks.


// class Student{
//     constructor(marks,name){
//         this.marks = marks;
//         this.name = name;
//     }
//     static compare(x){
//        if(s1.marks>s2.marks){
//         return `${s1.name} has higher marks`
//        }
//        else if(s1.marks<s2.marks){
//         return `${s2.name} is higher marks`
//        }
//        else{
//         return `Both are equal marks`
//        }
//     }
// }
// const s1 = new Student(40,"Alice")
// const s2 = new Student(90,"John")
// console.log(Student.compare(s1,s2))
// ---

// ### **Q3. Count instances**

// Add a static variable `count` that tracks how many objects of `User` are created.

// class User{
//     static count =0;
//     constructor(name){
//         this.name = name
//         User.count++;
//     }
//     static getCount(){
// return User.count;
//     }
// }
// const u1 = new User()
// const u2 = new User()
// console.log(User.getCount())
// ---

// ### **Q4. Factory method**

// Create a class `Car` with a static method `createTesla()` that returns a new car object with model `"Tesla"`.

// class Car{
//     constructor(model){
// this.model = model;
//     }
//     static createTesla(){
//         return new Car("Tesla");
//     }
// }
// const c1 = Car.createTesla();
// console.log(c1);

// ---

// ### **Q5. Static + normal combo**

// `Library` class:

// * static `totalBooks = 0`
// * instance method `addBook(title)` → increases totalBooks
//   Show difference between `static` and instance data.

// ---

// // // // //closure
// // // // function outer(){
// // // //     let a = 7;
// // // //     function inner(){
// // // //         console.log(a);
// // // //     }
// // // //     return inner;
// // // // }
// // // // // const output = outer();
// // // // // output;
// // // // outer()();
// // // //SetTimeOut
// // // console.log("Prem Se bolo");
// // // setTimeout(() => {
// // //     console.log("Jai Mata Di")
// // // },3000);
// // // //CallBack Function
// // // function person(fn){
// // //     console.log("Agam");
// // //     fn();
// // // }
// // // function greet(){
// // //     console.log("Good Morning");
// // // }
// // // person(greet);

// // // Destructuring
// // // const arr = [1,2,8,9];
// // // const [a,b,c,d] = arr;
// // // console.log(a,b,c,d);

// // // const person = {
// // //     name: "Saurabh",
// // //     age: 24,
// // //     city: "Basti",
// // // };
// // // const {age,name,city} = person;
// // // console.log(name,age, city);

// // //Spread Operator

// // // const arr = [2,4,8,7];
// // // const arr1 = [8,9];
// // // console.log(...arr,...arr1);

// // // rest operator
// // // const person = {
// // //     name: "Saurabh",
// // //     age: 24,
// // //     city: "Basti",
// // // };
// // // // console.log(...Object.values(person));
// // // const{name, ...others} = person;
// // // console.log(name);
// // // console.log(others);


// // //promise

// // // const myPromise = new Promise((resolve, reject) => {
// // //   let success = false;

// // //   if (success) {
// // //     resolve("Promise resolved ✅");
// // //   } else {
// // //     reject("❌ Promise rejected");
// // //   }
// // // });

// // // myPromise
// // //   .then((result) => {
// // //     console.log("THEN:", result);
// // //   })
// // //   .catch((error) => {
// // //     console.log("CATCH:", error);
// // //   })
// // //   .finally(() => {
// // //     console.log("FINALLY: Promise finished");
// // //   });

// // function orderPizza(){
// //     return new Promise((resolve, reject)=> {
// //     let delivered = true;
// //     setTimeout(() => {
// // if(delivered){
// //     resolve("pizza delevered");
// // }
// // else{
// //     reject("Failed");
// // }
// //     },2000);
// // }
// // );
// // }
// // // orderPizza()
// // // .then((message) => {
// // //     console.log(message);
// // // })
// // // .catch((error) => {
// // //     console.log(error);
// // // })
// // // .finally(() => 
// // //     console.log("Finished")
// // // );

// // async function runOrder() {
// //     try{
// //         const msg = await orderPizza();
// //         console.log(msg);
// //     }
// //     catch(error) {
// //         console.log(error);
// //     }
// //     finally {
// //         console.log("khela khatam");
// //     }
// // }
// // runOrder();

// function loginUser(username, password){
//     return new Promise ((resolve,reject) => {
// setTimeout(() => {
//     if(username === "saurabh" && password === "1234"){
//     resolve("login sucessful");
// }
// else{
//     reject("login failed");
// }
// },2000)
//     });

// }
// // loginUser("saurabh", "1234")
// // .then((msg) => console.log(msg))
// // .catch((error) => console.log(error))
// // .finally(() => console.log("khela khtam"));

// //async await

// // async function handleLogin() {
// //     try{
// //     const msg = await loginUser("saurabh", "1234");
// //     console.log(msg);
// //     }
// //     catch(error){
// //         console.log(error);
// //     }
// //     finally {
// //         console.log("Game over");
// //     }
// // }
// // handleLogin();
// // Async function to fetch users
// async function fetchUsers() {
//   try {
//     console.log("⏳ Fetching users...");
//     const response = await fetch("https://jsonplaceholder.typicode.com/users"); // fake API
//     const data = await response.json(); // convert response to JSON
//     console.log("✅ Users fetched successfully:");
//     console.log(data); // show full users array
//   } catch (error) {
//     console.log("❌ Error fetching users:", error);
//   } finally {
//     console.log("FINALLY: Fetch operation completed ✅");
//   }
// }

// fetchUsers();

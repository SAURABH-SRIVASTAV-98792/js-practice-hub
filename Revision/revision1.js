// // // // // // // // console.log(x)
// // // // // // // // var x = 4;
// // // // // // // // console.log(x);
// // // // // // // function outer(){
// // // // // // //     var x =2;
// // // // // // //     function inner(){
// // // // // // //         console.log(x);
// // // // // // //     setTimeout(() => {
// // // // // // //         console.log(x)
// // // // // // //     },2000)
        
// // // // // // //     }
// // // // // // //     return inner;
// // // // // // // }
// // // // // // // const output = outer();
// // // // // // // output();
// // // // // // function abc(callback){
// // // // // //     console.log("bolo")
// // // // // //     callback();
    
    
    
// // // // // // }
// // // // // // function xyz(){
// // // // // //         console.log("jai ho");
// // // // // //     }
// // // // // // abc(xyz);
// // // // // //First class Function
// // // // // //Store in variable
// // // // // const greet = function(){
    
// // // // //     return "Jai Mata Di";
// // // // // }
// // // // // console.log(greet());
// // // // // // pass as argument
// // // // // // function callMe(fn){
// // // // // //     return fn();
// // // // // // }
// // // // // // console.log(callMe(greet));
// // // // // function outer(){
// // // // //     return function (){
// // // // //         return "hi";
// // // // //     }
// // // // // }
// // // // // const output  =outer();
// // // // // console.log(output());
// // // // // console.log(outer()());
// // // // function outer(fn){
// // // //     console.log("Agam");
// // // //     //return fn();
// // // // }
// // // // function sayHi(){
// // // //     console.log("Jai Mahakal");
// // // // }
// // // // outer(sayHi);
// // // //  function multiplier(x){
// // // //     return function(y){
// // // //         return x*y;

// // // //     }
// // // //  }
// // // //  const answer = multiplier(6);
// // // //  console.log(answer(2));
// // // //map
// // // const arr = [2,5,4,5];
// // // console.log(arr.map(num => num*2));
// // // console.log(arr.filter(num => num%2 == 0));
// // // console.log(arr.reduce((x,y) => x+y));

// // //destructuring
// // const arr = [2,4,6,8];
// // const [a,b,c,d]  = arr;
// // console.log(a,b,c,d);
// // //object
// // const obj = {
// //     name: "Agam",
// //     age: 25,
// //     gender: "Male",
// // };
// // const {name,age,gender} =  obj;
// // console.log(name,age,gender);

// //spread
// const arr = [1,2,3,4];
// const arr1 = [6,7];
// console.log(...arr , ...arr1);
// console.log()
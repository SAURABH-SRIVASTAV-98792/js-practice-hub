// // // // // // // // // // //Hoisting
// // // // // // // // // // console.log(a);//undefined
// // // // // // // // // // var a = 9;
// // // // // // // // // // let a = 2; //TDZ refernce error
// // // // // // // // // // console.log(a);


// // // // // // // // // //closure

// // // // // // // // // function outer(){
// // // // // // // // //     var a =3;
// // // // // // // // //     function inner(){
// // // // // // // // //         console.log(a);
// // // // // // // // //     }
// // // // // // // // //     return inner;
// // // // // // // // // }
// // // // // // // // // const output = outer();
// // // // // // // // // output();


// // // // // // // // //setTimeout

// // // // // // // // console.log("bolo");
// // // // // // // // setTimeout(() => {
// // // // // // // //     console.log("jai mata di")
// // // // // // // // },3000);

// // // // // // // //callback

// // // // // // // function abc(fn){
// // // // // // //     console.log("normal")
// // // // // // //     fn();
// // // // // // // }
// // // // // // // function greet(){
// // // // // // //     console.log("its a callback function");
// // // // // // // }
// // // // // // // abc(greet);

// // // // // // //Event loop

// // // // // // console.log("Start");
// // // // // // setTimeout(() => {  //stack que
// // // // // //      console.log("SetTimeout")
// // // // // // },2000);
// // // // // // Promise.resolve().then(() => {  //microtask queue
// // // // // //     console.log("Promise")
// // // // // // });
// // // // // // console.log("End");


// // // // // //Destructuring

// // // // // const arr = [2,3,4,6];
// // // // // const [a,b,c,d] = arr;
// // // // // console.log(a,b,c,d)

// // // // const person = {
// // // //     name: 'Agam',
// // // //     age: 24,
// // // // }
// // // // const{name,age} = person;
// // // // console.log(name,age);

// // // //Spread

// // // const arr1 = [1,2,3];
// // // const arr2 = [4,5];
// // // console.log(...arr1,...arr2);

// // //rest

// // function sum(...nums){
// //     return nums.reduce((acc,curr) => acc+curr,0);
// // }
// // console.log(sum(1,2,3,4));

// //slice

// // const arr = [1,2,3,4,5,6];
// // const newArr = arr.slice(2,2);
// // console.log(newArr)

// const arr = [1, 2, 3, 4, 5];
// const newArr = arr.slice(1, 4); 

// console.log(newArr); // [2, 3, 4]
// const newArr1 = arr.splice(1,2,8,10);
// console.log(newArr1);
// console.log(arr);

const promise = new Promise((resolve,reject) => {
    let sucess = true;
    if(sucess){
        resolve("Jai ho")
    }
    else{
        reject("Error")
    }
})
// promise
// .then((result) => {
//     console.log(result)
// })
// .catch((error) => {
//     console.log(error)
// })

async function name() {
    const result = await promise;
    try{
        console.log(result);
    }
    catch(error){
        console.log(error);
    }

    finally{
        console.log("end")
    }
}
name();
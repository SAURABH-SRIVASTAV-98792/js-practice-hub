// // // // function sayLater(name){
// // // //     setTimeout(function()
// // // // {
// // // //     console.log("Hello " + name);
// // // // },2000)
// // // // }
// // // // sayLater("Agam")
// // // // for(let  i=0;i<=5;i++){
// // // //     setTimeout(function(){
// // // //         console.log(i);
// // // //     }, i * 5000);
// // // // }
// // // for(var  i=0;i<=5;i++){
// // //     (function(num){
// // //     setTimeout(function(){
// // //         console.log(num);
// // //     }, num * 2000);
// // // })(i);
// // // }
// // let a = 2;
// // let b = 3;
// // [b,a] = [a,b];
// // console.log(a);
// // console.log(b);
// const arr1 = [1,2,3];
// const arr2 = [4,5];
// const finalArr = [...arr1, ...arr2];
// console.log(finalArr);
setTimeout(() =>{ return console.log("aa")},2000)
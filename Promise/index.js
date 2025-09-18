// // console.log("Jai Mata Di ");
// let iceCreamPromise = new Promise((resolve, reject) => {
//     let momHappy = false;
//     if(momHappy){
//         resolve("ice cream yay");
//     } else{
//         reject ("no icream");
//     }
// }

// );
// iceCreamPromise.then(result => console.log(result))
// .catch(error => console.log(error)) ;
const myPromise = new Promise(function (resolve, reject) {
  console.log("Step 1: Homework finished ✅");
  resolve("Got pocket money 💰");
});

// Now use the stored promise
myPromise
  .then(function (money) {
    console.log("Step 2:", money);
    return "Bought ice cream 🍦";
  })
  .then(function (icecream) {
    console.log("Step 3:", icecream);
    return "Yummy 😋";
  })
  .then(function (final) {
    console.log("Step 4:", final);
  });

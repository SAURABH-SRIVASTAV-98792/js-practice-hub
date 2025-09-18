function outer(){
    let x = 19;
    function inner(){
        let a =0;
        console.log(x);
    }
    return inner;
}

let x = 10;
const myFunction = outer();
consolr.log(x);
myFunction();

if(true){
//

}
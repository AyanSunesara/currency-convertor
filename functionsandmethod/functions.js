//block of code that performs a specific task
//function definition

//function functionName(){..}
//function functionName(param1, param2){..}

//function call
//functionName()

function myFunction(){
    console.log("My name is Ayan Sunesara");
}

myFunction();

function myMsg(msg){
    console.log(`Message is: ${msg}`);
}

myMsg("i'm bad");


function sum(x, y){
    let s = x + y;
    return s;
}

let val = sum(2, 5);
console.log(val);

//const functionName = (param1, param2) => {..}

const sum1 = (a, b) => {
    console.log(a + b);
}
sum1(2, 5);

const mul = (a, b) => {
    console.log(a * b);
}

mul(5, 2);

const msg = () => {
    console.log("My name is Ayaaaaaan");
}

msg();
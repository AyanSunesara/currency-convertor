//block of code that performs a specific task
//function definition

//function functionName(){..}
//function functionName(param1, param2){..}

//function call
//functionName()
/*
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

msg();*/

//practice
/*
function numofVowels(word){
    let numofvow = 0;
    word = word.toLowerCase();
    for(let i = 0; i < word.length; i++){
        if(word.charAt(i) === 'a'){
            numofvow ++;
        }else if(word.charAt(i) === 'e'){
            numofvow ++;
        }
        else if(word.charAt(i) === 'i'){
            numofvow ++;
        }
        else if(word.charAt(i) === 'o'){
            numofvow ++;
        }
        else if(word.charAt(i) === 'u'){
            numofvow ++;
        }
    }
    return numofvow;
}
let ans = numofVowels("AyanO");
console.log(ans);
*/
/*
function numofVow(str){
    let count = 0;
    str = str.toLowerCase();

    for(const char of str){
        if(char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u'){
            count++;
        }
    }

    return count;
}
let ans = numofVow("AyanO");
console.log(ans);*/

//same with arrow func
/*
const countvow = (str) => {
    let count = 0;
    str = str.toLowerCase();

    for(const char of str){
        if(char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u'){
            count++;
        }
    }

    return count;
}
//to store in a var change const to let for function variable
console.log(countvow("Ayan"));
*/

//methods - if a function is associated with an object it becomes a method
//forEach loop (for arrays) 
// arr.forEach(callBackfunction)
// a callback is a function passed as an argument to another function
// let array = [1,2,3,4,5];
// array.forEach(function myfunc(val){
//     console.log(val);
// });
/*
let array = ["aafsa","a","AS","sfa","kk"];

array.forEach((val,index, arra) => {
    console.log(val, index, arra);
});*/
//for each has 3 parameters, value, idx, arr

//question 
/*
let numarr = [1,2,3,4,5];
numarr.forEach((val) => {
    console.log(val * val);
});
*/

// let numarr = [1,2,3,4,5];
// let callfunc = (val) => {
//     console.log(val * val);
// } 
// numarr.forEach(callfunc);

//map method
//arr.map(callbackfnx(value, indx, array)); //it creates a new array
// let nums = [1,2,3,4,5,6];

// let newarr = nums.map((val) => {
//     return val + 2;
// })

// console.log(nums);
// console.log(newarr);

//arr.filter(callback(value, indx, arra)); if the condition is true it stores the true values into a new array
// let nums = [2,3,4,5,6];

// let answer = nums.filter((val) => {
//     return val % 2 === 0;
// })

// console.log(answer);


//arr.reduce 
let nums = [1,2,3,4];

const output = nums.reduce((res, curr) => {
    return res + curr;
})
console.log(output);
//returns 1+2, 3+3, 6+4 = 10


//practice
let marks = [87, 33, 90, 93, 91];

let resarr = marks.filter((val) => {
    return val > 90
})

console.log(resarr);

let n = prompt("Enter a number: ");

let narr = [];

for(let i = 1; i <= n; i++){
    narr[i-1] = i;
}
console.log(narr);

const sumnarr = narr.reduce((res, curr) => {
    return res + curr;
})

console.log(sumnarr);

const prodarr = narr.reduce((res, curr) => {
    return res * curr;
})

console.log(prodarr);

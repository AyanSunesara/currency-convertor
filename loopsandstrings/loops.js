/*

for(let i = 0; i < 5; i++){
    console.log("Ayan");
}   
*/

//while loop

/*

let x = 1;
while(x <= 5){
    console.log(x);
    x++;
}

*/

//for-of loop (new)
//for(let val of strVal){ do something}
//this helps in looping through array or string

/*
let s = "Ayan";
let length = 0;
for(let i of s){
    length++;
    console.log(i); //i will have A, y , a ,n
}
console.log(length);
*/

//to use for objects we use forin
//for (let key in objVal)

/*
let student = {
    name : "ayan",
    age : 24,
    cgpa : 10
};

for(let key in student){
    console.log(student[key]);
}

*/
/*

//print all num from 0 to 100
for(let i = 0; i <= 100; i++){
    if(i % 2 === 0){
        console.log(i);
    }
}

*/

//guess quetion
/*
let answer = 25;
let userAnswer = prompt("Guess a number");

while(userAnswer != answer){ //we used != because prompt returns string 
    userAnswer = prompt("Guess a number");
}
console.log("you guessed it");

*/


//create array
//let heroes = ["ironman", "superman", "batman"];
let marks = [54,99,90,84,81];
console.log(marks);
let max = 0;
for(let i= 0; i < marks.length; i++){
    if(marks[i] >= max){
        max = marks[i];
    }
}
console.log(max);

//question print avg marks = [85, 97, 44, 37, 76, 60]
let total = 0;
let mark = [85, 97, 44, 37, 76, 60];

for(let i = 0; i < mark.length; i++){
    total += mark[i];
}

let avg = total/mark.length;
console.log(`The avg marks of the class is: ${avg}`);

//question: apply 10%off and change [250, 645, 300, 900, 50]

let prices = [250, 645, 300, 900, 50];
/*
for(let i = 0; i < prices.length; i++){
    prices[i] = prices[i] - (prices[i] * 0.1);
}

console.log(`prices after 10% off are: ${prices}`)
*/
/*
for(let [key, val] of prices.entries()){
    console.log(key, val);
}
*/


let i = 0;
for(let val of prices){
    prices[i] = prices[i] - (val * 0.1);
    i++;
}

console.log(prices);

//array methods
console.log("\nARRAY METHODS\n");

//arr.push();
//arr.Pop(); delete from end and return
//arr.toString();

let name1 = ['A', 'y', 'a', 'n'];
let userName = "";

name1 = name1.toString();
for(let i= 0; i<name1.length; i++){
    if(name1[i] !== ','){
        userName += name1[i];
    }
}

console.log(userName);
console.log(typeof userName);

//arr.slice(startind, endind) - returns a piece of array
//arr.splice(startind,delcoun, newele) - change original array(add, remove, replace)

let splcarr = [1,2,3,4,5,6,7];
splcarr.splice(2,2,10,99,100)
console.log(splcarr);
//to add through splice
splcarr.splice(1,0,55);
console.log(splcarr)


//practice qs

let companies = ["Bloom", "Microsoft", "Uber", "Google", "IBM", "Netflix"];
companies.splice(0,1);
console.log(companies);

companies.splice(1,1,"Ola");
console.log(companies);

companies.push("Amazon");
console.log(companies);
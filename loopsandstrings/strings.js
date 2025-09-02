

//create string
let str = "ayan";
let str2 = 'ayan';
console.log(str);

//string length
let x = str.length;
console.log(x);

//string indices
console.log(str[0]); //this should find index 0 = a!


//template literal
let sent = `This is a template literal`; //special type of string
//why use? ex : 
let obj = { 
    item : "pen",
    price : 10
};

//if we want to print both item and price 
console.log(`The cost of ${obj.item} is ${obj.price} rupees`);

//escape character it counts as 1 in str.length
//\n - newline
//\t - tab(space)

//string method
//str.toUpperCase()
//str.toLowerCase()
//str.trim() - removes white spaces either from start or end not from between
//str.slice(start, end) - returns part of string
//str1.concat(str2) - joins str2 with str1, we can use str1 + str2
//str.replace(searchVal, newVal)
//str.charAt(index) 
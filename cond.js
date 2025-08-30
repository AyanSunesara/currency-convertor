/* this is a comment */
// same 

/* Arithmetic Operator */
let a = 5;
let b = 2;
let c = b * a;
console.log(5 + 2);
console.log(c);

console.log("a: ",a ," & b: ",b);


//comparison operators
let d = 5;
let e = 5;

console.log("5 == 5 : ", 5 == 5);

// === compares datatype as well!

//if

let x = 6;
if(x % 2 === 0){
    console.log("Even");
}else{
    console.log("Odd");
}


let mode = "mid";
let color;

if(mode === "light"){
    color = "white";
}else if(mode === "mid"){
    color = "grey";
}else{
    color = "black";
}

console.log(color);



/* ternary operator

condition ? true output : false output 

age > 18? "adult" : "not adult"; */
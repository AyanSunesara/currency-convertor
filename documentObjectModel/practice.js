
let buttonel = document.createElement("button");
buttonel.innerText = "Click Me";
buttonel.style.background = "red";
buttonel.style.color = "white";

document.querySelector("body").prepend(buttonel);

//q2
// let newclass = document.createElement("p");
// newclass.innerText = "lorem10";

// newclass.setAttribute("class", "newClass");

// document.querySelector(".para").append(newclass);

//using class list 
//this adds the newClass we created a style for in our css to be the part of para. and it doesnot overwrite
//its old style, the above method will overwrite
let para = document.querySelector("p");
para.classList.add("newClass");
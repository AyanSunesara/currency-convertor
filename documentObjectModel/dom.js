//window object is a browser's object, automotically created by browser
//window.console.log("hello"); //also works and is same as console.log("hello");
//same with windwo.aler("alerrttt");

//what is DOM?
//it is a way to access html object in javascript
/*
         Window
            |
            v
        document
            |
            v
           html
           /   \ 
          /     \
        head    body
        / |  \     | \ 
    meta meta meta |  \
                   |   \
                   div  script
                   / | \ \
                img h1 p div


console.dir(windows.document); //list everything in doc obj
console.dir - prints methods and properties of special object



console.dir(document.body); //this gets body object from html to console 
// we can also write it as console.dir(windows.document.body);

we use dom to make dynamic changes on a website, like on click we are changing background color etc


*/  

//DOM manipulation
/*

selecting with id
document.getElementById("idname");

selecting with class
document.getElementByClassName("classnam");

selecting with tag
document.getElementByTagName("tag");


properties : 

element.tagName - returns tag
element.innerText - text content of its element and all its children
element.innerHTML
element.textContent - 
*/

// let appendHeading = document.querySelector("h2");

// appendHeading.innerText += " from Ayan";

// let div = document.querySelectorAll(".box");
// div[0].innerText = "changed first";
// div[1].innerText = "changed second";
// div[2].style.background = "orange";


// let div = document.querySelector("div");
// console.log(div);

// let divClass = div.getAttribute("class");
// console.log(divClass);

// div.setAttribute("class", "newclass");
// let newclass = div.getAttribute("class");
// console.log(newclass);

//style attribute
//node.style 
// let div = document.querySelector("div"); //by default it only get 1 div 
// div.style.background = "green";
// div.innerText = "HELLO";

//how to add new element now 
// let elbtn = document.createElement("button");
// elbtn.innerText = "click me";

// let div = document.querySelector("div");
// //div.append(elbtn);
// div.prepend(elbtn);
//div.before(elbtn);
//now to display we have 4 ways
/*
let el = document.createElement("div");

1)node.append(el) //add the el at the end of the node
2)node.prepend(el) //adds at the start of the node
3)node.before(el) //adds before the node
4)node.after(el) //adds after the node


delete element : 
node.remove();


*/

let newHeading = document.createElement("h1");
newHeading.innerHTML = "<i> New Heading </i>";

document.querySelector("body").prepend(newHeading);

newHeading.remove();
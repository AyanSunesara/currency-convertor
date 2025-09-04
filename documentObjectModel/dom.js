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

let appendHeading = document.querySelector("h2");

appendHeading.innerText += " from Ayan";

let div = document.querySelectorAll(".box");
div[0].innerText = "changed first";
div[1].innerText = "changed second";
div[2].style.background = "orange";
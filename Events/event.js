// /*
//     The change in the state of the object is known as an Event.

//     mouse events (clicks, double click, etc)
//     keyboard events (keypress, keyup, keydown)
//     form events (submit, etc)
//     print event and many more 
// */

// let box = document.querySelector(".box");

// // box.onmouseover = () => {
// //     console.log("yeee");
// // }

// // box.onmouseover = () => {
// //     box.classList.add("new");
// // }

// box.onmouseover = (e) => {
//     console.log(e.type);
// }


// //event object
// //node.event = (e) => {}


//node event listener
//node.addEventListener(event, callback)
//node.removeEventListener(event, callback)
let box = document.querySelector(".box");

box.addEventListener("mouseover", () => {
    console.log('from js');
});

box.addEventListener("mouseover", () => {
    console.log('from js2');
});

const js3 = () => {
    console.log('from js3');
}
box.addEventListener("mouseover", js3);

box.removeEventListener("mouseover", js3);

//EVENT 
//in html we use 'on'event but in js we just do event name

//1) inline event like <div onmouseover="console.log('hello')"> </div>
//2) from js like let div = document.queryselector("div"); 
 //                   div.onmouseover = () => { //dosomething };
//3) event listener, it allows both inline and js to run at once 
//   let div = document.queryselector("div");
//   div.addEventListener("onmouseover", () => { //do something })
//we can also use multiple actions on same event

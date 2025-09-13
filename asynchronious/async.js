// // async await >> promise chains >> callback hell

// //SYNC Programming
// /**
//  * code runs in a particular pattern like it runs 1st line then 2 and 3 ... and each 
//  * instruction waits for the previous to complete/executes
//  */

// //Async Programming
// /**
//  * some code/line can take longer than usual so why wait for them 
//  * and execute othe lines
//  */

// //example
// // function hello(){
// //     console.log("Hello");
// // }

// // console.log("one");
// // console.log("two");
// // // setTimeout(hello, 2000); //1s = 1000ms
// // setTimeout(() =>{
// //     console.log("Hello");
// // }, 2000);
// // console.log("three");
// // console.log("four");
// // // all the console.log statements will be printed first not gonna wait for set timeout


// //CALLBACKS
// //it is a function passed as an argunment to another function
// //ex function myfunct(myfunc2) -> so my myfunc2 is a callback function

// // function sum(a, b){
// //     return a+b;
// // }

// // function mul(a, b){
// //     return a*b;
// // }

// // function calculator(a, b, operation){
// //     console.log(operation(a,b));
// // }

// // calculator(2, 4, sum);
// // calculator(2, 4, mul);


// //CALLBACK Hell
// //Nested callbacks stacked below one another forming a pyramid structure.
// // function getData(data, callBacknextData){
// //     setTimeout(() => {
// //         console.log(data);
// //         if(callBacknextData){
// //             callBacknextData();
// //         }
// //     }, 2000);
// // }

// // //callback hell
// // getData(1, () =>{
// //     console.log("waiting for data 3....");
// //     getData(3, () =>{
// //         console.log("waiting for data 4...");
// //         getData(4); //and so on
// //     });
// // });


// //PROMISES - solution to callback hell
// //it is an object
// // let promise = new Promise((resolve, reject) => {
// //     console.log("in Promise");
// // });


// function gettingdata(id){
//     return new Promise((resolve, reject) => {
//         console.log(`getting data ${id}...`);
//         setTimeout(()=>{
//             console.log(`got data ${id}`);
//             resolve("Success");
//         },4000);
//     });
// }

// //promise chain
// /**
//  * let data1 = gettingdata(1);
//  * data1.then((res) => {
//  *      let data2 = gettingdata(2);
//  *      data2.then((res) => {
//  *          //do something...
//  *      })
//  * })
//  * 
//  */
// // gettingdata(1).then((res) => {
// //     return gettingdata(2);
// // }).then((res) => {
// //     return gettingdata(3);
// // }).then((res) => {
// //     console.log(res);
// // });


// //ASYNC-AWAIT
// //async function always returns a promise
// //await pauses the execution of its surrounding async function until the promise is settled.

// //async makes the function to return a promise compulsory and automatic
// async function hello(){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("hellooo");
//             resolve();
//         }, 3000);
//     })
// };

// //200 represents successful api call for resolve(200)
// // async function getHello(){
// //     await hello();
// //     await hello();
// // }
// async function getData(id){
//     return new Promise((resolve, reject) => {
//         console.log(`\nGetting data ${id}...`)
//         setTimeout(() => {
//             console.log(`sending data ${id}...`);
//             resolve("success");
//             console.log(`Data ${id} sent!`);
//         }, 3000);
        
//     });
// }
// //this is an IIFE function which invokes directly doesnt need to be called separately?
// (async function gotData(){
//     await getData(1);
//     await getData(2);
//     await getData(3).then((res) => {
//         console.log(res);
//     });
// })();

// //3 types of IIFE
// /**
//  * 1.
//  * (function hello(){
//  *      //dosomething...
//  * })();
//  * 
//  * 2.
//  * (() => {
//  *      //do something...
//  * })();
//  *
//  * 3.
//  * (async function hello(){
//  *      //do something...
//  * })();
//  */
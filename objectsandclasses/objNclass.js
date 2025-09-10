// // // // // //in javascript, object is an entity having state and behavior (properties and method).
// // // // // // const student = {
// // // // // //     name : 'Ayan',
// // // // // //     mark : 90,
// // // // // //     prinmark: function() {
// // // // // //         console.log(this.mark);
// // // // // //     },
// // // // // // };
// // // // // // student.prinmark();

// // // // // //an object has a object prototype
// // // // // //array is an object in js

// // // // // const employee = {
// // // // //     calcTax() {
// // // // //         console.log("tax rate is 10%");
// // // // //     }
// // // // // }

// // // // // const karan = {
// // // // //     salary : 10000,
// // // // // }
// // // // // //to set prototype
// // // // // karan.__proto__ = employee;
// // // // // karan.calcTax();

// // // // // //if object and prototype have same method, then object method will be use
// // // // // //prototype is a reference to an object


// // // // //classes 
// // // // //class is a program-code template for creating objects
// // // // //those object will have some var and some behavior (function)
// // // // /**
// // // //  * class myClass{
// // // //  *      constructor(){...}
// // // //  *      myMethod(){...}
// // // //  * }
// // // //  * 
// // // //  * let myObj = new myClass();
// // // //  */

// // // // class car{

// // // //     start(){
// // // //         console.log("Start...");
// // // //     }

// // // //     stop(){
// // // //         console.log("Stop...");
// // // //     }

// // // //     setBrand(brandname){
// // // //         this.Braand = brandname;
// // // //     }
// // // // }

// // // // let toyota = new car();
// // // // toyota.setBrand("cnacer");
// // // // console.log(toyota.Braand);
// // // // toyota.start();


// // // // //constructor - automatically invvoked by new
// // // // class car{

// // // //     constructor(brand){
// // // //         this.brand = brand;
// // // //     }
// // // // }

// // // // let toy = new car("lex");
// // // // console.log(toy.brand);
// // // // console.log(toy);


// // // //inheritance
// // // /**
// // //  * class parent {
// // //  *  ...
// // //  * }
// // //  * 
// // //  * class child extends parent {
// // //  *  ... it will contain all the methods and variable from parent
// // //  * }
// // //  * 
// // //  * if child class and parent has the same method, then child class method will be used 
// // //  * (method overriding)
// // //  * 
// // //  */

// // // class parent{
// // //     hello(){
// // //         // console.log("hello");
// // //         return "hello";
// // //     }
// // // }

// // // class child extends parent{
// // //     yello(){
// // //         console.log("yello" + " " + this.hello());
// // //          //calling parent method.
// // //     }
// // // }

// // // let childobj = new child();
// // // childobj.yello();

// // //super keyword 
// // //use to call the parent's constructor

// // class parent {
// //     hello(){
// //         return "Hello From Parent";
// //     }
// // }

// // class child extends parent {
// //     hello(){
// //         return "child hello";
// //     }

// //     yello(){
// //         console.log("Yello" + " " + super.hello()); //this will access parent's hello method 
// //     }
// // }

// // let childObj = new child();

// // childObj.yello();


// //PRACTICE 
// class User{
//     constructor(name, email){
//         this.name = name;
//         this.email = email;
//     }

//     viewData(){
//         return `Name is ${this.name} and email is ${this.email}`;
//     }
// }

// class Admin extends User{
//     constructor(name, email){
//         super(name, email);
//     }

//     editData(name, email){
//         this.name = name;
//         this.email = email;
//     }

// }

// let obj = new Admin("Ayan", "xyz@gmail.com");
// console.log(obj.name);
// console.log(obj.email);

// obj.editData("Shawnn", "dsc@gmail.com");
// console.log(obj.name);
// console.log(obj.email);


//Erro Handling
/**
 * try { 
 *  //normal code
 * 
 * 
 * }catch(err){
 *  //handling error
 * }
 * 
 * 
 * 
 */
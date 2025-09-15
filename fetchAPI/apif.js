//the fetch api provides an interface for fetching (sending/receiving) resources.
//it uses request and reponse objects
//API - Application Programming Interface
const cat_URL = "https://meowfacts.herokuapp.com/";
const btn = document.querySelector("#btn");

// const getFacts = async () => {
//     let response = await fetch(car_URL);
//     console.log(response);
// }

btn.addEventListener("click", getFacts);    
async function getFacts(){
    let response = await fetch(cat_URL);
    // console.log(response); //JSON format
    let data = await response.json();
    btn.classList.add("btnclicked");
    document.querySelector(".para").innerText = data.data[0];
}

// btn.onclick  = async () => {
//     let response = await fetch(cat_URL);
//     let data = await response.json();
//     btn.classList.add("btnclicked");
//     document.querySelector(".para").innerText = data.data[0];
// }
// getFacts(); //we are not getting cat facts


//so for this we need to understand 
//AJAX - Asynchronous JS & XML 
//JSON - JavaScript Object Notation
//json() method : returns a promise that resolves with the result of parsing the 
//response body text as JSON. (input is JSON, output is JSObject)

//API call working
//1) when we send a request we get a json response 
//2) which we have to then convery in js object
// and for the convertion we use json object 

//Request and Response
//HTTP-Hyper Text Transfor Protocol Verbs - GET Request to retreive some data
//                                        - POST Request to post some data

//Response Status Code
//status : 200 - means everything "ok"
//         400 - means client ..
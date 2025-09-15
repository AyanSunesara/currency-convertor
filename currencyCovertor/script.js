
let base_url = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/";
const dropdowns = document.querySelectorAll(".select-container select");
const buttn = document.querySelector(".btn");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");



for(let select of dropdowns){
    for(currcode in countryList){
        //creating a option element 
        let newOption = document.createElement("option");
        newOption.innerText = currcode;
        newOption.value = currcode;

        if(select.name === "From" && currcode === "PKR"){
            newOption.selected = "selected"
        }else if(select.name === "To" && currcode === "USD"){
            newOption.selected = "selected"
        }
        select.append(newOption);
    }

    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
}

const updateExchangeRate = async () => {

    let amount = document.querySelector(".input-val");
    let amountVal = amount.value;
    if(amountVal === "" || amountVal <= 0){
        amountVal = 1;
        amount.value = "1";
    }

    //fromCurr.value value of the curr selected\

    //getting the rates for the from currencies
    let url = `${base_url}${fromCurr.value.toLowerCase()}.json`;
    let fetchedURL = await fetch(url);
    let data = await fetchedURL.json();

    //getting the rate of to country from from country
    let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];

    let finalRate = amountVal * rate;
    msg.innerText = `${amountVal} ${fromCurr.value} = ${finalRate.toFixed(4)} ${toCurr.value}`;
}

const updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode]; //PKR

    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;

    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
};

buttn.addEventListener("click",(evt) => {
    evt.preventDefault();
    updateExchangeRate();
});

window.addEventListener("load", () => {
    updateExchangeRate();
});

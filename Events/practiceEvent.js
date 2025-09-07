let toggle = document.querySelector(".toggle");
let body = document.querySelector("body");
let currMode = "light";
toggle.addEventListener("click", () => {
    if(currMode === "light"){
        currMode = "black";
        toggle.innerText = "Change to White Mode";
        document.body.classList.add("dark");
        document.body.classList.remove("light");
    }else{
        currMode = "light";
        toggle.innerHTML = "Change to Black Mode";
        document.body.classList.add("light");
        document.body.classList.remove("dark");
    }
});

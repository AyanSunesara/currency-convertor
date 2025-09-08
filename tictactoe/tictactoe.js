let boxes = document.querySelectorAll(".btn");
let playerTurn = "player1";
let winmsg = document.querySelector(".winn");
let msgg = document.querySelector("#msg");
let newGame = document.querySelector(".newBtn");

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        
        if (playerTurn === "player1") {
            box.innerText = "O";
            box.classList.add("btn-clicked"); 
            playerTurn = "player2";
            document.querySelector(".player").innerText = "X Turn";
        } else {
            box.innerText = "X";
            box.classList.add("btn-clicked");
            playerTurn = "player1";
            document.querySelector(".player").innerText = "O Turn";
        }
        let winner = checkWinner();
        if (winner) {
            msgg.innerText = `Congratulation! Winner Is : ${winner} 🎉`;
            winmsg.classList.remove("hide");
            // document.querySelector(".player").innerText = `${winner} Wins! `;
            disableAllBoxes();    
        }else if (checkDraw()) {
            document.querySelector(".player").innerText = "It's a Draw! 🤝";
        }
    });
});


function disableAllBoxes() {
    boxes.forEach(box => box.style.pointerEvents = "none");
}

const winPatterns = [
    [0, 1, 2], // row 1
    [3, 4, 5], // row 2
    [6, 7, 8], // row 3
    [0, 3, 6], // col 1
    [1, 4, 7], // col 2
    [2, 5, 8], // col 3
    [0, 4, 8], // diagonal
    [2, 4, 6]  // diagonal
];


function checkWinner(){
    for(let pattern of winPatterns){
        let[a,b,c] = pattern;
        if((boxes[a].innerText !== "") && (boxes[a].innerText === boxes[b].innerText) && (boxes[b].innerText === boxes[c].innerText)){
            return boxes[a].innerText; // return "O" or "X"
        }
    }
    return null;
}

function checkDraw() {
    for (let i = 0; i < boxes.length; i++) {
        if (boxes[i].innerText === "") {
            // found an empty box → not a draw
            return false;
        }
    }
    // no empty boxes → it's a draw
    return true;
}

newGame.addEventListener("click", resetGame);

function resetGame() {
    boxes.forEach(box => {
        box.innerText = "";            // clear X/O
        box.classList.remove("btn-clicked"); // remove clicked style
        box.style.pointerEvents = "auto";   // re-enable clicking
    });

    playerTurn = "player1"; // reset turn
    document.querySelector(".player").innerText = "O Turn";
    winmsg.classList.add("hide");
}

document.getElementById("resetBtn").addEventListener("click", resetGame);


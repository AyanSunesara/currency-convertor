//game logic rock>scissor, scissor>paper, paper>rock

let playerChoice = document.querySelectorAll(".btn");
let player_score = document.querySelector(".player_score");
let comp_score = document.querySelector(".cpu_score");
let msg = document.querySelector(".msg");
let msg_container = document.querySelector(".msg-container");
let reset_btn = document.querySelector(".reset-button");

let cpuScore = 0;
let playerScore = 0; 

playerChoice.forEach((player, index) =>
    player.addEventListener("click", () => {
        // add selected to clicked button
        playerChoice.forEach(btn => btn.classList.remove("selected"));


        player.classList.add("selected");
        //playerChoice.forEach(btn => btn.classList.add("disabled"));
        msg_container.classList.remove("draw_msg", "loose_msg", "win_msg");

        let cpu_choice = Math.floor(Math.random() * 3);

        if(index === 0){
            switch(cpu_choice){
                case 0: 
                    msg.innerText = "It's A Draw, CPU Chose Rock!";
                    msg_container.classList.add("draw_msg");
                    break;

                case 1: 
                    msg.innerText = "You Lose, CPU Chose Paper!";
                    msg_container.classList.add("loose_msg");
                    cpuScore++;
                    comp_score.innerText = cpuScore;
                    break;

                case 2:
                    msg.innerText = "You Win, CPU Chose Scissors!";
                    msg_container.classList.add("win_msg");
                    playerScore++;
                    player_score.innerText = playerScore;
                    break;
            }
            
        }else if(index === 1){ //paper
            switch(cpu_choice){
                case 0: 
                    msg.innerText = "You Win, CPU Chose Rock!";
                    msg_container.classList.add("win_msg");
                    playerScore++;
                    player_score.innerText = playerScore;
                    break;

                case 1: 
                    msg.innerText = "It's A Draw, CPU Chose Paper!";
                    msg_container.classList.add("draw_msg");
                    break;

                case 2:
                    msg.innerText = "You Loose, CPU Chose Scissors!";
                    msg_container.classList.add("loose_msg");
                    cpuScore++;
                    comp_score.innerText = cpuScore;
                    break;
            }
        }else{ //scissor

            switch(cpu_choice){
                case 0: 
                    msg.innerText = "You Loose, CPU Chose Rock!";
                    msg_container.classList.add("loose_msg");
                    cpuScore++;
                    comp_score.innerText = cpuScore;
                    break;

                case 1: 
                    msg.innerText = "You Win, CPU Chose Paper!";
                    msg_container.classList.add("win_msg");
                    playerScore++;
                    player_score.innerText = playerScore;
                    break;

                case 2:
                    msg.innerText = "Its A Draw, CPU Chose Scissors!";
                    msg_container.classList.add("draw_msg");
                    break;
            }

        }

        if (playerScore === 10 || cpuScore === 10) {
            if (playerScore > cpuScore) {
                alert("Winner is You!!");
            } else {
                alert("Winner is CPU!!");
            }
            resetGame();
        } else {
            // only show reset button if game not over
            reset_btn.classList.remove("hide");
        }

    })
);

reset_btn.addEventListener("click", resetGame);


function resetGame(){
    playerScore = 0;
    cpuScore = 0;
    player_score.innerText = playerScore;
    comp_score.innerText = cpuScore;

    // remove selected highlight from all buttons
    playerChoice.forEach(btn => btn.classList.remove("selected"));

    // reset message
    msg.innerText = "Your Move";
    msg_container.classList.remove("draw_msg", "loose_msg", "win_msg");

    // optionally hide reset button again
    reset_btn.classList.add("hide");
}

function getComputerChoice() {
    const getChoice = Math.floor(Math.random() * 3) + 1;
    if (getChoice === 1) {
        return "rock";
    } else if (getChoice === 2) {
        return "paper";
    } else {
        return "scissors";
    }
}

let computerScore = 0;
let humanScore = 0;

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        return "It's a tie!";
    } else if (humanChoice === "rock" && computerChoice === "paper") {
        computerScore++;
        return "You lose! Paper beats Rock"
    } else if (humanChoice === "rock" && computerChoice === "scissors") {
        humanScore++;
        return "You win! Rock beats Scissors";
    } else if (humanChoice === "scissors" && computerChoice === "rock") {
        computerScore++;
        return "You lose! Rock beats Scissors";
    } else if (humanChoice === "scissors" && computerChoice === "paper") {
        humanScore++;
        return "You win! Scissors beats Paper";
    } else if (humanChoice === "paper" && computerChoice === "rock") {
        humanScore++;
        return "You win! Paper beats Rock";
    } else if (humanChoice === "paper" && computerChoice === "scissors") {
        computerScore++;
        return "You lose! Scissors beats Paper";
    }
}
    
const buttons = document.querySelectorAll("button");

buttons.forEach((button) => {
    
    button.addEventListener("click", () => {
        const humanChoice = button.dataset.choice;

        const computerChoice = getComputerChoice();

        const result = playRound(humanChoice, computerChoice);

        const results = document.querySelector("#results")
        
        results.textContent = `Player: ${humanScore} | Computer: ${computerScore}`;

        if (humanScore === 5) {
            results.textContent += "\nYou won!";
        } else if (computerScore === 5) {
            results.textContent += "\nYou lose!"
        }

        console.log(result);
        console.log(`Final Score - You: ${humanScore} | Computer: ${computerScore}`)
    });
});

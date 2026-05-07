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

function getHumanChoice() {
    const answer = prompt("Choose: ")
    return answer.toLowerCase();
}

let computerScore = 0;
let humanScore = 0;

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        return "I'ts a tie!";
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

function playGame() {
    humanScore = 0
    computerScore = 0
    for (let i = 0; i < 5; i++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();

        console.log(playRound(humanSelection, computerSelection));
    }

    if (humanScore > computerScore) {
        return "You win!";
    } else if (computerScore < humanScore) {
        return "You lose!";
    } else {
        return "It's a tie!";
    }
}

console.log(playGame());
console.log(`Final Score - You: ${humanScore} | Computer: ${computerScore})
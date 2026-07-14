
let humanScore = 0;
let computerScore = 0;

// Create function named getComputerChoice(), that returns random
// "rock", "paper" oder "scissors"
function getComputerChoice() {
    const randomNumber = Math.random();
    let computerChoice;
    if (randomNumber >= 0 && randomNumber < 1/3) {
        computerChoice = "rock";
    }else if (randomNumber >= 1/3 && randomNumber < 2/3) {
        computerChoice = "paper";
    }else if (randomNumber >= 2/3 && randomNumber < 1) {
        computerChoice = "scissors";
    }
    return computerChoice;
}

//Create fuction named getHumanChoice() that gets user input and returns a valid
//  user choice ("rock", "paper", "scissors")
function getHumanChoice() {
    let humanChoice = prompt("rock, paper, or scissors?");
    humanChoice = humanChoice.toLowerCase();
    return humanChoice;
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0; 
    function playRound(humanChoice, computerChoice) {
        humanChoice = getHumanChoice();
        computerChoice = getComputerChoice();
        let winner = "";
        if (humanChoice === computerChoice) {
            winner = "tie";
        }else if (humanChoice === "rock" && computerChoice === "scissors" ||
                humanChoice === "paper" && computerChoice === "rock" ||
                humanChoice === "scissors" && computerChoice === "paper") {
            winner = "human";
        }else if (humanChoice === "rock" && computerChoice === "paper" ||
                humanChoice === "paper" && computerChoice === "scissors" ||
                humanChoice === "scissors" && computerChoice === "rock") {
            winner = "computer";
        }  
    
        if (winner === "tie") {
            alert(`No winner! both have ${humanChoice}`)
        }else if (winner === "human") {
            humanScore += 1;
            alert(`You win! ${humanChoice} beats ${computerChoice}`)
        }else if (winner === "computer") {
            computerScore += 1;
            alert(`You lose! ${computerChoice} beats ${humanChoice}`)
        }

    }
// Your game will play 5 rounds. You will write a function named playGame
// that calls playRound to play 5 rounds, keeps track of the scores and declares
// a winner at the end.
    playRound();
    playRound();
    playRound();
    playRound();
    playRound();

    if (humanScore > computerScore) {
        alert(`You won the game ${humanScore} : ${computerScore}`)
    }else if (humanScore < computerScore) {
        alert(`You lost the game ${humanScore} : ${computerScore}`)
    
    }else {
        alert(`No winner ${humanScore} : ${computerScore}`)
    }   
}
console.log("1");
playGame()
console.log("2");
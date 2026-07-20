// #region -variables- 
let humanScore = 0;
let computerScore = 0;
const humanScorePara = document.querySelector("#human-score");
const computerScorePara = document.querySelector("#computer-score");

const results = document.querySelector("#results")

const rockButton = document.querySelector("#rock-button");
const paperButton = document.querySelector("#paper-button");
const scissorsButton = document.querySelector("#scissors-button");
const resetButton = document.querySelector("#reset-button");
// #endregion

// #region -buttons- 
rockButton.addEventListener("click", (event) => {
    let humanChoice = event.target.dataset.choice;
    let computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
});
paperButton.addEventListener("click", (event) => {
    let humanChoice = event.target.dataset.choice;
    let computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
});
scissorsButton.addEventListener("click", (event) => {
    let humanChoice = event.target.dataset.choice;
    let computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
});
resetButton.addEventListener("click", (event) => {
    resetGame();
});
// #endregion

// #region -supporting functions- 
function resetGame() {
    humanScorePara.textContent = `Your Score: 0`;
    computerScorePara.textContent = `Computer Score: 0`;
    if (humanScore >= 5) {
        showOutcome(`You Won the Game. Go For Another Win?`);
    }else if (computerScore >= 5) {
        showOutcome(`You Lost the Game. Maybe This Time?`);
    }else showOutcome(`New Game, New Luck!`);
    humanScore = 0;
    computerScore = 0;
    

} // for resetButton and game end
function getComputerChoice() {
    const randomNumber = Math.random();
    let computerChoice;
    if (randomNumber < 1/3) {
        computerChoice = "rock";
    }else if (randomNumber < 2/3) {
        computerChoice = "paper";
    }else {
        computerChoice = "scissors";
    }
    return computerChoice;
} // for playRound()
function showOutcome(text) {
    const oldOutcome = document.querySelector("#outcome");
    if (oldOutcome) oldOutcome.remove();

    const outcome = document.createElement("p");
    outcome.textContent = text;
    outcome.id = "outcome";
    results.appendChild(outcome);
} // for playRound()
// #endregion

function playRound(humanChoice, computerChoice) {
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
        showOutcome(`No winner! both have ${humanChoice}`);
    }else if (winner === "human") {
        humanScore += 1;
        showOutcome(`You win the round! ${humanChoice} beats ${computerChoice}`);
        humanScorePara.textContent = `Your Score: ${humanScore}`;
    }else if (winner === "computer") {
        computerScore += 1;
        showOutcome(`You lose the round! ${computerChoice} beats ${humanChoice}`);
        computerScorePara.textContent = `Computer Score: ${computerScore}`;
    }
    // Game Loop
    if (computerScore >= 5 || humanScore >= 5) {
        resetGame()
    }
} // main function

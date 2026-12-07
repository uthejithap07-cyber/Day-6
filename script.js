const choices = {
  rock: { label: "Rock", icon: "✊" },
  paper: { label: "Paper", icon: "✋" },
  scissors: { label: "Scissors", icon: "✌️" }
};

const playerScoreDisplay = document.querySelector("#player-score");
const computerScoreDisplay = document.querySelector("#computer-score");
const playerPickDisplay = document.querySelector("#player-pick");
const computerPickDisplay = document.querySelector("#computer-pick");
const resultDisplay = document.querySelector("#result");

let playerScore = 0;
let computerScore = 0;

function playRound(playerChoice) {
  const choiceNames = Object.keys(choices);
  const computerChoice = choiceNames[Math.floor(Math.random() * choiceNames.length)];

  playerPickDisplay.textContent = choices[playerChoice].icon;
  computerPickDisplay.textContent = choices[computerChoice].icon;

  if (playerChoice === computerChoice) {
    resultDisplay.textContent = "It's a tie!";
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "paper" && computerChoice === "rock") ||
    (playerChoice === "scissors" && computerChoice === "paper")
  ) {
    playerScore += 1;
    resultDisplay.textContent = "You win!";
  } else {
    computerScore += 1;
    resultDisplay.textContent = "Computer wins!";
  }

  playerScoreDisplay.textContent = playerScore;
  computerScoreDisplay.textContent = computerScore;
}

document.querySelectorAll(".choice").forEach((button) => {
  button.addEventListener("click", () => playRound(button.dataset.choice));
});

document.querySelector("#reset").addEventListener("click", () => {
  playerScore = 0;
  computerScore = 0;
  playerScoreDisplay.textContent = playerScore;
  computerScoreDisplay.textContent = computerScore;
  playerPickDisplay.textContent = choices.rock.icon;
  computerPickDisplay.textContent = choices.rock.icon;
  resultDisplay.textContent = "Make your move!";
});

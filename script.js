// Available choices
const choices = ["rock", "paper", "scissors"];

// This function runs when a button is clicked
function result() {
  // Get the player's choice from the clicked button's ID
  const playerChoice = event.target.id;

  // Randomly select the computer's choice
  const computerChoice = choices[Math.floor(Math.random() * choices.length)];

  // Determine the result
  let resultMessage = "";

  if (playerChoice === computerChoice) {
    resultMessage = "It's a tie!";
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "paper" && computerChoice === "rock") ||
    (playerChoice === "scissors" && computerChoice === "paper")
  ) {
    resultMessage = "You win!";
  } else {
    resultMessage = "Computer wins!";
  }

  // Show result
  alert(`You chose: ${playerChoice}\nComputer chose: ${computerChoice}\n${resultMessage}`);
}

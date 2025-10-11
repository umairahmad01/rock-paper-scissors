function getComputerChoice() {
  let numbers = Math.random() * 10;
  if (numbers < 3 && numbers >0) {
    return "Rock";
  }
  else if (numbers < 6 && numbers >= 3) {
    return "Paper";
  }
  else {
    return "Scissors";
  }
}

function getHumanChoice() {
  const humanChoice = prompt("Pick either Rock, Paper or Scissors :");
  return humanChoice;
}

let humanScore = 0;
let computerScore =0;
function playround(humanChoice,computerChoice){
  if (humanChoice === computerChoice) {
    return "Tie , try agiain!";
  }
  else if (humanChoice == "Rock" && computerChoice === "Scissors") {
    console.log("You win! Rock beats Scissors");
    return console.log(`Your score is ${++humanScore} and computer score is ${computerScore}.`); 
  }
  else if (humanChoice == "Rock" && computerChoice === "Paper") {
    console.log( "You lose! Paper beats Rock");
    return console.log(`Your score is ${humanScore} and computer score is ${++computerScore}.`); 
  }

  else if (humanChoice == "Scissors" && computerChoice === "Rock") {
    console.log("You lose! Rock beats Scissors");
    return console.log(`Your score is ${humanScore} and computer score is ${++computerScore}.`); 
  }
  else if (humanChoice == "Scissors" && computerChoice === "Paper") {
    console.log("You win! Scissors beats Paper");
    return console.log(`Your score is ${++humanScore} and computer score is ${computerScore}.`); 
  }
  else if (humanChoice == "Paper" && computerChoice === "Rock") {
    console.log("You win! Paper beats Rock");
    return console.log(`Your score is ${++humanScore} and computer score is ${computerScore}.`); 
  }
  else {
    console.log("You lose! Scissors beats Paper");
    return console.log(`Your score is ${humanScore} and computer score is ${++computerScore}.`); 
  }
}
let totalHuman = 0;
let totalComputer = 0;
for (let i = 0; i < 5;i++){
  playround(getHumanChoice(),getComputerChoice());
  totalHuman += humanScore;
  totalComputer += computerScore;
}
if (totalHuman > totalComputer) {
  console.log("You win the game!");
}
else {
  console.log("You Lose the game!");
}

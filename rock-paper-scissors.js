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

let humanScore = 0;
let computerScore =0;
function playround(humanChoice,computerChoice){
  if (humanChoice === computerChoice) {
    return "try again!";
  }
  else if (humanChoice == "Rock" && computerChoice === "Scissors") {
    ++humanScore;
    return "win"; 
  }
  else if (humanChoice == "Rock" && computerChoice === "Paper") {
    ++computerScore; 
    return "lose";  
  }

  else if (humanChoice == "Scissors" && computerChoice === "Rock") {
    ++computerScore; 
    return "lose"; 
  }
  else if (humanChoice == "Scissors" && computerChoice === "Paper") {
    ++humanScore;
    return "win"; 
  }
  else if (humanChoice == "Paper" && computerChoice === "Rock") {
    ++humanScore;
    return "win"; 
  }
  else {
    ++computerScore; 
    return "lose"; 
  }
}
let circle = document.querySelector("body");
let div = document.createElement("div");
let container = document.querySelector(".rock");
container.addEventListener("click",() => {
  const result = playround("Rock",getComputerChoice());
  if (result == "try again!") return div.textContent = "Tie ,Try again";
  if ( result == "win") {
    div.textContent = `You Win! User Score: ${humanScore}  Computer Score: ${computerScore}`;
  }
  else {
    div.textContent = `You Lose! User Score: ${humanScore}  Computer Score: ${computerScore}`;
  }

});

let container2 = document.querySelector(".paper");
container2.addEventListener("click",() => {
  const result = playround("Paper",getComputerChoice());
  if (result == "try again!") return div.textContent = "Tie ,Try again";
  if ( result == "win") {
    div.textContent = `You Win! User Score: ${humanScore}  Computer Score: ${computerScore}`;
  }
  else {
    div.textContent = `You Lose! User Score: ${humanScore}  Computer Score: ${computerScore}`;
  }
});

let container3 = document.querySelector(".scissors");
container3.addEventListener("click",() => {
  const result = playround("Scissors",getComputerChoice());
  if (result == "try again!") return div.textContent = "Tie ,Try again";
  if ( result == "win") {
    div.textContent = `You Win! User Score: ${humanScore}  Computer Score: ${computerScore}`;
  }
  else {
    div.textContent = `You Lose! User Score: ${humanScore}  Computer Score: ${computerScore}`;
  }
});
circle.appendChild(div);

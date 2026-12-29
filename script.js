

function runGame()
{
    console.log("Starting game");

    console.log("\tLog: Configuring Initial Scores");
    humanScore = 0;
    computerScore = 0;

    console.log("\tLog: Getting Choices");
    playerChoice = getHumanChoice();
    computerChoice = getComputerChoice();

    
}

function getComputerChoice() {

    number = Math.floor(Math.random() * 3) + 1;
    choice = ""

    switch(number) {
        case 1:
            choice = 'rock';
            break;

        case 2:
            choice = 'paper';
            break;

        case 3:
            choice = 'scissors';
            break;

        default:
            choice = null;
    }

    return choice;
}

function getHumanChoice() {
    choice = prompt("Enter Rock, Paper, or Scissors");
    choice = choice.toLowerCase();
    
    console.log(choice);

    // Validates Input
    if(['rock', 'paper', 'scissors'].includes(choice)) {
        return choice;
    }
    else {
        console.log("Invalid Input. Randomly selecting a choice for you.");
        return getComputerChoice();
    }

    
}

runGame();
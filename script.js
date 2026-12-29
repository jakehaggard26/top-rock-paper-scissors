

function runGame()
{
    console.log("Booting up game");

    console.log("\tLog: Configuring Number of Rounds");
    const numRounds = 5;

    console.log("\tLog: Configuring Initial Scores");
    let humanScore = 0;
    let computerScore = 0;

    let scores = playGame(numRounds, humanScore, computerScore);
    
    humanScore = scores[0];
    computerScore = scores[1];

    if(humanScore > computerScore) {
        console.log(`\tLog: Player wins ${humanScore} to ${computerScore}`);
    }
    else if(computerScore > humanScore) {
        console.log(`\tLog: Computer wins ${computerScore} to ${humanScore}`);
    }
    else {
        console.log(`\tLog: Draw ${humanScore} to ${computerScore}`);
    }
}

function playGame(numRounds, humanScore, computerScore) {

    console.log("\tLog: Starting the game");
    for(let i = 0; i < numRounds; i++) {
        console.log(`\tLog: Round ${i+1}`);

        console.log("\tLog: Getting Choices");
        let humanChoice = getHumanChoice();
        let computerChoice = getComputerChoice();


        console.log("\tLog:" + humanChoice + " (Player) vs " + computerChoice + " (Computer)");
        let winner = playRound(humanChoice, computerChoice);
        console.log("\tLog: Winner: " + winner);

        console.log('\tLog: Updating Score')
        if(winner == 'human') {
            humanScore++;
        }
        else if(winner == 'computer') {
            computerScore++;
        }
        else {
            // tie
        }
        console.log(`\tLog: Current Score\n\t\tPlayer: ${humanScore}\n\t\tComputer: ${computerScore}`)
    }

    return [humanScore, computerScore]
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

    // Validates Input
    if(['rock', 'paper', 'scissors'].includes(choice)) {
        return choice;
    }
    else {
        console.log("Invalid Input. Randomly selecting a choice for you.");
        return getComputerChoice();
    }

    
}

function playRound(humanChoice, computerChoice) {

    result = '';
    switch(true) {
        // Rock beats Scissors
        case humanChoice == 'rock' && computerChoice == 'scissors':
            result = 'human';
            break;
        case computerChoice == 'rock' && humanChoice == 'scissors':
            result = 'computer';
            break;
            
        // Paper beats Rock
        case humanChoice == 'paper' && computerChoice == 'rock':
            result = 'human';
            break;
        case computerChoice == 'paper' && humanChoice == 'rock':
            result = 'computer';
            break;

        // Scissors beats Paper
        case humanChoice == 'scissors' && computerChoice == 'paper':
            result = 'human';
            break;
        case computerChoice == 'scissors' && humanChoice == 'paper':
            result = 'computer';
            break;

        // Tie
        default:
            result = 'tie';
    }

    return result
}

runGame();
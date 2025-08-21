const stoneHand = document.getElementById('rock');
const paperHand = document.getElementById('paper');
const scissorHand = document.getElementById('scissors');

const resultEl = document.querySelector('.result');
const yourScoreEl = document.querySelector('.your-score span');
const machineScoreEl = document.querySelector('.machine-score span');

let yourScore = 0;
let machineScore = 0;

const GAME_OPTIONS = {
   ROCK: 'rock',
   PAPER: 'paper',
   SCISSORS: 'scissors' 
}

const emojis = {
  rock: "✊",
  paper: "✋",
  scissors: "✌️"
};

stoneHand.addEventListener('click', () => game('rock'));
paperHand.addEventListener('click', () => game('paper'));
scissorHand.addEventListener('click', () => game('scissors'));

function game(choosePlayer) {
    const options = [GAME_OPTIONS.ROCK, GAME_OPTIONS.PAPER, GAME_OPTIONS.SCISSORS];
    const chooseBot = options[Math.floor(Math.random() * 3)];

    let result = '';

    if (choosePlayer === chooseBot) {
        result = 'Empate!';
        resultEl.style.color = 'orange'
    } else if (
        (choosePlayer === GAME_OPTIONS.ROCK && chooseBot === GAME_OPTIONS.SCISSORS) ||
        (choosePlayer === GAME_OPTIONS.PAPER && chooseBot === GAME_OPTIONS.ROCK) ||
        (choosePlayer === GAME_OPTIONS.SCISSORS && chooseBot === GAME_OPTIONS.PAPER )
    ) {
        result = 'Você ganhou!';
        yourScore++;
        resultEl.style.color = 'blue';
    } else {
        result = 'Você perdeu!';
        machineScore++;
        resultEl.style.color = 'red'
    }
    resultEl.textContent =
        `Você: ${emojis[choosePlayer]}  |  Bot: ${emojis[chooseBot]} \n${result}`;

    yourScoreEl.textContent = yourScore;
    machineScoreEl.textContent = machineScore;
}

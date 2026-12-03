const form = document.getElementById("guess-form");
const input = document.getElementById("guess-input");
const guessButton = document.getElementById("guess-button");
const resetButton = document.getElementById("reset-button");
const attemptsDisplay = document.getElementById("attempts");
const bestDisplay = document.getElementById("best-result");
const prizeStatus = document.getElementById("prize-status");
const statusIcon = document.getElementById("status-icon");
const statusTitle = document.getElementById("status-title");
const statusMessage = document.getElementById("status-message");

const celebration = document.getElementById("celebration");
const celebrationTitle = document.getElementById("celebration-title");
const celebrationMessage = document.getElementById("celebration-message");
const celebrationEyebrow = document.getElementById("celebration-eyebrow");
const goldPrize = document.getElementById("gold-prize");

let secretNumber;
let attempts;
let bestResult = null;
let gameOver;

function startGame() {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  gameOver = false;

  attemptsDisplay.textContent = attempts;
  bestDisplay.textContent = bestResult === null ? "—" : bestResult;
  prizeStatus.textContent = "Locked";
  statusIcon.textContent = "?";
  statusTitle.textContent = "Ready when you are!";
  statusMessage.textContent = "Enter a number and I'll tell you if it's higher or lower.";
  input.value = "";
  input.disabled = false;
  guessButton.disabled = false;
  guessButton.textContent = "Guess it →";
  celebration.classList.add("hidden");
  goldPrize.classList.add("hidden");
  input.focus();
}

function showCelebration() {
  const perfectGuess = attempts === 1;

  celebrationEyebrow.textContent = perfectGuess ? "INCREDIBLE! PERFECT GUESS!" : "YOU DID IT!";
  celebrationTitle.textContent = perfectGuess ? "LEGENDARY!" : "Amazing guess!";
  celebrationMessage.textContent = perfectGuess
    ? `You found ${secretNumber} in just one guess. That's a perfect start!`
    : `You found ${secretNumber} in ${attempts} ${attempts === 1 ? "guess" : "guesses"}. Keep that brain sharp!`;

  if (perfectGuess) {
    goldPrize.classList.remove("hidden");
    prizeStatus.textContent = "Gold ★";
  } else {
    goldPrize.classList.add("hidden");
    prizeStatus.textContent = "Won!";
  }

  celebration.classList.remove("hidden");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (gameOver) return;

  const guess = Number(input.value);

  if (!Number.isInteger(guess) || guess < 1 || guess > 100) {
    statusIcon.textContent = "!";
    statusTitle.textContent = "Check your number";
    statusMessage.textContent = "Please enter a whole number from 1 to 100.";
    input.focus();
    return;
  }

  attempts++;
  attemptsDisplay.textContent = attempts;

  if (guess === secretNumber) {
    gameOver = true;
    input.disabled = true;
    guessButton.disabled = true;
    statusIcon.textContent = "✓";
    statusTitle.textContent = "Correct! You found it!";
    statusMessage.textContent = `The secret number was ${secretNumber}.`;
    if (bestResult === null || attempts < bestResult) {
      bestResult = attempts;
      bestDisplay.textContent = bestResult;
    }
    showCelebration();
  } else if (guess < secretNumber) {
    statusIcon.textContent = "↑";
    statusTitle.textContent = "Go higher!";
    statusMessage.textContent = "Your guess is too low. Try a bigger number.";
    input.select();
  } else {
    statusIcon.textContent = "↓";
    statusTitle.textContent = "Go lower!";
    statusMessage.textContent = "Your guess is too high. Try a smaller number.";
    input.select();
  }
});

resetButton.addEventListener("click", startGame);
document.getElementById("play-again-button").addEventListener("click", startGame);
document.getElementById("close-celebration").addEventListener("click", () => {
  celebration.classList.add("hidden");
});
celebration.addEventListener("click", (event) => {
  if (event.target === celebration) celebration.classList.add("hidden");
});

startGame();

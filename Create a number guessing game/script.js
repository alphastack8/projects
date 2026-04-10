let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

const guessInput = document.getElementById('guessInput');
const guessBtn = document.getElementById('guessBtn');
const message = document.getElementById('message');
const attemptsDisplay = document.getElementById('attempts');
const resetBtn = document.getElementById('resetBtn');

function checkGuess() {
    const userGuess = Number(guessInput.value);
    
    if (!userGuess || userGuess < 1 || userGuess > 100) {
        message.innerText = "Please enter a number between 1-100!";
        return;
    }

    attempts++;
    attemptsDisplay.innerText = attempts;

    if (userGuess === randomNumber) {
        message.innerText = `🎉 Correct! It was ${randomNumber}`;
        message.style.color = "#55efc4";
        endGame();
    } else if (userGuess > randomNumber) {
        message.innerText = "Too high! Try a lower number.";
        message.style.color = "#ff7675";
    } else {
        message.innerText = "Too low! Try a higher number.";
        message.style.color = "#74b9ff";
    }

    guessInput.value = "";
    guessInput.focus();
}

function endGame() {
    guessBtn.classList.add('hidden');
    guessInput.classList.add('hidden');
    resetBtn.classList.remove('hidden');
}

function resetGame() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    attemptsDisplay.innerText = attempts;
    message.innerText = "Good luck!";
    message.style.color = "white";
    guessBtn.classList.remove('hidden');
    guessInput.classList.remove('hidden');
    resetBtn.classList.add('hidden');
    guessInput.value = "";
}

guessBtn.addEventListener('click', checkGuess);
resetBtn.addEventListener('click', resetGame);

// Allow pressing "Enter" to guess
guessInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') checkGuess();
});
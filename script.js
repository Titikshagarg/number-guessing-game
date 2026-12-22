const input = document.getElementById("guessInput");
const button = document.getElementById("guessButton");
const message = document.getElementById("message");
const guesses = document.getElementById("history");
const hearts = document.getElementById("hearts");
const count = document.getElementById("count");

let secret, attempts, low, high;
let round = 0;
let finished = false;

function showAttempts() {
    hearts.textContent = "♥".repeat(attempts)
        + "♡".repeat(7 - attempts);

    if (attempts == 1) {
        count.textContent = "1 guess left";
    } else {
        count.textContent = attempts + " guesses left";
    }
}

function startGame() {
    secret = Math.floor(Math.random() * 100) + 1;
    attempts = 7;
    low = 1;
    high = 100;
    finished = false;
    round++;

    document.getElementById("round").textContent =
        "ROUND " + String(round).padStart(2, "0");

    guesses.textContent = "—";
    message.textContent = "Can you find it in 7 guesses?";
    button.textContent = "Guess →";

    input.hidden = false;
    input.value = "";

    showAttempts();
}

function endGame(text) {
    finished = true;
    message.textContent = text;
    input.hidden = true;
    button.textContent = "Play again ↻";
}

function checkGuess(event) {
    event.preventDefault();

    if (finished) {
        startGame();
        return;
    }

    let text = input.value.trim();
    let guess = Number(text);

    input.value = "";
    input.focus();

    if (!/^[+-]?\d+$/.test(text) || guess < 1 || guess > 100) {
        message.textContent = "Enter a whole number from 1 to 100.";
        return;
    }

    if (attempts == 7) {
        guesses.textContent = "";
    }

    attempts--;
    showAttempts();

    let entry = document.createElement("b");
    guesses.appendChild(entry);

    if (guess == secret) {
        entry.textContent = guess + " ✓";

        let used = 7 - attempts;

        if (used == 1) {
            endGame("You got it! " + secret + " in 1 guess!");
        } else {
            endGame("You got it! " + secret + " in " + used + " guesses!");
        }

        return;
    }

    let hint;

    if (guess < secret) {
        entry.textContent = guess + " ↑";
        low = Math.max(low, guess + 1);
        hint = "Too low! Try ";
    } else {
        entry.textContent = guess + " ↓";
        high = Math.min(high, guess - 1);
        hint = "Too high! Try ";
    }

    if (attempts == 0) {
        endGame("Out of guesses! My number was " + secret + ".");
    } else if (low == high) {
        message.textContent = hint + low + ".";
    } else {
        message.textContent = hint + low + " to " + high + ".";
    }
}

document.getElementById("restart").onclick = startGame;
document.getElementById("guessForm").onsubmit = checkGuess;

startGame();

// Background

function drawSky() {
    const canvas = document.getElementById("sky");
    const ctx = canvas.getContext("2d");

    const w = Math.ceil(innerWidth / 4);
    const h = Math.ceil(innerHeight / 4);

    canvas.width = w;
    canvas.height = h;

    function paint(x, y, width, height, color) {
        ctx.fillStyle = color;
        ctx.fillRect(Math.floor(x), Math.floor(y), width, height);
    }

    const sky = ctx.createLinearGradient(0, 0, 0, h);

    sky.addColorStop(0, "#ab9aef");
    sky.addColorStop(0.5, "#ffaacd");
    sky.addColorStop(1, "#ffe2af");

    paint(0, 0, w, h, sky);

    // Stars

    for (let i = 0; i < 80; i++) {
        let x = (i * 139.73) % w;
        let y = (i * i * 17.6) % (h * 0.66);

        paint(x, y, 1, 1, "white");

        if (i % 5 == 0) {
            paint(x - 1, y, 3, 1, "white");
            paint(x, y - 2, 1, 5, "white");
        }
    }

    // Sun

    for (let y = -17; y <= 17; y++) {
        let r = Math.round(Math.sqrt(305 - y * y));

        paint(w * 0.82 - r, h * 0.32 + y, r * 2, 1, "#fff6c3");
    }

    // Clouds

    function cloud(x, y) {
        paint(x - 21, y, 42, 3, "#ffeedf");
        paint(x - 16, y - 3, 29, 3, "#ffeedf");
        paint(x - 11, y - 6, 20, 3, "#ffeedf");
        paint(x - 8, y - 9, 10, 3, "#ffeedf");
        paint(x - 5, y - 11, 6, 3, "#ffeedf");
        paint(x - 15, y + 3, 38, 1, "#ffd5df");
    }

    cloud(w * 0.09, h * 0.21);
    cloud(w * 0.21, h * 0.49);
    cloud(w * 0.88, h * 0.41);
    cloud(w * 0.67, h * 0.16);
    cloud(w * 0.01, h * 0.58);

    // Trees

    function tree(x, y, color) {
        let size = 4 + Math.floor(9 * (1 + Math.cos(x * 8)));

        for (let row = 0; row < size; row++) {
            let r = Math.floor(row / 4);

            paint(x - r, y - size + row + 2, 2 * r + 1, 1, color);
        }
    }

    // Mountains

    let colors = [
        "#d699d5",
        "#af80c9",
        "#8363ac",
        "#594487"
    ];

    for (let i = 0; i < colors.length; i++) {

        for (let x = 0; x < w; x++) {

            let y = h * (0.67 + i * 0.095)
                + 7 * Math.sin(x / 20 + i * 3)
                + 4 * Math.sin(x / 11 + i)
                + 2 * Math.sin(x / 5);

            paint(x, y, 1, h, colors[i]);

            if (i >= 2 && x % 9 == 0) {
                tree(x, y, colors[i]);
            }
        }
    }
}

drawSky();

window.onresize = drawSky;

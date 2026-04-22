const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);
const DIFF = PARAMS.get("diff");

let SWORDS = [];
let maxTrials = 0;
let scorePerPresent = 0;
let scorePerCorrect = 0;
let totalScore = 0;

if (DIFF === 'Easy') {
    SWORDS = [
        "ABOUT", "AFTER", "AGAIN", "BELOW", "COULD",
        "EVERY", "FIRST", "FOUND", "GREAT", "HOUSE",
        "LARGE", "LEARN", "NEVER", "OTHER", "PLACE",
        "PLANT", "POINT", "RIGHT", "SMALL", "SOUND",
        "SPELL", "STILL", "STUDY", "THEIR", "THERE",
        "THESE", "THING", "THINK", "THREE", "WATER",
        "WHERE", "WHICH", "WORLD", "WOULD", "WRITE",
        "HAPPY", "LIGHT", "MONEY", "NIGHT", "POWER",
        "QUICK", "SWEET", "TABLE", "UNDER", "YOUNG"
    ];
    maxTrials = 9;
    scorePerPresent = 100;
    scorePerCorrect = 200;
} else if (DIFF === 'Medium') {
    SWORDS = [
        "BRAVE", "CHAIR", "CLOUD", "CRISP", "DAIRY",
        "DELTA", "FAITH", "FOCUS", "FRUIT", "GLASS",
        "GRACE", "GUIDE", "HONEY", "INDEX", "JOYED",
        "JUMPS", "KNIFE", "LEMON", "MAGIC", "MIGHT",
        "NOBLE", "OCEAN", "PAINT", "PEARL", "PLUMB",
        "PRIDE", "QUEST", "RIVER", "ROAST", "SCALE",
        "SHELF", "SCOPE", "SHORE", "SLICE", "SMILE",
        "SOLAR", "SPEED", "STONE", "SUGAR", "TIGER",
        "TRUTH", "UNITY", "VALUE", "VENUE", "VIDEO",
        "VISIT", "WISER", "ZEBRA", "BLINK", "FROST"
    ];
    maxTrials = 6;
    scorePerPresent = 200;
    scorePerCorrect = 400;
} else {
    SWORDS = [
        "ABYSS", "AMPLY", "AMISS", "AXIOM", "AZURE",
        "BEEPY", "BLUFF", "COCOA", "CRYPT", "DRYLY",
        "EERIE", "ENVOY", "FEIGN", "FUZZY", "GLYPH",
        "GAUNT", "HYENA", "ITCHY", "JOKER", "JUDGE",
        "KAYAK", "KHAKI", "KNEAD", "LYMPH", "MUMMY",
        "NYMPH", "OXIDE", "PHLOX", "PIXIE", "QUART",
        "QUIRK", "QUOTA", "RHYME", "SNAFU", "SPOOL",
        "STIFF", "THYME", "TOPAZ", "UNZIP", "VIVID",
        "VODKA", "WALTZ", "WHISK", "XYLEM", "YACHT"
    ];
    maxTrials = 3;
    scorePerPresent = 300;
    scorePerCorrect = 600;
}

const FWORD = SWORDS[Math.floor(Math.random() * SWORDS.length)];
let trial = 0;

function showInlineAlert(message) {
    const alertEl = document.getElementById("alertMessage");
    if (!alertEl) return;
    alertEl.textContent = message;
    alertEl.style.opacity = "1";
}

function finalizeGame() {
    let username = localStorage.getItem("username") || "Guest";
    let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];

    leaderboard.push({ name: username, score: totalScore });
    localStorage.setItem("leaderboard", JSON.stringify(leaderboard));

    setTimeout(() => {
        window.location.href = "leaderboard.html";
    }, 2500);
}

function checkGuess() {
    const guessInput = document.getElementById("guess");
    const guess = guessInput.value.toUpperCase();
    const grid = document.getElementById("grid");

    if (guess.length !== 5) {
        showInlineAlert("Please enter a 5-letter word");
        return;
    }

    let tempWordArr = FWORD.split("");
    let result = new Array(5).fill("absent");

    for (let i = 0; i < 5; i++) {
        if (guess[i] === tempWordArr[i]) {
            result[i] = "correct";
            tempWordArr[i] = null;
            totalScore += scorePerCorrect;
        }
    }

    for (let i = 0; i < 5; i++) {
        if (result[i] === "correct") continue;
        let index = tempWordArr.indexOf(guess[i]);
        if (index !== -1) {
            result[i] = "present";
            tempWordArr[index] = null;
            totalScore += scorePerPresent;
        }
    }

    for (let i = 0; i < 5; i++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.textContent = guess[i];
        cell.classList.add(result[i]);
        grid.appendChild(cell);
    }

    trial++;
    if (document.getElementById("triesText")) {
        document.getElementById("triesText").textContent = "Tries left: " + (maxTrials - trial);
    }

    if (guess === FWORD) {
        showInlineAlert("YOU GOT IT! Final Score: " + totalScore);
        finalizeGame();
        return;
    }

    if (trial === maxTrials) {
        showInlineAlert("Game Over! The word was " + FWORD + ". Score: " + totalScore);
        finalizeGame();
    }

    guessInput.value = "";
}

document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        e.preventDefault();
        checkGuess();
    }
});
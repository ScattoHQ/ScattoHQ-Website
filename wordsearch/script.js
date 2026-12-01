
const gridElement = document.getElementById("grid");
const wordListElement = document.getElementById("word-list");
const difficulty = document.getElementById("difficulty");
const category = document.getElementById("category");
const assistToggle = document.getElementById("assist");
const newPuzzleBtn = document.getElementById("new-game");
const timerDisplay = document.getElementById("timer");
const bestDisplay = document.getElementById("best-time");
const progressDisplay = document.getElementById("progress");
const counterDisplay = document.getElementById("counter");
const messageDisplay = document.getElementById("message");

// Create Start / Stop button
const startBtn = document.createElement("button");
startBtn.id = "start-btn";
startBtn.className = "new-button";
startBtn.textContent = "Start";
newPuzzleBtn.before(startBtn);

// WORD BANKS
const wordBanks = {
    countries: [
        "ARGENTINA", "AUSTRALIA", "AUSTRIA", "BELGIUM",
        "BRAZIL", "CANADA", "CHILE", "CHINA", "CROATIA",
        "DENMARK", "EGYPT", "FINLAND", "FRANCE", "GERMANY",
        "GREECE", "ICELAND", "INDIA", "IRELAND", "ITALY",
        "JAPAN", "KENYA", "MEXICO", "MOROCCO", "NEPAL",
        "NORWAY", "PAKISTAN", "POLAND", "PORTUGAL", "SPAIN",
        "SWEDEN", "THAILAND", "TURKEY", "UKRAINE", "URUGUAY"
    ],

    food: [
        "APPLE", "BANANA", "ORANGE", "GRAPE", "CHERRY",
        "PEACH", "MANGO", "PAPAYA", "LEMON", "MELON",
        "PIZZA", "BURGER", "PASTA", "NOODLE", "CHEESE",
        "BREAD", "COOKIE", "BISCUIT", "PANCAKE", "WAFFLE",
        "CARROT", "POTATO", "TOMATO", "ONION", "PEPPER",
        "SUSHI", "TACO", "BURRITO", "CUPCAKE", "POPCORN",
        "CHOCOLATE", "STRAWBERRY", "PINEAPPLE", "WATERMELON"
    ],

    christmas: [
        "SANTA", "REINDEER", "RUDOLPH", "ELF", "ELVES",
        "SLEIGH", "SNOWMAN", "SNOWBALL", "SNOWFLAKE",
        "TINSEL", "GARLAND", "WREATH", "STOCKING",
        "PRESENT", "GIFT", "RIBBON", "BAUBLE", "LIGHTS",
        "CANDLE", "CHIMNEY", "FROST", "WINTER", "ANGEL",
        "STAR", "BELLS", "CAROLS", "MISTLETOE", "HOLLY",
        "PUDDING", "TURKEY", "GINGERBREAD", "NORTHPOLE",
        "DECEMBER", "FESTIVE", "TOBOGGAN", "SNOWY"
    ],

    halloween: [
        "PUMPKIN", "GHOST", "WITCH", "WIZARD", "VAMPIRE",
        "MONSTER", "ZOMBIE", "SKELETON", "SPIDER", "COBWEB",
        "BROOM", "CAULDRON", "CANDY", "COSTUME", "MASK",
        "HAUNTED", "SPOOKY", "CREEPY", "BAT", "RAVEN",
        "BLACKCAT", "MOONLIGHT", "POTION", "MAGIC",
        "TRICK", "TREAT", "CANDLE", "MUMMY", "WEREWOLF",
        "GRAVEYARD", "MIDNIGHT", "HOWL", "SHADOW"
    ],

    easter: [
        "EASTER", "BUNNY", "RABBIT", "CHOCOLATE",
        "EGG", "EGGS", "NEST", "CHICK", "LAMB",
        "SPRING", "DAFFODIL", "TULIP", "BLOSSOM",
        "FLOWER", "BASKET", "CARROT", "PASTEL",
        "JELLYBEAN", "HUNT", "DECORATE", "CROSS",
        "SUNSHINE", "GARDEN", "DUCKLING", "COTTONTAIL"
    ],

    animals: [
        "TIGER", "ZEBRA", "MONKEY", "DOLPHIN", "PENGUIN",
        "ELEPHANT", "GIRAFFE", "LEOPARD", "CHEETAH",
        "KANGAROO", "KOALA", "PANDA", "GORILLA",
        "HAMSTER", "RABBIT", "SQUIRREL", "FOX", "WOLF",
        "BEAR", "OTTER", "BADGER", "EAGLE", "FALCON",
        "PARROT", "TURTLE", "OCTOPUS", "SHARK", "WHALE",
        "SEAHORSE", "CROCODILE", "FLAMINGO", "HEDGEHOG"
    ],

    nature: [
        "FOREST", "RIVER", "OCEAN", "MOUNTAIN", "DESERT",
        "WATERFALL", "VOLCANO", "GLACIER", "MEADOW",
        "FLOWER", "GARDEN", "SUNSHINE", "RAINFALL",
        "THUNDER", "LIGHTNING", "RAINBOW", "BREEZE",
        "CLOUD", "STORM", "SUNSET", "SUNRISE",
        "LEAF", "BRANCH", "ROOT", "MOSS", "FERN",
        "JUNGLE", "ISLAND", "CANYON", "VALLEY"
    ],

    sport: [
        "FOOTBALL", "TENNIS", "CRICKET", "RUGBY",
        "HOCKEY", "GOLF", "BOXING", "CYCLING",
        "SWIMMING", "RUNNING", "BASKETBALL",
        "VOLLEYBALL", "BADMINTON", "SKATING",
        "SURFING", "KARATE", "JUDO", "ARCHERY",
        "ATHLETE", "GOALKEEPER", "REFEREE",
        "STADIUM", "MEDAL", "TROPHY", "CHAMPION",
        "RACKET", "WHISTLE", "TEAM", "COACH"
    ],

    gaming: [
        "GAMING", "PLAYER", "CONSOLE", "KEYBOARD",
        "MOUSE", "CONTROLLER", "ARCADE", "LEVEL",
        "MISSION", "QUEST", "POWERS", "SCORE",
        "VICTORY", "GAMERTAG", "PIXEL", "SERVER",
        "ONLINE", "RACING", "PUZZLE", "SANDBOX",
        "FORTNITE", "MINECRAFT", "ROCKET", "KART",
        "ADVENTURE", "TREASURE", "DUNGEON",
        "BOSS", "COINS", "SKIN"
    ],

    music: [
        "GUITAR", "PIANO", "DRUMS", "MUSIC", "SINGER",
        "MELODY", "RHYTHM", "CHORUS", "LYRICS",
        "CONCERT", "FESTIVAL", "ALBUM", "RECORD",
        "VINYL", "HEADPHONES", "SPEAKER", "MICROPHONE",
        "KEYBOARD", "TRUMPET", "VIOLIN", "CELLO",
        "FLUTE", "SAXOPHONE", "BASS", "DJ",
        "DANCE", "POP", "JAZZ", "ROCK", "CLASSICAL"
    ],

    science: [
        "PLANET", "GALAXY", "COMET", "ROCKET", "STAR",
        "ATOM", "ENERGY", "GRAVITY", "MOLECULE",
        "ELECTRON", "NEUTRON", "PROTON", "MAGNET",
        "SCIENCE", "BIOLOGY", "CHEMISTRY", "PHYSICS",
        "TELESCOPE", "MICROSCOPE", "LABORATORY",
        "EXPERIMENT", "ELEMENT", "OXYGEN", "CARBON",
        "HYDROGEN", "EVOLUTION", "CELL", "ORBIT",
        "SATELLITE", "ASTRONAUT"
    ],

    geography: [
        "CONTINENT", "COUNTRY", "CAPITAL", "BORDER",
        "ISLAND", "PENINSULA", "MOUNTAIN", "VALLEY",
        "RIVER", "OCEAN", "DESERT", "FOREST",
        "VOLCANO", "GLACIER", "EQUATOR", "HEMISPHERE",
        "LATITUDE", "LONGITUDE", "MAP", "ATLAS",
        "COMPASS", "NORTH", "SOUTH", "EAST", "WEST",
        "COAST", "HARBOR", "CANYON", "WATERFALL"
    ]
};

// Mixed category combines all the other categories
wordBanks.mixed = [
    ...new Set(Object.values(wordBanks).flat())
];

// DIFFICULTY SETTINGS
const modes = {
    easy: {
        size: 8,
        wordCount: 5,
        directions: [[0, 1], [1, 0]]
    },
    medium: {
        size: 10,
        wordCount: 6,
        directions: [[0, 1], [1, 0], [1, 1], [-1, 1]]
    },
    hard: {
        size: 12,
        wordCount: 8,
        directions: [
            [0, 1], [0, -1], [1, 0], [-1, 0],
            [1, 1], [-1, -1], [1, -1], [-1, 1]
        ]
    }
};

let grid = [];
let placedWords = [];
let foundWords = [];
let selectedCells = [];

let gameStarted = false;
let timerInterval = null;
let seconds = 0;

let selecting = false;
let selectionStart = null;

// SHUFFLE
function shuffle(array) {
    return [...array].sort(() => Math.random() - 0.5);
}

// TIMER
function formatTime(time) {
    const minutes = Math.floor(time / 60);
    const secs = time % 60;

    return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function startTimer() {
    if (timerInterval) return;

    timerInterval = setInterval(() => {
        seconds++;
        timerDisplay.textContent = formatTime(seconds);
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function resetTimer() {
    stopTimer();
    seconds = 0;
    timerDisplay.textContent = "00:00";
}

// PERSONAL BEST
function getBestTime() {
    return Number(
        localStorage.getItem(
            `scattohq-best-${category.value}-${difficulty.value}`
        )
    ) || null;
}

function updateBestDisplay() {
    const best = getBestTime();

    bestDisplay.textContent = best
        ? formatTime(best)
        : "--:--";
}

function saveBestTime() {
    const best = getBestTime();

    if (!best || seconds < best) {
        localStorage.setItem(
            `scattohq-best-${category.value}-${difficulty.value}`,
            seconds
        );

        updateBestDisplay();
    }
}

// CREATE GRID
function createGrid() {
    const mode = modes[difficulty.value];

    gameStarted = false;
    selecting = false;
    selectionStart = null;

    resetTimer();

    startBtn.textContent = "Start";
    startBtn.disabled = false;

    grid = Array.from(
        { length: mode.size },
        () => Array(mode.size).fill("")
    );

    placedWords = [];
    foundWords = [];
    selectedCells = [];

    const selectedBank = wordBanks[category.value];

    const availableWords = shuffle(
        selectedBank.filter(word =>
            word.length >= 3 && word.length <= mode.size
        )
    );

    for (const word of availableWords) {
        if (placedWords.length >= mode.wordCount) break;

        if (placeWord(word, mode)) {
            placedWords.push(word);
        }
    }

    fillEmptyCells();
    renderGrid();
    renderWords();
    updateProgress();
    updateBestDisplay();

    messageDisplay.textContent = "Press Start when you're ready!";
}

// PLACE WORD
function placeWord(word, mode) {
    const size = mode.size;

    for (let attempt = 0; attempt < 1000; attempt++) {
        const [rowDirection, colDirection] =
            mode.directions[
                Math.floor(Math.random() * mode.directions.length)
            ];

        const row = Math.floor(Math.random() * size);
        const col = Math.floor(Math.random() * size);

        const endRow = row + rowDirection * (word.length - 1);
        const endCol = col + colDirection * (word.length - 1);

        if (
            endRow < 0 || endRow >= size ||
            endCol < 0 || endCol >= size
        ) continue;

        let canPlace = true;

        for (let i = 0; i < word.length; i++) {
            const r = row + rowDirection * i;
            const c = col + colDirection * i;

            if (grid[r][c] !== "" && grid[r][c] !== word[i]) {
                canPlace = false;
                break;
            }
        }

        if (!canPlace) continue;

        for (let i = 0; i < word.length; i++) {
            const r = row + rowDirection * i;
            const c = col + colDirection * i;

            grid[r][c] = word[i];
        }

        return true;
    }

    return false;
}

// FILL EMPTY CELLS
function fillEmptyCells() {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    for (let row = 0; row < grid.length; row++) {
        for (let col = 0; col < grid.length; col++) {
            if (!grid[row][col]) {
                grid[row][col] =
                    letters[Math.floor(Math.random() * letters.length)];
            }
        }
    }
}

// ASSIST COLOURS
function getLetterColor(letter) {
    const colors = [
        "#ff4d6d", "#00a6fb", "#7b2cbf", "#008000",
        "#ff8800", "#0096c7", "#c9184a", "#6a994e",
        "#7209b7", "#f72585", "#4361ee", "#2a9d8f",
        "#e76f51", "#3a86ff", "#8338ec", "#fb5607",
        "#588157", "#bc6c25", "#d00000", "#0077b6",
        "#9d4edd", "#386641", "#e85d04", "#5a189a",
        "#023e8a", "#9c6644"
    ];

    return colors[letter.charCodeAt(0) - 65];
}

// RENDER GRID
function renderGrid() {
    gridElement.innerHTML = "";

    const assistOn =
        assistToggle.getAttribute("aria-pressed") === "true";

    gridElement.classList.toggle("assist-mode", assistOn);

    const size = grid.length;
    gridElement.style.gridTemplateColumns = `repeat(${size}, 1fr)`;

    for (let row = 0; row < size; row++) {
        for (let col = 0; col < size; col++) {
            const cell = document.createElement("div");

            cell.className = "cell";
            cell.textContent = grid[row][col];

            cell.dataset.row = row;
            cell.dataset.col = col;

            if (assistOn) {
                cell.style.setProperty(
                    "--letter-color",
                    getLetterColor(grid[row][col])
                );
            }

            if (isCellFound(row, col)) {
                cell.classList.add("found");
            }

            gridElement.appendChild(cell);
        }
    }
}

// CHECK FOUND CELLS
function isCellFound(row, col) {
    return foundWords.some(word =>
        word.cells.some(cell =>
            cell.row === row && cell.col === col
        )
    );
}

// RENDER WORD LIST
function renderWords() {
    wordListElement.innerHTML = "";

    placedWords.forEach(word => {
        const item = document.createElement("span");

        item.textContent = word;

        if (foundWords.some(found => found.word === word)) {
            item.classList.add("found");
        }

        wordListElement.appendChild(item);
    });
}

// PROGRESS
function updateProgress() {
    progressDisplay.textContent =
        `${foundWords.length} of ${placedWords.length} words found`;

    counterDisplay.textContent =
        `${foundWords.length} / ${placedWords.length}`;
}

// FIND CELL
function getCellFromPoint(x, y) {
    const element = document.elementFromPoint(x, y);

    if (!element || !element.classList.contains("cell")) {
        return null;
    }

    return {
        row: Number(element.dataset.row),
        col: Number(element.dataset.col)
    };
}

// GET STRAIGHT LINE
function getLineCells(start, end) {
    const rowDifference = end.row - start.row;
    const colDifference = end.col - start.col;

    const steps = Math.max(
        Math.abs(rowDifference),
        Math.abs(colDifference)
    );

    if (steps === 0) return [start];

    if (
        rowDifference !== 0 &&
        colDifference !== 0 &&
        Math.abs(rowDifference) !== Math.abs(colDifference)
    ) return [];

    const rowStep = Math.sign(rowDifference);
    const colStep = Math.sign(colDifference);

    const cells = [];

    for (let i = 0; i <= steps; i++) {
        cells.push({
            row: start.row + rowStep * i,
            col: start.col + colStep * i
        });
    }

    return cells;
}

// SELECT CELLS
function selectCells(cells) {
    selectedCells = cells;

    gridElement.querySelectorAll(".cell").forEach(cell => {
        cell.classList.remove("selected");
    });

    cells.forEach(position => {
        const cell = gridElement.querySelector(
            `[data-row="${position.row}"][data-col="${position.col}"]`
        );

        if (cell && !cell.classList.contains("found")) {
            cell.classList.add("selected");
        }
    });
}

// CLEAR SELECTION
function clearSelection() {
    selectedCells = [];

    gridElement.querySelectorAll(".cell").forEach(cell => {
        cell.classList.remove("selected");
    });
}

// CHECK WORD
function finishSelection() {
    if (!selecting) return;

    selecting = false;

    if (!selectedCells.length) {
        clearSelection();
        return;
    }

    const selectedWord = selectedCells
        .map(cell => grid[cell.row][cell.col])
        .join("");

    const reversedWord = selectedWord.split("").reverse().join("");

    const matchedWord = placedWords.find(word =>
        word === selectedWord || word === reversedWord
    );

    if (
        matchedWord &&
        !foundWords.some(found => found.word === matchedWord)
    ) {
        foundWords.push({
            word: matchedWord,
            cells: [...selectedCells]
        });

        renderGrid();
        renderWords();
        updateProgress();

        messageDisplay.textContent = `Found ${matchedWord}!`;

        if (foundWords.length === placedWords.length) {
            gameStarted = false;
            stopTimer();
            saveBestTime();

            startBtn.textContent = "Completed!";
            startBtn.disabled = true;

            messageDisplay.textContent =
                `Puzzle completed in ${formatTime(seconds)}!`;
        }
    }

    clearSelection();
}

// START / STOP
startBtn.addEventListener("click", () => {
    if (foundWords.length === placedWords.length) return;

    if (!gameStarted) {
        gameStarted = true;
        startTimer();

        startBtn.textContent = "Stop";
        messageDisplay.textContent = "Good luck!";
    } else {
        gameStarted = false;
        stopTimer();

        startBtn.textContent = "Start";
        messageDisplay.textContent = "Game paused.";

        selecting = false;
        selectionStart = null;
        clearSelection();
    }
});

// POINTER SELECTION
gridElement.addEventListener("pointerdown", event => {
    if (!gameStarted) return;

    const cell = getCellFromPoint(event.clientX, event.clientY);
    if (!cell) return;

    selecting = true;
    selectionStart = cell;

    selectCells([cell]);
});

document.addEventListener("pointermove", event => {
    if (!gameStarted || !selecting || !selectionStart) return;

    const cell = getCellFromPoint(event.clientX, event.clientY);
    if (!cell) return;

    const cells = getLineCells(selectionStart, cell);

    if (cells.length) {
        selectCells(cells);
    }
});

document.addEventListener("pointerup", () => {
    if (gameStarted) finishSelection();
});

document.addEventListener("pointercancel", () => {
    selecting = false;
    selectionStart = null;
    clearSelection();
});

// NEW PUZZLE
newPuzzleBtn.addEventListener("click", createGrid);

// CHANGE DIFFICULTY
difficulty.addEventListener("change", createGrid);

// CHANGE CATEGORY
category.addEventListener("change", createGrid);

// ASSIST TOGGLE
assistToggle.addEventListener("click", () => {
    const isOn =
        assistToggle.getAttribute("aria-pressed") === "true";

    assistToggle.setAttribute("aria-pressed", String(!isOn));

    assistToggle.textContent = !isOn
        ? "✦ Assist: On"
        : "✦ Assist: Off";

    renderGrid();
});

// LOAD FIRST PUZZLE
createGrid();

// Update the page background when the category changes
function updateCategoryBackground() {
    document.body.dataset.theme = category.value;
}

category.addEventListener("change", updateCategoryBackground);

updateCategoryBackground();

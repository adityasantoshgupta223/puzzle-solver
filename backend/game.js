// --------------------------------
// DOM ELEMENTS
// --------------------------------

const solveBtn = document.getElementById("solveBtn");

const shuffleBtn = document.getElementById("shuffleBtn");

const solutionCard = document.getElementById("solutionCard");

const hideSolutionBtn = document.getElementById("hideSolutionBtn");

const prevBtn = document.getElementById("prevBtn");

const nextBtn = document.getElementById("nextBtn");

const playBtn = document.getElementById("playBtn");


// --------------------------------
// GAME VARIABLES
// --------------------------------

let solutionPath = [];

let currentIndex = 0;

let autoPlayInterval = null;

let isPlaying = false;


// --------------------------------
// SOLVE PUZZLE
// --------------------------------

function solvePuzzle() {

    if (isPlaying || isSolved()) return;

    const board = getCurrentBoard();

    solveBtn.disabled = true;

    shuffleBtn.disabled = true;

    document.getElementById("gameStatus").textContent = "SOLVING";


    // Execute your solver

    const results = solver(board);


    if (!results || results.length === 0) {

        alert("No solution found!");

        solveBtn.disabled = false;

        shuffleBtn.disabled = false;

        return;

    }


    solutionPath = printResult(results);

    currentIndex = 0;


    solutionCard.classList.remove("hidden");

    document.getElementById("totalSteps").textContent =
        solutionPath.length - 1;


    createMoveList();

    showStep(0);


    solveBtn.disabled = false;

    shuffleBtn.disabled = false;

    document.getElementById("gameStatus").textContent = "SOLUTION READY";

}


// --------------------------------
// CREATE MOVE LIST
// --------------------------------

function createMoveList() {

    const moveList = document.getElementById("moveList");

    moveList.innerHTML = "";

    solutionPath.forEach((cell, index) => {

        const div = document.createElement("div");

        div.className = "move-item";

        div.textContent =
            index === 0
                ? "START"
                : `${index}. ${cell.prevMove}`;

        div.id = `step-${index}`;

        moveList.appendChild(div);

    });

}


// --------------------------------
// SHOW STEP
// --------------------------------

function showStep(index) {

    if (index < 0 || index >= solutionPath.length) return;

    currentIndex = index;

    const cell = solutionPath[index];


    // Update puzzle board

    updateBoard(cell.board);


    document.getElementById("currentStep").textContent = index;

    document.getElementById("moveName").textContent =
        index === 0 ? "Initial State" : cell.prevMove;

    document.getElementById("moveDescription").textContent =
        index === 0
            ? "Starting puzzle configuration."
            : `Step ${index}: Empty tile moves ${cell.prevMove}.`;


    // Update move list

    document.querySelectorAll(".move-item").forEach((item, i) => {

        item.classList.toggle("active", i === index);

        item.classList.toggle("completed", i < index);

    });


    // Navigation buttons

    prevBtn.disabled = index === 0;

    nextBtn.disabled = index === solutionPath.length - 1;


    playBtn.textContent =
        index === solutionPath.length - 1
            ? "↻ Restart"
            : "▶ Auto Play";

}


// --------------------------------
// PREVIOUS
// --------------------------------

prevBtn.addEventListener("click", () => {

    stopAutoPlay();

    showStep(currentIndex - 1);

});


// --------------------------------
// NEXT
// --------------------------------

nextBtn.addEventListener("click", () => {

    stopAutoPlay();

    showStep(currentIndex + 1);

});


// --------------------------------
// AUTO PLAY
// --------------------------------

function startAutoPlay() {

    if (currentIndex >= solutionPath.length - 1) {

        showStep(0);

    }

    isPlaying = true;

    lockBoard();

    shuffleBtn.disabled = true;

    solveBtn.disabled = true;

    playBtn.textContent = "Ⅱ Pause";


    autoPlayInterval = setInterval(() => {

        if (currentIndex >= solutionPath.length - 1) {

            stopAutoPlay();

            document.getElementById("gameStatus").textContent = "SOLVED";

            return;

        }

        showStep(currentIndex + 1);

    }, 500);

}


// --------------------------------
// STOP AUTO PLAY
// --------------------------------

function stopAutoPlay() {

    clearInterval(autoPlayInterval);

    autoPlayInterval = null;

    isPlaying = false;

    unlockBoard();

    shuffleBtn.disabled = false;

    solveBtn.disabled = isSolved();

    playBtn.textContent = "▶ Auto Play";

}


// --------------------------------
// PLAY / PAUSE
// --------------------------------

playBtn.addEventListener("click", () => {

    if (isPlaying) {

        stopAutoPlay();

    } else {

        startAutoPlay();

    }

});


// --------------------------------
// HIDE SOLUTION
// --------------------------------

hideSolutionBtn.addEventListener("click", () => {

    solutionCard.classList.add("hidden");

});


// --------------------------------
// SHUFFLE BUTTON
// --------------------------------

shuffleBtn.addEventListener("click", () => {

    stopAutoPlay();

    solutionPath = [];

    currentIndex = 0;

    solutionCard.classList.add("hidden");

    shuffleBtn.disabled = true;

    solveBtn.disabled = true;

    document.getElementById("gameStatus").textContent = "SHUFFLING";

    document.getElementById("movesMade").textContent = "0";

    shufflePuzzle(100);

});


// --------------------------------
// MANUAL BOARD CHANGES
// --------------------------------

document.addEventListener("boardChanged", () => {

    solutionPath = [];

    currentIndex = 0;

    solutionCard.classList.add("hidden");

    document.getElementById("movesMade").textContent = getMovesMade();

    updateGameStatus();

});


// --------------------------------
// SHUFFLE COMPLETE
// --------------------------------

document.addEventListener("shuffleComplete", () => {

    solveBtn.disabled = isSolved();

    shuffleBtn.disabled = false;

    document.getElementById("movesMade").textContent = "0";

    updateGameStatus();

});


// --------------------------------
// UPDATE STATUS
// --------------------------------

function updateGameStatus() {

    const status = document.getElementById("gameStatus");

    if (isSolved()) {

        status.textContent = "SOLVED";

        solveBtn.disabled = true;

    } else {

        status.textContent = "IN PROGRESS";

        solveBtn.disabled = false;

    }

}


// --------------------------------
// INITIAL STATE
// --------------------------------

solveBtn.disabled = true;

solutionCard.classList.add("hidden");

updateGameStatus();


solveBtn.addEventListener("click", solvePuzzle);
const box = document.querySelector(".box");

const tiles = [
    ...document.querySelectorAll(".piece, .empty")
];

let emptyPosition = 8;

let movesMade = 0;

let isBoardLocked = false;


// --------------------------------
// INITIALIZATION
// --------------------------------

tiles.forEach((tile, index) => {
    tile.dataset.position = index;
});

renderPuzzle();


// --------------------------------
// RENDER BOARD
// --------------------------------

function renderPuzzle() {

    tiles.forEach(tile => {

        const pos = Number(tile.dataset.position);

        const row = Math.floor(pos / 3);
        const col = pos % 3;

        tile.style.left = `${col * 100 / 3}%`;
        tile.style.top = `${row * 100 / 3}%`;

    });

}


// --------------------------------
// GET CURRENT BOARD
// --------------------------------

function getCurrentBoard() {

    let values = new Array(9).fill(0);

    document.querySelectorAll(".piece").forEach(tile => {

        const position = Number(tile.dataset.position);

        const value = Number(tile.textContent.trim());

        values[position] = value;

    });

    return [
        values.slice(0, 3),
        values.slice(3, 6),
        values.slice(6, 9)
    ];

}


// --------------------------------
// UPDATE BOARD
// --------------------------------

function updateBoard(board) {

    const pieces = document.querySelectorAll(".piece");

    const empty = document.querySelector(".empty");

    let emptyPos = -1;

    board.flat().forEach((value, index) => {

        if (value === 0) {

            emptyPos = index;

        } else {

            const tile = [...pieces].find(
                p => Number(p.textContent.trim()) === value
            );

            tile.dataset.position = index;

        }

    });

    empty.dataset.position = emptyPos;

    emptyPosition = emptyPos;

    renderPuzzle();

}


// --------------------------------
// MOVE TILE
// --------------------------------

function moveTile(tile) {

    if (isBoardLocked) return false;

    const tilePosition = Number(tile.dataset.position);

    const row1 = Math.floor(tilePosition / 3);
    const col1 = tilePosition % 3;

    const row2 = Math.floor(emptyPosition / 3);
    const col2 = emptyPosition % 3;

    const distance =
        Math.abs(row1 - row2) +
        Math.abs(col1 - col2);

    if (distance !== 1) return false;


    tile.dataset.position = emptyPosition;

    const emptyTile = document.querySelector(".empty");

    emptyTile.dataset.position = tilePosition;

    emptyPosition = tilePosition;

    movesMade++;

    renderPuzzle();

    return true;

}


// --------------------------------
// MANUAL TILE MOVEMENT
// --------------------------------

document.querySelectorAll(".piece").forEach(tile => {

    tile.addEventListener("click", () => {

        if (isBoardLocked) return;

        const moved = moveTile(tile);

        if (moved) {

            document.dispatchEvent(
                new CustomEvent("boardChanged", {
                    detail: {
                        board: getCurrentBoard(),
                        movesMade: movesMade
                    }
                })
            );

        }

    });

});


// --------------------------------
// RANDOM SHUFFLE
// --------------------------------

function shufflePuzzle(totalMoves = 100) {

    if (isBoardLocked) return;

    let previousPosition = -1;

    let count = 0;

    const emptyTile = document.querySelector(".empty");

    function shuffleStep() {

        if (count >= totalMoves) {

            movesMade = 0;

            document.dispatchEvent(
                new CustomEvent("shuffleComplete", {
                    detail: {
                        board: getCurrentBoard()
                    }
                })
            );

            return;

        }


        const possibleMoves = tiles.filter(tile => {

            if (tile.classList.contains("empty")) return false;

            const pos = Number(tile.dataset.position);

            const row1 = Math.floor(pos / 3);
            const col1 = pos % 3;

            const row2 = Math.floor(emptyPosition / 3);
            const col2 = emptyPosition % 3;

            const distance =
                Math.abs(row1 - row2) +
                Math.abs(col1 - col2);

            return distance === 1 && pos !== previousPosition;

        });


        const randomTile =
            possibleMoves[
                Math.floor(Math.random() * possibleMoves.length)
            ];


        previousPosition = emptyPosition;

        moveTile(randomTile);

        count++;

        setTimeout(shuffleStep, 35);

    }

    shuffleStep();

}


// --------------------------------
// CHECK SOLVED
// --------------------------------

function isSolved() {

    const board = getCurrentBoard();

    const goal = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 0]
    ];

    return board.every((row, i) =>
        row.every((value, j) => value === goal[i][j])
    );

}


// --------------------------------
// BOARD LOCK
// --------------------------------

function lockBoard() {
    isBoardLocked = true;
}

function unlockBoard() {
    isBoardLocked = false;
}


// --------------------------------
// GET MOVES MADE
// --------------------------------

function getMovesMade() {
    return movesMade;
}

function resetMovesMade() {
    movesMade = 0;
}
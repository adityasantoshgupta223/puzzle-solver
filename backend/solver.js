const goalState = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 0]
];

// UP, DOWN, LEFT, RIGHT
const moves = {
    UP: [-1, 0],
    DOWN: [1, 0],
    LEFT: [0, -1],
    RIGHT: [0, 1]
};


class Cell {

    constructor(parent, board, emptyPos, level, cost, prevMove) {

        this.parent = parent;
        this.board = board;
        this.emptyPos = emptyPos;
        this.level = level;
        this.cost = cost;
        this.prevMove = prevMove;
    }
}


// Same logic as your Java calcManhattan()
// Note: This actually calculates misplaced tiles,
// not Manhattan distance.

function calcManhattan(board) {

    let cost = 0;

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {

            if (board[i][j] !== goalState[i][j]) {
                cost++;
            }

        }
    }

    return cost;
}


// Valid moves

function validMoves(emptyX, emptyY, prevMove) {

    let valid = [];

    let counter = "";

    if (prevMove === "UP") counter = "DOWN";
    else if (prevMove === "DOWN") counter = "UP";
    else if (prevMove === "LEFT") counter = "RIGHT";
    else if (prevMove === "RIGHT") counter = "LEFT";

    for (let key in moves) {

        let value = moves[key];

        if (
            key !== counter &&
            isValid(
                emptyX + value[0],
                emptyY + value[1]
            )
        ) {
            valid.push(key);
        }

    }

    return valid;
}


// Find empty position

function getEmptyPos(board) {

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {

            if (board[i][j] === 0) {
                return [i, j];
            }

        }
    }

    return null;
}


// Check boundaries

function isValid(x, y) {

    return x >= 0 && x < 3 && y >= 0 && y < 3;
}


// Compare two boards

function boardsEqual(board1, board2) {

    return board1.every((row, i) =>
        row.every((value, j) =>
            value === board2[i][j]
        )
    );

}


// Convert board into a unique string

function boardKey(board) {
    return board.flat().join(",");
}


// SOLVER

function solver(board) {

    let queue = [];

    queue.push(
        new Cell(
            null,
            board.map(row => [...row]),
            getEmptyPos(board),
            0,
            0,
            ""
        )
    );

    let visited = new Set();

    let result = [];

    visited.add(boardKey(board));


    while (queue.length > 0) {

        // PriorityQueue equivalent
        queue.sort((a, b) => a.cost - b.cost);

        let curr = queue.shift();


        // Goal reached
        if (boardsEqual(curr.board, goalState)) {

            result.push(curr);

            break;
        }


        let emptyX = curr.emptyPos[0];
        let emptyY = curr.emptyPos[1];


        let possibleMoves = validMoves(
            emptyX,
            emptyY,
            curr.prevMove
        );


        let tempQueue = [];


        for (let move of possibleMoves) {

            let pos = moves[move];

            let tempBoard = curr.board.map(row => [...row]);


            // Swapping
            tempBoard[emptyX][emptyY] =
                tempBoard[emptyX + pos[0]][emptyY + pos[1]];

            tempBoard[emptyX + pos[0]][emptyY + pos[1]] = 0;


            let key = boardKey(tempBoard);


            if (!visited.has(key)) {

                visited.add(key);

                let cost =
                    (curr.level + 1) + calcManhattan(tempBoard);


                tempQueue.push(
                    new Cell(
                        curr,
                        tempBoard,
                        [
                            emptyX + pos[0],
                            emptyY + pos[1]
                        ],
                        curr.level + 1,
                        cost,
                        move
                    )
                );

            }

        }


        // Same minimum-cost child selection as Java

        if (tempQueue.length === 0) {
            continue;
        }

        tempQueue.sort((a, b) => a.cost - b.cost);

        let minVal = tempQueue[0].cost;


        while (
            tempQueue.length > 0 &&
            tempQueue[0].cost === minVal
        ) {

            queue.push(tempQueue.shift());

        }

    }


    return result;
}


// Reconstruct solution path

function printResult(results) {

    let path = [];

    for (let c of results) {

        let curr = c;

        let stack = [];

        while (curr !== null) {

            stack.push(curr);

            curr = curr.parent;
        }


        while (stack.length > 0) {

            path.push(stack.pop());

        }

    }

    return path;
}
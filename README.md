# 🧩 Puzzle Solver

An interactive **Puzzle Solver** built with HTML, CSS, and JavaScript that uses an **A* search-based approach** to find a solution and visualize the solving process step by step.

The project combines an algorithmic search implementation with an interactive UI, allowing users to see how the puzzle state changes as the solution is explored.

## 🚀 Live Demo

**[Play 8 Puzzle Solver](https://adityasantoshgupta223.github.io/puzzle-solver/)**


## ✨ Features

- 🧩 Interactive 3 × 3 puzzle board
- 🔀 Random puzzle shuffling
- 🤖 A* search-based puzzle solving
- 📊 Cost-based state evaluation
- ▶️ Automatic solution playback
- ⏮️ Previous and Next step navigation
- 📋 Complete execution path
- 📍 Current step tracking
- 📱 Responsive interface for desktop and mobile
- ⚡ Smooth tile movement animations

## 🧠 A* Search

The puzzle is solved using an **A* search-based algorithm**.

Each puzzle configuration is treated as a state, and the algorithm explores possible states until it reaches the goal configuration:

```text
1  2  3
4  5  6
7  8  _
```

For every state, a cost is calculated using:

```text
f(n) = g(n) + h(n)
```

Where:

- `g(n)` = cost of reaching the current state
- `h(n)` = heuristic estimate of the remaining cost
- `f(n)` = total estimated cost of the state

### Cost Function

For this implementation:

```text
f(n) = level + heuristic
```

Where `level` represents the depth of the current state in the search tree.

The heuristic used by the solver counts the number of tiles that are **not in their correct position** when compared with the goal state (including **blank / empty** tile).

For example:

```text
Current:

1  2  3
4  8  6
7  5  _

Goal:

1  2  3
4  5  6
7  8  _
```

Here, tiles `5` and `8` are misplaced, so:

```text
h(n) = 2
```

The algorithm then evaluates possible next states using their calculated cost and explores promising states first.

## 🔍 Search Process

The solver follows these general steps:

1. Start with the current puzzle configuration.
2. Find the position of the empty tile.
3. Generate valid moves.
4. Create new puzzle states for those moves.
5. Calculate the cost of each new state.
6. Select states based on their calculated cost.
7. Keep track of previously explored states.
8. Continue searching until the goal state is reached.
9. Follow the parent states backwards to reconstruct the solution path.
10. Display the solution step by step on the puzzle board.

## 🎮 Solution Visualization

After finding a solution, the application provides a **Solution Explorer** that allows the user to:

- View the initial state.
- Move through each solution step.
- See which move was performed.
- Navigate using **Previous** and **Next**.
- Automatically play the entire solution.
- View the complete execution path.
- Track the current step and total number of moves.

## 🛠️ Technologies

- **HTML5** — Structure of the application
- **CSS3** — UI, responsive layout and animations
- **JavaScript** — Puzzle logic, A* search and solution visualization

## 📂 Project Structure

```text 
8-puzzle-solver/
│── index.html
│── README.md
│
├── frontend/
│   ├── puzzle.html       # Main application page
│   └── puzzle.css       # Styling and responsive design
│
├── backend
│   └── solver.js        # Puzzle solving algorithm
│   └── puzzle.js        # Board management and tile movement
│   └── game.js          # Game controls and solution visualization
```

## 🎯 Goal State

The solver attempts to reach the standard 8 Puzzle goal configuration:

```text
┌───┬───┬───┐
│ 1 │ 2 │ 3 │
├───┼───┼───┤
│ 4 │ 5 │ 6 │
├───┼───┼───┤
│ 7 │ 8 │   │
└───┴───┴───┘
```

## 📌 Purpose

This project was built to understand and demonstrate:

- A* search
- Heuristic-based search
- State-space exploration
- Cost functions
- Parent-state tracking
- Path reconstruction
- Algorithm visualization

The project focuses on making the **search process understandable and visually interactive**, rather than treating the solver as a black box.

## 👨‍💻 Author

**Aditya Gupta**

## ⭐ Show Your Support

If you like this project:

 1. Star the repo
 2. Fork it
 3. Share it

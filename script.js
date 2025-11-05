"use strict";

const Gameboard = function () {
  const cells = 3;
  const board = [];

  for (let i = 0; i < cells; i++) {
    board[i] = [];
    for (let j = 0; j < cells; j++) {
      board[i].push(Cell());
    }
  }

  const getBoard = () => board;

  const placeToken = (row, column, player) => {
    if (row >= board.length || column >= board.length) {
      return console.log(
        "Undefined " +
          (row >= board.length && column >= board.length
            ? "Row and Column"
            : row >= board.length
            ? "Row"
            : "Column")
      );
    }

    const availableCells = board[row].map((item) => item.getValue());

    if (availableCells[column] !== " ") {
      return false;
    }

    board[row][column].addToken(player);
  };

  return { getBoard, placeToken };
};

function Cell() {
  let value = " ";

  const addToken = (player) => {
    value = player;
  };

  const getValue = () => value;

  return { getValue, addToken };
}

const GameController = function (
  playerOne = "Player X",
  playerTwo = "Player O"
) {
  const board = Gameboard();
  const players = [
    { name: playerOne, token: "X" },
    { name: playerTwo, token: "O" },
  ];
  let activePlayer = players[0];

  const switchTurn = () => {
    activePlayer = activePlayer === players[0] ? players[1] : players[0];
  };

  const getActivePlayer = () => activePlayer;

  const playRound = (row, column) => {
    const solutionList = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    const placeToken = board.placeToken(row, column, getActivePlayer().token);

    if (placeToken === false) {
      return;
    }

    const checkBoard = board
      .getBoard()
      .map((row) => row.filter((cell) => cell.getValue() === " "))
      .filter((row) => row.length > 0);
    const boardConvert = board
      .getBoard()
      .map((row) => row.map((cell) => cell.getValue()))
      .flat();

    for (const solution of solutionList) {
      let countX = 0;
      let countO = 0;

      for (const item of solution) {
        if (boardConvert[item] === "X") {
          countX++;
        } else if (boardConvert[item] === "O") {
          countO++;
        }
      }

      if (countX === 3 || countO === 3) {
        return true;
      }
    }

    if (!checkBoard.length) {
      return "draw";
    }

    switchTurn();
  };

  return {
    playRound,
    getActivePlayer,
    getBoard: board.getBoard,
  };
};

function ScreenContronller() {
  let playerX = prompt("Enter player X name:");
  let playerY = prompt("Enter player Y name:");

  if (playerX === null || playerX === " " || playerX === "") {
    playerX = undefined;
  } else if (playerY === null || playerY === " " || playerY === "") {
    playerY = undefined;
  }

  const container = document.querySelector("#board");
  const buttonContainer = document.querySelector("#buttonContainer");
  const playerName = document.querySelector("#playerName");
  const game = GameController(playerX, playerY);

  const updateScreen = (result) => {
    container.classList.add("board");
    container.innerHTML = "";
    buttonContainer.innerHTML = "";

    let idRow = 0;
    let id = 0;
    const board = game.getBoard();
    const activePlayer = game.getActivePlayer();
    const restartButton = document.createElement("button");
    playerName.textContent = `${activePlayer.name} (${activePlayer.token}) Turn`;
    restartButton.id = "playButton";
    restartButton.classList.add("play-button");
    restartButton.textContent = "Restart";
    restartButton.addEventListener("click", restartGame);
    buttonContainer.appendChild(restartButton);

    for (const row of board) {
      const boardRow = document.createElement("div");
      boardRow.classList.add("row");
      boardRow.setAttribute("id", idRow);
      container.append(boardRow);
      const boardRows = document.querySelector(`.row#${CSS.escape(id)}`);

      idRow++;
      id++;

      let idCell = 0;

      for (const cells of row) {
        const cell = document.createElement("p");
        cell.classList.add("cell");
        cell.textContent = cells.getValue();
        cell.setAttribute("id", idCell);
        if (!result) cell.addEventListener("click", clickHandleBoard);
        boardRows.appendChild(cell);

        idCell++;
      }
    }

    if (result) {
      playerName.textContent =
        result === "draw" ? `Draw` : `The winner is ${activePlayer.name}`;
    }
  };

  function clickHandleBoard(e) {
    const result = game.playRound(e.target.parentElement.id, e.target.id);
    updateScreen(result);
  }

  function restartGame() {
    const restartButton = document.querySelector("#playButton");
    restartButton.remove();
    ScreenContronller();
  }

  updateScreen();
}

ScreenContronller();

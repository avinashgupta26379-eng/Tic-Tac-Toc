const cells = document.querySelectorAll(".cell");
const statusEl = document.getElementById("status");
const restartBtn = document.getElementById("restart");
const resetScoreBtn = document.getElementById("resetScore");
const scoreEls = {
  X: document.getElementById("scoreX"),
  O: document.getElementById("scoreO"),
  draw: document.getElementById("scoreDraw"),
};

const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6],            // diagonals
];

let board = Array(9).fill("");
let player = "X";
let gameOver = false;
let scores = { X: 0, O: 0, draw: 0 };

function handleMove(index) {
  if (gameOver || board[index]) return;

  board[index] = player;
  const cell = cells[index];
  cell.textContent = player;
  cell.classList.add(player.toLowerCase());
  cell.disabled = true;

  const winLine = getWinLine();
  if (winLine) {
    endGame(winLine);
  } else if (board.every(Boolean)) {
    scores.draw++;
    statusEl.textContent = "It's a draw!";
    gameOver = true;
    updateScores();
  } else {
    player = player === "X" ? "O" : "X";
    statusEl.textContent = "Turn: " + player;
  }
}

function getWinLine() {
  return WIN_LINES.find(([a, b, c]) =>
    board[a] && board[a] === board[b] && board[a] === board[c]
  );
}

function endGame(winLine) {
  gameOver = true;
  scores[player]++;
  statusEl.textContent = player + " wins!";
  winLine.forEach((i) => cells[i].classList.add("win"));
  cells.forEach((c) => (c.disabled = true));
  updateScores();
}

function updateScores() {
  scoreEls.X.textContent = scores.X;
  scoreEls.O.textContent = scores.O;
  scoreEls.draw.textContent = scores.draw;
}

function newRound() {
  board = Array(9).fill("");
  player = "X";
  gameOver = false;
  statusEl.textContent = "Turn: X";
  cells.forEach((c) => {
    c.textContent = "";
    c.disabled = false;
    c.className = "cell";
  });
}

function resetScore() {
  scores = { X: 0, O: 0, draw: 0 };
  updateScores();
  newRound();
}

cells.forEach((cell) =>
  cell.addEventListener("click", () => handleMove(Number(cell.dataset.index)))
);
restartBtn.addEventListener("click", newRound);
resetScoreBtn.addEventListener("click", resetScore);
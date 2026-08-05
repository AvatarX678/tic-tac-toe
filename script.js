// --- State Variables ---
let player1, player2, currentplayer;
let disable = false;
let winning = "";
let hasPlayed = false;

// --- Player Factory ---
const player = (name, marker) => ({ name, marker });

// --- Gameboard Module ---
const gameboard = (() => {
  const board = ["", "", "", "", "", "", "", "", ""];
  const placemarker = (index, marker) => (board[index] = marker);
  const reset = () => board.fill("");

  return { board, placemarker, reset };
})();

// --- DOM Grid Initialization ---
const grid = (() => {
  const display = document.getElementById("game");
  for (let i = 0; i <= 8; i++) {
    const cube = document.createElement("div");
    cube.dataset.number = i;
    cube.className = "cube";
    cube.style.width = "50px";
    cube.style.height = "50px";
    display.appendChild(cube);
  }
})();

// --- Game Logic Functions ---
const checkwinning = () => {
  const winninglist = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6]             // Diagonals
  ];

  for (const [a, b, c] of winninglist) {
    if (
      gameboard.board[a] !== "" &&
      gameboard.board[a] === gameboard.board[b] &&
      gameboard.board[a] === gameboard.board[c]
    ) {
      alert(`Congratulations ${currentplayer.name}, you won!\nPlease click play game button to play again!`);
      winning = currentplayer;
      disable = true;
      hasPlayed = false;
      return;
    }
  }

  // Draw check
  if (gameboard.board.every((item) => item !== "")) {
    alert(`This is a DRAW!\nPlease click play game button to play again!`);
    disable = true;
    winning = "DRAW";
    hasPlayed = false;
  }
};

const switchplayer = () => {
  currentplayer = currentplayer === player1 ? player2 : player1;
};

// --- Round Interaction ---
const playround = (() => {
  const cubes = document.querySelectorAll(".cube");

  cubes.forEach((cube) => {
    cube.addEventListener("click", function () {
      const index = Number(this.dataset.number);

      if (!hasPlayed || disable || gameboard.board[index] !== "") return;

      // Place mark
      gameboard.placemarker(index, currentplayer.marker);
      this.textContent = currentplayer.marker;

      // Defer win check slightly so UI updates visually first
      setTimeout(() => {
        checkwinning();
        if (!disable) switchplayer();
      }, 10);
    });
  });
})();

// --- Event Listeners ---

// Play Button: Reset board state & display form
document.querySelector(".play-btn").addEventListener("click", () => {
  if (hasPlayed) return;

  // Reset state if starting fresh after a finished game
  if (winning !== "") {
    gameboard.reset();
    winning = "";
    disable = false;
    document.querySelectorAll(".cube").forEach((cube) => (cube.innerText = ""));
  }

  // Render form dynamically (or call .showModal() if using native <dialog>)
  const formArea = document.querySelector(".form-area");
  formArea.innerHTML = `
    <form id="name">
      <dialog id="input" open>
        <fieldset>
          <label for="player1name">Player 1 Name:</label>
          <input id="player1name" type="text" placeholder="Enter player 1 name" required />
        </fieldset>
        <fieldset>
          <label for="player2name">Player 2 Name:</label>
          <input id="player2name" type="text" placeholder="Enter player 2 name" required />
        </fieldset>
        <div class="buttons-container">
          <button type="button" class="cancel-form-btn">Cancel</button>
          <button type="submit" class="start-game-btn">Play!</button>
        </div>
      </dialog>
    </form>
  `;
});

// Form Submission & Cancel Delegation
const formArea = document.querySelector(".form-area");

formArea.addEventListener("click", (e) => {
  if (e.target.matches(".cancel-form-btn")) {
    formArea.replaceChildren();
  }
});

formArea.addEventListener("submit", (e) => {
  e.preventDefault();

  const player1name = document.querySelector("#player1name").value.trim();
  const player2name = document.querySelector("#player2name").value.trim();

  if (!player1name || !player2name) {
    alert("Please enter both player names!");
    return;
  }

  player1 = player(player1name, "X");
  player2 = player(player2name, "O");
  currentplayer = player1;
  hasPlayed = true;

  document.getElementById("namep1").textContent = `PLAYER 1 : ${player1.name}`;
  document.getElementById("namep2").textContent = `PLAYER 2 : ${player2.name}`;

  formArea.replaceChildren();
});
let player1;
let player2;
let currentplayer;
let disable = false;
let winning = "";
let hasPlayed = false;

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

// Generate Form
document.querySelector(".play-btn").addEventListener("click", () => {
  if (hasPlayed) return;

  if (winning !== "") {
    gameboard.board.fill("");
    player1 = undefined;
    player1 = undefined;
    winning = "";
    document.querySelectorAll(".cube").forEach((cube) => {
      cube.innerText = "";
    });
    disable = false;
  }
  const form = document.createElement("form");
  form.id = "name";

  const dialog = document.createElement("dialog");
  dialog.id = "input";
  form.appendChild(dialog);

  // Fieldset 1 Data
  const fieldset1 = document.createElement("fieldset");
  dialog.appendChild(fieldset1);
  const label1 = document.createElement("label");
  label1.innerText = "Player 1 Name:";
  label1.setAttribute("for", "player1name");

  const input1 = document.createElement("input");
  input1.id = "player1name";
  input1.setAttribute("type", "text");
  input1.setAttribute("placeholder", "Enter player 1 name");
  fieldset1.append(label1, input1);

  // Fieldset 2 Data
  const fieldset2 = document.createElement("fieldset");
  dialog.appendChild(fieldset2);

  const label2 = document.createElement("label");
  label2.setAttribute("for", "player2name");
  label2.innerText = "Player 2 Name:";

  const input2 = document.createElement("input");
  input2.id = "player2name";
  input2.setAttribute("type", "text");
  input2.setAttribute("placeholder", "Enter player 2 name");
  fieldset2.append(label2, input2);

  // Buttons Container
  const buttonsContainer = document.createElement("div");
  buttonsContainer.classList.add("buttons-container");

  const submitButton = document.createElement("button");
  submitButton.innerText = "Play!";
  submitButton.classList.add("start-game-btn");
  submitButton.setAttribute("type", "submit");

  const cancelButton = document.createElement("button");
  cancelButton.innerText = "Cancel";
  cancelButton.classList.add("cancel-form-btn");
  cancelButton.setAttribute("type", "button");

  buttonsContainer.append(cancelButton, submitButton);

  dialog.appendChild(buttonsContainer);

  document.querySelector(".form-area").appendChild(form);
});

// Cancel button event listener
document.querySelector(".form-area").addEventListener("click", (e) => {
  if (e.target.matches(".cancel-form-btn")) {
    document.querySelector(".form-area").replaceChildren();
  }
});

const gameboard = (() => {
  let board = ["", "", "", "", "", "", "", "", ""];
  const placemarker = (index, marker) => {
    return (board[index] = marker);
  };

  return { board, placemarker };
})();

const player = (name, marker) => {
  const pname = () => name;
  const pmarker = () => marker;
  return { pname, pmarker };
};

const checkwinning = () => {
  const winninglist = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [2, 5, 8],
    [1, 4, 7],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let i = 0; i < winninglist.length; i++) {
    const [a, b, c] = winninglist[i];
    if (
      gameboard.board[a] !== "" &&
      gameboard.board[b] == gameboard.board[a] &&
      gameboard.board[c] == gameboard.board[a]
    ) {
      if (disable) {
        return;
      } else if (gameboard.board[(a, b, c)] === "X") {
        alert(`Congratulations ${currentplayer.pname()}, you won!
Please click play game button to play again!`);
        winning = currentplayer;
        disable = true;
        hasPlayed = false;
        return { winning };
      } else {
        alert(`Congratulations ${currentplayer.pname()}, you won!
Please click play game button to play again!`);
        winning = currentplayer;
        disable = true;
        hasPlayed = false;
        return { winning };
      }
    }
  }
  if (gameboard.board.every((item) => item !== "")) {
    alert(`This is a DRAW!
Please click play game button to play again!`);
    disable = true;
    winning = "DRAW";
  }
  if (winning !== "") {
    hasPlayed = false;
  }
};

const switchplayer = () => {
  if (currentplayer == player1) {
    currentplayer = player2;
  } else {
    currentplayer = player1;
  }
};

const playround = (() => {
  const cube = document.querySelectorAll(".cube");

  cube.forEach((cube) => {
    cube.addEventListener("click", function () {
      if (!hasPlayed) return;
      if (currentplayer == player1) {
        if (disable || gameboard.board[Number(this.dataset.number)] !== "") {
          return;
        }

        gameboard.placemarker(Number(this.dataset.number), player1.pmarker());
        this.textContent = player1.pmarker();
        setTimeout(() => {
          checkwinning();
          switchplayer();
        }, 10);
      } else {
        if (disable || gameboard.board[Number(this.dataset.number)] !== "") {
          return;
        }

        gameboard.placemarker(Number(this.dataset.number), player2.pmarker());
        this.textContent = player2.pmarker();
        setTimeout(() => {
          checkwinning();
          switchplayer();
        }, 10);
      }
    });
  });
})();

// Play form button event listener
document.querySelector(".form-area").addEventListener("submit", (e) => {
  e.preventDefault();

  hasPlayed = true;

  const player1name = document.querySelector("#player1name").value;
  const player2name = document.querySelector("#player2name").value;

  if (player1name === "" || player2name === "") {
    alert("Please enter player names!");
    return;
  }

  player1 = player(player1name, "X");
  player2 = player(player2name, "O");
  currentplayer = player1;
  let namep1 = (document.getElementById("namep1").textContent =
    `PLAYER 1 : ${player1.pname()}`);
  let namep2 = (document.getElementById("namep2").textContent =
    `PLAYER 2 : ${player2.pname()}`);

  document.querySelector(".form-area").replaceChildren();
});

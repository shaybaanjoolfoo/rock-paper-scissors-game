const resultElement = document.querySelector(".js-result");
const choicesElement = document.querySelector(".js-choices");
const scoreElement = document.querySelector(".js-score");
const autoPlayButton = document.getElementById("autoPlayButton");

let score = JSON.parse(localStorage.getItem("rpsScore")) || {
  wins: 0,
  losses: 0,
  draws: 0,
};

let isAutoPlaying = false;
let autoPlayIntervalId = null;

updateScoreDisplay();

function getComputerMove() {
  const randomNumber = Math.random();

  if (randomNumber < 1 / 3) {
    return "Rock";
  } else if (randomNumber < 2 / 3) {
    return "Paper";
  } else {
    return "Scissors";
  }
}

function getMoveImage(move) {
  if (move === "Rock") {
    return "rock.png";
  } else if (move === "Paper") {
    return "paper.png";
  } else {
    return "scissors.png";
  }
}

function playGame(playerMove) {
  const computerMove = getComputerMove();
  let result = "";

  if (playerMove === computerMove) {
    result = "You Draw";
    score.draws += 1;
  } else if (
    (playerMove === "Rock" && computerMove === "Scissors") ||
    (playerMove === "Paper" && computerMove === "Rock") ||
    (playerMove === "Scissors" && computerMove === "Paper")
  ) {
    result = "You Win";
    score.wins += 1;
  } else {
    result = "You Lose";
    score.losses += 1;
  }

  localStorage.setItem("rpsScore", JSON.stringify(score));

  resultElement.textContent = result;

  choicesElement.innerHTML = `
    You
    <img src="${getMoveImage(playerMove)}" alt="${playerMove}" class="inline-icon">
    <img src="${getMoveImage(computerMove)}" alt="${computerMove}" class="inline-icon">
    Computer
  `;

  updateScoreDisplay();
}

function updateScoreDisplay() {
  scoreElement.textContent = `Wins: ${score.wins} | Losses: ${score.losses} | Draws: ${score.draws}`;
}

function resetScore() {
  score = {
    wins: 0,
    losses: 0,
    draws: 0,
  };

  localStorage.setItem("rpsScore", JSON.stringify(score));

  resultElement.textContent = "Score reset.";
  choicesElement.textContent = "";
  updateScoreDisplay();
}

function toggleAutoPlay() {
  if (!isAutoPlaying) {
    autoPlayIntervalId = setInterval(() => {
      const moves = ["Rock", "Paper", "Scissors"];
      const randomIndex = Math.floor(Math.random() * moves.length);
      const playerMove = moves[randomIndex];
      playGame(playerMove);
    }, 1000);

    isAutoPlaying = true;
    autoPlayButton.textContent = "Stop Auto Play";
  } else {
    clearInterval(autoPlayIntervalId);
    autoPlayIntervalId = null;
    isAutoPlaying = false;
    autoPlayButton.textContent = "Auto Play";
  }
}

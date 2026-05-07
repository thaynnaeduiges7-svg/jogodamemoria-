const board = document.querySelector("#board");

let firstCard = null;
let secondCard = null;
let lock = false;

// 👉 USANDO EXATAMENTE SEUS NOMES
const cardsArray = [
  "jogo1.jpg","jogo1.jpg",
  "jogo2.jpg","jogo2.jpg",
  "jogo3.jpg","jogo3.jpg",
  "jogo4.jpg","jogo4.jpg",
  "jogo5.jpg","jogo5.jpg",
  "jogo6.jpg","jogo6.jpg",
  "jogo7.jpg","jogo7.jpg",
  "jogo8.jpg","jogo8.jpg"
];

// embaralhar
cardsArray.sort(() => 0.5 - Math.random());

cardsArray.forEach(image => {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <div class="card-inner">
      <div class="card-front"></div>
      <div class="card-back">
        <img src="${image}" onerror="alert('Erro: ' + '${image}')">
      </div>
    </div>
  `;

  card.dataset.value = image;

  card.addEventListener("click", () => {
    if (lock || card.classList.contains("flipped")) return;

    card.classList.add("flipped");

    if (!firstCard) {
      firstCard = card;
    } else {
      secondCard = card;
      lock = true;

      if (firstCard.dataset.value === secondCard.dataset.value) {
        firstCard = null;
        secondCard = null;
        lock = false;
      } else {
        setTimeout(() => {
          firstCard.classList.remove("flipped");
          secondCard.classList.remove("flipped");

          firstCard = null;
          secondCard = null;
          lock = false;
        }, 1000);
      }
    }
  });

  board.appendChild(card);
});

function startGame() {
  board.innerHTML = ""; // limpa o tabuleiro

  firstCard = null;
  secondCard = null;
  lock = false;

  const shuffled = [...cardsArray].sort(() => 0.5 - Math.random());

  shuffled.forEach(image => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <div class="card-inner">
        <div class="card-front"></div>
        <div class="card-back">
          <img src="${image}">
        </div>
      </div>
    `;

    card.dataset.value = image;

    card.addEventListener("click", () => {
      if (lock || card.classList.contains("flipped")) return;

      card.classList.add("flipped");

      if (!firstCard) {
        firstCard = card;
      } else {
        secondCard = card;
        lock = true;

        if (firstCard.dataset.value === secondCard.dataset.value) {
          firstCard = null;
          secondCard = null;
          lock = false;
        } else {
          setTimeout(() => {
            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");

            firstCard = null;
            secondCard = null;
            lock = false;
          }, 1000);
        }
      }
    });

    board.appendChild(card);
  });
}

function restartGame() {
  startGame();
}

startGame();
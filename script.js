const simbolos = ["🏐", "🏀", "⚽", "🎮", "🏆", "🎯"];
const board = document.querySelector("#board");
const movesElement = document.querySelector("#moves");
const pairsElement = document.querySelector("#pairs");
const message = document.querySelector("#message");
const restartButton = document.querySelector("#restart");

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;
let pairs = 0;

function embaralhar(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function atualizarPainel() {
  movesElement.textContent = moves;
  pairsElement.textContent = `${pairs}/${simbolos.length}`;
}

function virarCarta(event) {
  const carta = event.currentTarget;
  if (lockBoard || carta === firstCard || carta.classList.contains("combinada")) return;

  carta.classList.add("revelada");
  carta.setAttribute("aria-label", `Carta ${carta.dataset.symbol}`);

  if (!firstCard) {
    firstCard = carta;
    return;
  }

  secondCard = carta;
  moves++;
  atualizarPainel();
  verificarPar();
}

function verificarPar() {
  const encontrouPar = firstCard.dataset.symbol === secondCard.dataset.symbol;
  if (encontrouPar) {
    firstCard.classList.add("combinada");
    secondCard.classList.add("combinada");
    firstCard.disabled = true;
    secondCard.disabled = true;
    pairs++;
    atualizarPainel();
    limparSelecao();

    if (pairs === simbolos.length) {
      message.textContent = `Parabéns! Você concluiu em ${moves} movimentos.`;
    } else {
      message.textContent = "Boa! Você encontrou um par.";
    }
  } else {
    lockBoard = true;
    message.textContent = "Não foi dessa vez. Tente novamente!";
    setTimeout(() => {
      firstCard.classList.remove("revelada");
      secondCard.classList.remove("revelada");
      firstCard.setAttribute("aria-label", "Carta fechada");
      secondCard.setAttribute("aria-label", "Carta fechada");
      limparSelecao();
    }, 850);
  }
}

function limparSelecao() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
}

function iniciarJogo() {
  board.innerHTML = "";
  firstCard = null;
  secondCard = null;
  lockBoard = false;
  moves = 0;
  pairs = 0;
  atualizarPainel();
  message.textContent = "Escolha duas cartas para começar.";

  const cartas = embaralhar([...simbolos, ...simbolos]);
  cartas.forEach((simbolo, indice) => {
    const carta = document.createElement("button");
    carta.type = "button";
    carta.className = "carta";
    carta.dataset.symbol = simbolo;
    carta.setAttribute("aria-label", "Carta fechada");
    carta.innerHTML = `<span class="interrogacao" aria-hidden="true">?</span>
                       <span class="face" aria-hidden="true">${simbolo}</span>`;
    carta.addEventListener("click", virarCarta);
    board.appendChild(carta);
  });
}

restartButton.addEventListener("click", iniciarJogo);
iniciarJogo();

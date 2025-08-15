// ---------- SVGs do tema: skate, spray, grafite, etc. ----------
const ICONS = {
  skate: `
    <svg viewBox="0 0 64 64" aria-label="Skate" role="img">
      <rect x="6" y="26" width="52" height="12" rx="6" fill="#22d3ee"/>
      <circle cx="18" cy="46" r="6" fill="#f59e0b"/>
      <circle cx="46" cy="46" r="6" fill="#f59e0b"/>
      <rect x="14" y="32" width="8" height="3" rx="1.5" fill="#0f1216"/>
      <rect x="42" y="32" width="8" height="3" rx="1.5" fill="#0f1216"/>
    </svg>
  `,
  spray: `
    <svg viewBox="0 0 64 64" aria-label="Lata de tinta spray" role="img">
      <rect x="22" y="12" width="20" height="8" rx="2" fill="#9ca3af"/>
      <rect x="18" y="20" width="28" height="32" rx="6" fill="#22d3ee"/>
      <rect x="26" y="8" width="12" height="6" rx="2" fill="#d1d5db"/>
      <circle cx="32" cy="34" r="8" fill="#0f1216"/>
      <path d="M44 14h8" stroke="#d1d5db" stroke-width="3" stroke-linecap="round"/>
      <path d="M46 10h6" stroke="#d1d5db" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `,
  wall: `
    <svg viewBox="0 0 64 64" aria-label="Parede de tijolos" role="img">
      <rect x="6" y="10" width="52" height="44" rx="6" fill="#ef4444"/>
      <g fill="#b91c1c">
        <rect x="10" y="14" width="12" height="6"/>
        <rect x="24" y="14" width="12" height="6"/>
        <rect x="38" y="14" width="12" height="6"/>
        <rect x="16" y="24" width="12" height="6"/>
        <rect x="30" y="24" width="12" height="6"/>
        <rect x="44" y="24" width="8" height="6"/>
        <rect x="10" y="34" width="12" height="6"/>
        <rect x="24" y="34" width="12" height="6"/>
        <rect x="38" y="34" width="12" height="6"/>
        <rect x="16" y="44" width="12" height="6"/>
        <rect x="30" y="44" width="12" height="6"/>
      </g>
    </svg>
  `,
  tag: `
    <svg viewBox="0 0 64 64" aria-label="Tag de grafite" role="img">
      <rect x="6" y="10" width="52" height="44" rx="10" fill="#0ea5e9"/>
      <path d="M12 40c8-10 14-6 18-14 4 10 10 8 22 8" fill="none" stroke="#0b0f14" stroke-width="4" stroke-linecap="round"/>
      <path d="M24 24l6 6M30 24l-6 6" stroke="#0b0f14" stroke-width="3" stroke-linecap="round"/>
    </svg>
  `,
  cap: `
    <svg viewBox="0 0 64 64" aria-label="Boné" role="img">
      <path d="M12 40c8-16 24-20 34-12 6 4 8 12 6 20H12z" fill="#22c55e"/>
      <path d="M8 44c10 0 18-8 30-8 6 0 12 1 18 4-2 4-6 8-12 8H10c-2 0-4-2-2-4z" fill="#14532d"/>
      <circle cx="34" cy="28" r="3" fill="#0f1216"/>
    </svg>
  `,
  sneaker: `
    <svg viewBox="0 0 64 64" aria-label="Tênis" role="img">
      <path d="M10 40c8 0 12-10 16-10 6 0 10 8 18 8 4 0 8-2 10 2 1 2 0 6-4 6H14c-4 0-6-2-4-6z" fill="#f59e0b"/>
      <path d="M26 30l-4 6M30 32l-3 6M34 34l-2 6" stroke="#0f1216" stroke-width="3" stroke-linecap="round"/>
      <rect x="10" y="42" width="44" height="4" rx="2" fill="#111827"/>
    </svg>
  `,
  cone: `
    <svg viewBox="0 0 64 64" aria-label="Cone de trânsito" role="img">
      <rect x="12" y="48" width="40" height="6" rx="3" fill="#111827"/>
      <path d="M22 46h20L36 14h-8z" fill="#fb923c"/>
      <rect x="26" y="30" width="12" height="4" fill="#fef3c7"/>
      <rect x="24" y="38" width="16" height="4" fill="#fef3c7"/>
    </svg>
  `,
  boombox: `
    <svg viewBox="0 0 64 64" aria-label="Boombox" role="img">
      <rect x="8" y="20" width="48" height="28" rx="6" fill="#64748b"/>
      <rect x="20" y="12" width="24" height="8" rx="2" fill="#94a3b8"/>
      <circle cx="22" cy="34" r="8" fill="#0f1216"/>
      <circle cx="42" cy="34" r="8" fill="#0f1216"/>
      <rect x="30" y="28" width="4" height="4" fill="#22d3ee"/>
      <rect x="30" y="36" width="4" height="4" fill="#22d3ee"/>
    </svg>
  `
};

// ---------- Criação do baralho ----------
const pairs = [
  { name: "skate", svg: ICONS.skate },
  { name: "spray", svg: ICONS.spray },
  { name: "wall", svg: ICONS.wall },
  { name: "tag", svg: ICONS.tag },
  { name: "cap", svg: ICONS.cap },
  { name: "sneaker", svg: ICONS.sneaker },
  { name: "cone", svg: ICONS.cone },
  { name: "boombox", svg: ICONS.boombox }
];

// duplica para formar pares
let cardArray = pairs.flatMap(c => [ { ...c }, { ...c } ]);

// embaralhar (Fisher–Yates)
function shuffle(array){
  for(let i = array.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}
shuffle(cardArray);

// ---------- Elementos ----------
const grid = document.getElementById("grid");
const movesEl = document.getElementById("moves");
const timeEl  = document.getElementById("time");
const restartBtn = document.getElementById("restart");
const winDialog = document.getElementById("winDialog");
const finalMoves = document.getElementById("finalMoves");
const finalTime  = document.getElementById("finalTime");
const playAgain  = document.getElementById("playAgain");

// ---------- Estado ----------
let firstPick = null;
let secondPick = null;
let lockBoard = false;
let matched = 0;
let moves = 0;

// Timer
let seconds = 0, timerId = null;
function startTimer(){
  if(timerId) return;
  timerId = setInterval(()=>{
    seconds++;
    const m = String(Math.floor(seconds/60)).padStart(2,"0");
    const s = String(seconds%60).padStart(2,"0");
    timeEl.textContent = `${m}:${s}`;
  }, 1000);
}
function stopTimer(){
  clearInterval(timerId);
  timerId = null;
}

// ---------- Construção do tabuleiro ----------
function createBoard(){
  grid.innerHTML = "";
  cardArray.forEach((card, index) => {
    const cardEl = document.createElement("button");
    cardEl.className = "card";
    cardEl.dataset.id = index;
    cardEl.setAttribute("aria-label", "Carta virada");
    cardEl.innerHTML = `
      <div class="face front" aria-hidden="true"></div>
      <div class="face back">${card.svg}</div>
    `;
    cardEl.addEventListener("click", onFlip);
    cardEl.addEventListener("keydown", e=>{
      if(e.key === "Enter" || e.key === " "){ e.preventDefault(); cardEl.click(); }
    });
    grid.appendChild(cardEl);
  });
}

function resetGame(){
  // reset estado
  firstPick = secondPick = null;
  lockBoard = false;
  matched = 0;
  moves = 0;
  movesEl.textContent = "0";
  seconds = 0;
  timeEl.textContent = "00:00";
  stopTimer();
  shuffle(cardArray);
  createBoard();
}

function onFlip(){
  startTimer();
  if(lockBoard) return;

  const el = this;
  const id = +el.dataset.id;

  // impede clicar na mesma carta
  if(firstPick && el === firstPick.el) return;

  el.classList.add("flip");

  if(!firstPick){
    firstPick = { el, card: cardArray[id], id };
    return;
  }
  secondPick = { el, card: cardArray[id], id };

  // contar jogada
  moves++;
  movesEl.textContent = String(moves);

  checkMatch();
}

function checkMatch(){
  const isMatch = firstPick.card.name === secondPick.card.name;
  lockBoard = true;

  if(isMatch){
    // desabilita cliques
    firstPick.el.style.pointerEvents = "none";
    secondPick.el.style.pointerEvents = "none";
    matched++;
    resetTurn();

    if(matched === cardArray.length/2){
      stopTimer();
      finalMoves.textContent = moves;
      finalTime.textContent = timeEl.textContent;
      winDialog.showModal();
    }
  }else{
    // virar de volta
    setTimeout(()=>{
      firstPick.el.classList.remove("flip");
      secondPick.el.classList.remove("flip");
      resetTurn();
    }, 650);
  }
}

function resetTurn(){
  [firstPick, secondPick] = [null, null];
  lockBoard = false;
}

// Botões
restartBtn.addEventListener("click", resetGame);
playAgain.addEventListener("click", ()=>{
  winDialog.close();
  resetGame();
});

// Inicializa
createBoard();

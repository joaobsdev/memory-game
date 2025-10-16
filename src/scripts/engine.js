const emojis = [
    "💵",
    "💵",
    "🎶",
    "🎶",
    "🍕",
    "🍕",
    "🚗",
    "🚗",
    "👻",
    "👻",
    "🎁",
    "🎁",
];
let openCards = [];

let shuffledEmojis = emojis.sort(() => Math.random() - 0.5);

const game = document.querySelector('.game');

for (let i = 0; i < shuffledEmojis.length; i++) {
    let box = document.createElement("div");
    box.className = "item";
    box.textContent = shuffledEmojis[i];
    box.addEventListener('click', handleClick);
    game.appendChild(box);
}

function handleClick() {
    // não permitir reabrir card já aberto ou já combinado
    if (this.classList.contains('boxMatch') || this.classList.contains('boxOpen')) return;
    // não permitir mais que 2 abertos ao mesmo tempo
    if (openCards.length >= 2) return;

    this.classList.add("boxOpen");
    openCards.push(this);

    if (openCards.length === 2) {
        setTimeout(checkMatch, 500);
    }
}

function checkMatch() {
    const [first, second] = openCards;
    if (!first || !second) {
        openCards = [];
        return;
    }

    if (first.textContent === second.textContent) {
        first.classList.add("boxMatch");
        second.classList.add("boxMatch");
    } else {
        first.classList.remove("boxOpen");
        second.classList.remove("boxOpen");
    }

    openCards = [];

    if (document.querySelectorAll(".boxMatch").length === emojis.length) {
        setTimeout(() => alert("Você Venceu!"), 100);
    }
}
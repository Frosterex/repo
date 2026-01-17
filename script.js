/* =====================
   Data (Local, Cached)
===================== */
const games = [
  { name: "Cyberpunk 2077", image: "Cyberpunk_2077.jpg" },
  { name: "Clair Obscur: Expedition 33", image: "Expedition_33.jpg" },
  { name: "Monster Hunter Wilds", image: "Monster_Hunter_Wilds.jpg" }
];


/* =====================
   DOM References
===================== */
const gameList = document.getElementById("gameList");
const searchInput = document.getElementById("searchInput");
const ecoToggle = document.getElementById("ecoMode");
const featuredText = document.getElementById("featuredText");

/* =====================
   UI Creation
===================== */
function createGameCard(game) {
  const card = document.createElement("article");
  card.className = "game-card";
  card.innerHTML = `
    <img loading="lazy" src="${game.image}" alt="${game.name}">
    <h3>${game.name}</h3>
  `;
  return card;
}

function renderGames(list) {
  gameList.innerHTML = "";
  list.forEach(game => gameList.appendChild(createGameCard(game)));
}

/* =====================
   Green JavaScript Logic
===================== */
function debounce(callback, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => callback(...args), delay);
  };
}

function filterGames(query) {
  if (!query) {
    renderGames(games);
    return;
  }
  const filtered = games.filter(game =>
    game.name.toLowerCase().includes(query)
  );
  renderGames(filtered);
}

const handleSearch = debounce(() => {
  filterGames(searchInput.value.toLowerCase());
}, 300);

/* =====================
   Featured Carousel (Text Only)
===================== */
let featuredIndex = 0;
const featuredGames = games.map(g => g.name);
setInterval(() => {
  featuredText.textContent = `Featured: ${featuredGames[featuredIndex]}`;
  featuredIndex = (featuredIndex + 1) % featuredGames.length;
}, 3000);

/* =====================
   Event Listeners
===================== */
searchInput.addEventListener("input", handleSearch);
ecoToggle.addEventListener("change", () => {
  document.body.classList.toggle("eco", ecoToggle.checked);
});

/* =====================
   Initial Render
===================== */
renderGames(games);

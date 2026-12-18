/* =========================================
   ROBLOXLIST - GAME DATABASE
========================================= */

const games = [

  {
    title: "Retro-Odyssey",
    image: "https://tr.rbxcdn.com/180DAY-0da77aca5b198b83b9f2e5cc4c1ebd7d/768/432/Image/Webp/noFilter",
    url: "https://www.roblox.com/games/15700092825/Retro-Odyssey",
    categories: ["Obby"],
    players: 0,
    rating: 88,
    clicks: 0,
    enabled: true
  },

  {
    title: "Adopt Me",
    image: "https://www.roblox.com/asset-thumbnail/image?assetId=920587237&width=420&height=420&format=png",
    url: "https://www.roblox.com/games/920587237",
    categories: ["Adventure"],
    players: 10000,
    rating: 95,
    clicks: 0,
    enabled: true
  },

  {
    title: "Brookhaven",
    image: "https://www.roblox.com/asset-thumbnail/image?assetId=4924922222&width=420&height=420&format=png",
    url: "https://www.roblox.com/games/4924922222",
    categories: ["Roleplay"],
    players: 5001,
    rating: 90,
    clicks: 0,
    enabled: true
  },

  {
    title: "Tower Of Hell",
    image: "https://static.wikia.nocookie.net/tower-of-hell/images/e/e6/MainGameIcon.png/revision/latest?cb=20220722053414",
    url: "https://www.roblox.com/games/1962086868",
    categories: ["Obby"],
    players: 2500,
    rating: 85,
    clicks: 0,
    enabled: false
  },

  {
    title: "Example Game 4",
    image: "PASTE IMAGE URL HERE",
    url: "https://www.roblox.com",
    categories: ["Roleplay", "Obby"],
    players: 5000,
    rating: 90,
    clicks: 0,
    enabled: true
  },

  {
    title: "Example Game 5",
    image: "PASTE IMAGE URL HERE",
    url: "https://www.roblox.com",
    categories: ["Roleplay", "Obby"],
    players: 5000,
    rating: 90,
    clicks: 0,
    enabled: true
  },

  {
    title: "Example Game 6",
    image: "PASTE IMAGE URL HERE",
    url: "https://www.roblox.com",
    categories: ["Roleplay", "Obby"],
    players: 5000,
    rating: 90,
    clicks: 0,
    enabled: true
  }

];


/* =========================================
   SAVE AND LOAD CLICK COUNTS
========================================= */

function loadClickCounts() {

  games.forEach(game => {

    const savedClicks = localStorage.getItem(
      "robloxlist_clicks_" + game.title
    );

    if (savedClicks !== null) {
      game.clicks = Number(savedClicks);
    }

  });

}

function saveClickCount(game) {

  localStorage.setItem(
    "robloxlist_clicks_" + game.title,
    game.clicks
  );

}


/* =========================================
   DISPLAY GAMES
========================================= */

const gameList = document.getElementById("gameList");

if (gameList) {
  gameList.style.display = "grid";
}


function renderGames() {

  if (!gameList) return;

  gameList.innerHTML = "";

  games.forEach(game => {

    // Disabled games are hidden
    if (game.enabled === false) return;

    const card = document.createElement("div");

    card.className = "game";

    card.dataset.name = game.title.toLowerCase();

    card.dataset.categories = JSON.stringify(
      game.categories.map(category => category.toLowerCase())
    );

    const categories = game.categories
      .map(category => `
        <span class="tag">
          ${escapeHTML(category)}
        </span>
      `)
      .join("");

    card.innerHTML = `
      <img
        class="game-thumbnail"
        src="${escapeHTML(game.image)}"
        alt="${escapeHTML(game.title)}"
        loading="lazy"
        onerror="this.onerror=null; this.src='https://placehold.co/400x400/222222/ffffff?text=No+Image'"
      >

      <div class="game-content">

        <h3>${escapeHTML(game.title)}</h3>

        <div class="tags">
          ${categories}
        </div>

        <div class="stats">

          <span class="players">
            ● ${Number(game.players).toLocaleString()}
            playing
          </span>

          <span class="rating">
            ★ ${Number(game.rating)}%
          </span>

        </div>

        <div class="click-count">
          ${Number(game.clicks).toLocaleString()} clicks
        </div>

        <button class="play-button">
          ▶ Play Game
        </button>

      </div>
    `;

    // Count clicks and update the display
    function handleGameClick() {

      game.clicks++;

      saveClickCount(game);

      const counter = card.querySelector(".click-count");

      if (counter) {
        counter.textContent =
          game.clicks.toLocaleString() + " clicks";
      }

      openGame(game.url);

    }

    card.querySelector(".play-button")
      .addEventListener("click", event => {

        event.stopPropagation();

        handleGameClick();

      });

    card.addEventListener("click", event => {

      if (event.target.closest("button")) return;

      handleGameClick();

    });

    gameList.appendChild(card);

  });

  applyFilters();

}


/* =========================================
   SEARCH
========================================= */

function searchGames() {
  applyFilters();
}

function filterGames() {
  applyFilters();
}

function applyFilters() {

  const searchBox =
    document.getElementById("searchBox");

  const categorySelect =
    document.getElementById("category");

  if (!searchBox || !categorySelect) return;

  const search =
    searchBox.value.trim().toLowerCase();

  const selectedCategory =
    categorySelect.value.toLowerCase();

  const cards =
    document.querySelectorAll("#gameList .game");

  cards.forEach(card => {

    const name = card.dataset.name || "";

    const categories =
      JSON.parse(card.dataset.categories || "[]");

    const matchesSearch =
      name.includes(search);

    const matchesCategory =
      selectedCategory === "all" ||
      categories.includes(selectedCategory);

    card.hidden =
      !(matchesSearch && matchesCategory);

  });

}


/* =========================================
   OPEN ROBLOX GAME
========================================= */

function openGame(url) {

  if (!url) return;

  if (!url.startsWith("https://www.roblox.com/")) {
    return;
  }

  window.open(
    url,
    "_blank",
    "noopener,noreferrer"
  );

}


/* =========================================
   SECURITY
========================================= */

function escapeHTML(value) {

  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

}


/* =========================================
   START
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  const searchBox =
    document.getElementById("searchBox");

  const categorySelect =
    document.getElementById("category");

  if (searchBox) {
    searchBox.addEventListener("input", applyFilters);
  }

  if (categorySelect) {
    categorySelect.addEventListener("change", applyFilters);
  }

  loadClickCounts();

  renderGames();

});
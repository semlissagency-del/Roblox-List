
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
    title: "League-27",
    image: "https://tr.rbxcdn.com/180DAY-d3ce785107feb719e4524b57f0692a7d/768/432/Image/Webp/noFilter",
    url: "https://www.roblox.com/games/105825682723285/League-27",
    categories: ["Adventure"],
    players: 10000,
    rating: 95,
    clicks: 0,
    enabled: true
  },

  {
    title: "Punch-legends-2X-strength",
    image: "https://tr.rbxcdn.com/180DAY-835f171e985bae91579e04fe2aba5993/256/256/Image/Webp/noFilter",
    url: "https://www.roblox.com/games/133589111937516/Punch-legends-2X-strength",
    categories: ["Roleplay"],
    players: 0,
    rating: 0,
    clicks: 0,
    enabled: true
  },

    {
    title: "Elf-Revolution-Tycoon",
    image: "https://tr.rbxcdn.com/180DAY-498f005e4978fc2d64d5af80650fc6ad/256/256/Image/Webp/noFilter",
    url: "https://www.roblox.com/games/119367321025086/Elf-Revolution-Tycoon",
    categories: ["Roleplay", "Obby"],
    players: 0,
    rating: 100,
    clicks: 0,
    enabled: true
  },

  {
    title: "Tower Of Hell",
    image: "",
    url: "https://www.roblox.com/games/1962086868",
    categories: ["Obby"],
    players: 2500,
    rating: 85,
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
    enabled: false
  },

  {
    title: "Example Game 6",
    image: "PASTE IMAGE URL HERE",
    url: "https://www.roblox.com",
    categories: ["Roleplay", "Obby"],
    players: 5000,
    rating: 90,
    clicks: 0,
    enabled: false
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

    // Hide disabled games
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

        <button class="play-button">
          ▶ Play Game
        </button>

      </div>
    `;


    /* =====================================
       COUNT GAME CLICKS
    ===================================== */

    function handleGameClick() {

      game.clicks++;

      saveClickCount(game);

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

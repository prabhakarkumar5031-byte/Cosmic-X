const PLANETS = [
  {
    name: "Mercury",
    diameter: 4879,
    distance: 0.39,
    rotation: 1407.6,
    moons: 0,
    temperature: "-173°C to 427°C",
    atmosphere: "Minimal (oxygen, sodium, hydrogen, helium)",
    dayLength: "59 Earth days",
    yearLength: "88 Earth days",
    gravity: "3.7 m/s²",
    description:
      "The smallest planet and closest to the Sun with a rocky, cratered surface. Mercury has no atmosphere and experiences extreme temperature variations.",
    funFacts: [
      "A day on Mercury lasts 59 Earth days",
      "Mercury is shrinking over time",
      "It has ice at its poles despite being closest to the Sun",
      "Only two spacecraft have ever visited Mercury"
    ],
    exploration: "NASA's MESSENGER (2011-2015) and BepiColombo (ongoing)"
  },
  {
    name: "Venus",
    diameter: 12104,
    distance: 0.72,
    rotation: -5832.5,
    moons: 0,
    temperature: "462°C average",
    atmosphere: "96.5% carbon dioxide, 3.5% nitrogen",
    dayLength: "243 Earth days (longer than its year)",
    yearLength: "225 Earth days",
    gravity: "8.87 m/s²",
    description:
      "A hot world with a dense atmosphere and runaway greenhouse effect. Venus is the hottest planet in our solar system and rotates backwards.",
    funFacts: [
      "Venus rotates backwards compared to most planets",
      "A day on Venus is longer than its year",
      "Venus is often called Earth's twin due to similar size",
      "The pressure on Venus is 90 times that of Earth"
    ],
    exploration: "Soviet Venera program, NASA Magellan (1990-1994), ESA Venus Express (2005-2014)"
  },
  {
    name: "Earth",
    diameter: 12756,
    distance: 1,
    rotation: 23.9,
    moons: 1,
    temperature: "-88°C to 58°C",
    atmosphere: "78% nitrogen, 21% oxygen, 1% other",
    dayLength: "24 hours",
    yearLength: "365.25 days",
    gravity: "9.8 m/s²",
    description: "Our home planet, the only known world to host life. Earth has liquid water, plate tectonics, and a protective magnetic field.",
    funFacts: [
      "Earth is the only planet not named after a god",
      "Earth's core is as hot as the Sun's surface",
      "99% of Earth's living space is in the oceans",
      "Earth is the densest planet in the solar system"
    ],
    exploration: "Home to human civilization and space exploration"
  },
  {
    name: "Mars",
    diameter: 6792,
    distance: 1.52,
    rotation: 24.6,
    moons: 2 (Phobos, Deimos),
    temperature: "-87°C to -5°C",
    atmosphere: "95% carbon dioxide, 2.7% nitrogen, 1.6% argon",
    dayLength: "24.6 hours",
    yearLength: "687 Earth days",
    gravity: "3.71 m/s²",
    description:
      "The Red Planet with giant volcanoes and evidence of ancient water. Mars has the largest dust storms in the solar system and the tallest mountain.",
    funFacts: [
      "Mars has the largest volcano in the solar system (Olympus Mons)",
      "Mars appears red due to iron oxide (rust) on its surface",
      "A year on Mars is almost twice as long as Earth's",
      "Mars has two tiny potato-shaped moons"
    ],
    exploration: "Multiple rovers (Sojourner, Spirit, Opportunity, Curiosity, Perseverance), landers, and orbiters"
  },
  {
    name: "Jupiter",
    diameter: 142984,
    distance: 5.2,
    rotation: 9.9,
    moons: 95 known moons,
    temperature: "-108°C average",
    atmosphere: "90% hydrogen, 10% helium",
    dayLength: "9.9 hours",
    yearLength: "12 Earth years",
    gravity: "24.79 m/s²",
    description:
      "The largest planet, a gas giant with a famous Great Red Spot storm. Jupiter acts as a 'vacuum cleaner' protecting inner planets from asteroids.",
    funFacts: [
      "Jupiter's Great Red Spot is a storm larger than Earth",
      "Jupiter has the shortest day of all planets",
      "Jupiter's moon Ganymede is larger than Mercury",
      "Jupiter generates its own heat, radiating more heat than it receives"
    ],
    exploration: "Pioneer 10/11, Voyager 1/2, Galileo orbiter (1995-2003), Juno (ongoing)"
  },
  {
    name: "Saturn",
    diameter: 120536,
    distance: 9.54,
    rotation: 10.7,
    moons: 146 known moons,
    temperature: "-139°C average",
    atmosphere: "96% hydrogen, 3% helium",
    dayLength: "10.7 hours",
    yearLength: "29 Earth years",
    gravity: "10.44 m/s²",
    description: "A gas giant best known for its stunning ring system. Saturn is less dense than water and would float in a giant bathtub.",
    funFacts: [
      "Saturn's rings are made of ice and rock particles",
      "Saturn is the least dense planet - it would float in water",
      "Saturn's moon Titan has thick atmosphere and liquid lakes",
      "Saturn has hexagonal storm at its north pole"
    ],
    exploration: "Pioneer 11, Voyager 1/2, Cassini-Huygens (2004-2017)"
  },
  {
    name: "Uranus",
    diameter: 51118,
    distance: 19.2,
    rotation: -17.2,
    moons: 27 known moons,
    temperature: "-197°C average",
    atmosphere: "82.5% hydrogen, 15.2% helium, 2.3% methane",
    dayLength: "17.2 hours",
    yearLength: "84 Earth years",
    gravity: "8.87 m/s²",
    description:
      "An ice giant that rotates on its side with a pale blue-green color. Uranus has faint rings and extreme seasons lasting 21 years.",
    funFacts: [
      "Uranus rotates on its side at a 98-degree angle",
      "Uranus has 27 named moons, all named after Shakespeare characters",
      "Uranus was the first planet discovered with a telescope",
      "Uranus has faint rings that were discovered in 1977"
    ],
    exploration: "Voyager 2 (1986 flyby)"
  },
  {
    name: "Neptune",
    diameter: 49528,
    distance: 30.06,
    rotation: 16.1,
    moons: 16 known moons,
    temperature: "-201°C average",
    atmosphere: "80% hydrogen, 19% helium, 1% methane",
    dayLength: "16.1 hours",
    yearLength: "165 Earth years",
    gravity: "11.15 m/s²",
    description:
      "A deep blue ice giant with supersonic winds and storms. Neptune has the fastest winds in the solar system, reaching speeds of 2,100 km/h.",
    funFacts: [
      "Neptune has the fastest winds in the solar system",
      "Neptune was discovered through mathematical predictions",
      "Neptune's moon Triton orbits backwards",
      "A year on Neptune lasts 165 Earth years"
    ],
    exploration: "Voyager 2 (1989 flyby)"
  },
];

function getFavoritePlanets() {
  try {
    return JSON.parse(localStorage.getItem("cosmic_favorite_planets") || "[]");
  } catch {
    return [];
  }
}

function saveFavoritePlanets(list) {
  localStorage.setItem("cosmic_favorite_planets", JSON.stringify(list));
}

function renderPlanets(filter = "") {
  console.log("renderPlanets called with filter:", filter);
  const grid = document.getElementById("planetGrid");
  if (!grid) {
    console.error("planetGrid element not found");
    return;
  }
  const favs = getFavoritePlanets();

  const term = filter.trim().toLowerCase();
  const items = PLANETS.filter((p) =>
    p.name.toLowerCase().includes(term)
  );

  console.log("Filtered planets:", items);
  console.log("Grid element:", grid);

  // Simple test - just show planet names first
  if (items.length === 0) {
    grid.innerHTML = "<p>No planets found</p>";
    return;
  }

  grid.innerHTML = items
    .map((p) => {
      const fav = favs.includes(p.name);
      return `
      <article class="planet-card">
        <h3 class="planet-card__name">${p.name}</h3>
        <p class="planet-card__meta">Diameter: ${p.diameter.toLocaleString()} km</p>
        <p class="planet-card__meta">Distance: ${p.distance} AU</p>
        <p class="planet-card__meta">Moons: ${p.moons}</p>
        <div class="planet-card__actions">
          <button class="btn btn--ghost btn--sm" data-planet="${p.name}" data-role="learn">Learn more</button>
          <button class="planet-card__fav" data-planet="${p.name}" data-role="fav">
            ${fav ? "★" : "☆"}
          </button>
        </div>
      </article>`;
    })
    .join("");
    
  console.log("Planets rendered successfully");
  console.log("Grid HTML:", grid.innerHTML);
}

function renderTable() {
  const tbody = document.querySelector("#planetTable tbody");
  if (!tbody) return;
  tbody.innerHTML = PLANETS.map(
    (p) => `
      <tr>
        <td>${p.name}</td>
        <td>${p.diameter.toLocaleString()}</td>
        <td>${p.distance}</td>
        <td>${p.rotation}</td>
      </tr>`
  ).join("");
}

function openPlanetModal(name) {
  const modal = document.getElementById("planetModal");
  const content = document.getElementById("planetModalContent");
  const data = PLANETS.find((p) => p.name === name);
  if (!modal || !content || !data) return;

  content.innerHTML = `
    <h2>${data.name}</h2>
    <p>${data.description}</p>
    
    <div class="planet-details">
      <h3>Physical Characteristics</h3>
      <div class="detail-grid">
        <div class="detail-item">
          <strong>Diameter:</strong> ${data.diameter.toLocaleString()} km
        </div>
        <div class="detail-item">
          <strong>Distance from Sun:</strong> ${data.distance} AU
        </div>
        <div class="detail-item">
          <strong>Moons:</strong> ${data.moons}
        </div>
        <div class="detail-item">
          <strong>Gravity:</strong> ${data.gravity}
        </div>
        <div class="detail-item">
          <strong>Temperature:</strong> ${data.temperature}
        </div>
        <div class="detail-item">
          <strong>Atmosphere:</strong> ${data.atmosphere}
        </div>
        <div class="detail-item">
          <strong>Day Length:</strong> ${data.dayLength}
        </div>
        <div class="detail-item">
          <strong>Year Length:</strong> ${data.yearLength}
        </div>
      </div>
    </div>
    
    <div class="planet-facts">
      <h3>Fun Facts</h3>
      <ul>
        ${data.funFacts.map(fact => `<li>${fact}</li>`).join('')}
      </ul>
    </div>
    
    <div class="planet-exploration">
      <h3>Space Exploration</h3>
      <p>${data.exploration}</p>
    </div>
  `;

  modal.classList.add("modal--open");
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove("modal--open");
}

// Initialize immediately when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  console.log("Planets script loading...");
  console.log("PLANETS data:", PLANETS);
  
  // Small delay to ensure DOM is fully loaded
  setTimeout(() => {
    renderPlanets();
    renderTable();
    setupEventListeners();
    console.log("Planets script loaded successfully");
  }, 100);
});

function setupEventListeners() {
  const search = document.getElementById("planetSearch");
  if (search) {
    search.addEventListener("input", () => {
      renderPlanets(search.value || "");
    });
  }

  const grid = document.getElementById("planetGrid");
  if (grid) {
    grid.addEventListener("click", (e) => {
      const target = e.target.closest("button");
      if (!target) return;
      const role = target.getAttribute("data-role");
      const name = target.getAttribute("data-planet");
      if (!name) return;

      if (role === "learn") {
        openPlanetModal(name);
      } else if (role === "fav") {
        const favs = getFavoritePlanets();
        const idx = favs.indexOf(name);
        if (idx === -1) favs.push(name);
        else favs.splice(idx, 1);
        saveFavoritePlanets(favs);
        renderPlanets(search ? search.value : "");
      }
    });
  }

  document.querySelectorAll("[data-close='planetModal']").forEach((el) => {
    el.addEventListener("click", () => closeModal("planetModal"));
  });
}

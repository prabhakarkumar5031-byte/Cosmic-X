// Simple test version - no complex data, just basic functionality
const TEST_PLANETS = [
  { 
    name: "Mercury", 
    diameter: 4879, 
    distance: 0.39, 
    moons: 0,
    description: "The smallest planet and closest to the Sun with a rocky, cratered surface.",
    temperature: "-173°C to 427°C",
    atmosphere: "Minimal (oxygen, sodium, hydrogen, helium)",
    dayLength: "59 Earth days",
    yearLength: "88 Earth days",
    gravity: "3.7 m/s²"
  },
  { 
    name: "Venus", 
    diameter: 12104, 
    distance: 0.72, 
    moons: 0,
    description: "A hot world with a dense atmosphere and runaway greenhouse effect.",
    temperature: "462°C average",
    atmosphere: "96.5% carbon dioxide, 3.5% nitrogen",
    dayLength: "243 Earth days (longer than its year)",
    yearLength: "225 Earth days",
    gravity: "8.87 m/s²"
  },
  { 
    name: "Earth", 
    diameter: 12756, 
    distance: 1, 
    moons: 1,
    description: "Our home planet, the only known world to host life.",
    temperature: "-88°C to 58°C",
    atmosphere: "78% nitrogen, 21% oxygen, 1% other",
    dayLength: "24 hours",
    yearLength: "365.25 days",
    gravity: "9.8 m/s²"
  },
  { 
    name: "Mars", 
    diameter: 6792, 
    distance: 1.52, 
    moons: 2,
    description: "The Red Planet with giant volcanoes and evidence of ancient water.",
    temperature: "-87°C to -5°C",
    atmosphere: "95% carbon dioxide, 2.7% nitrogen, 1.6% argon",
    dayLength: "24.6 hours",
    yearLength: "687 Earth days",
    gravity: "3.71 m/s²"
  },
  { 
    name: "Jupiter", 
    diameter: 142984, 
    distance: 5.2, 
    moons: 95,
    description: "The largest planet, a gas giant with a famous Great Red Spot storm.",
    temperature: "-108°C average",
    atmosphere: "90% hydrogen, 10% helium",
    dayLength: "9.9 hours",
    yearLength: "12 Earth years",
    gravity: "24.79 m/s²"
  },
  { 
    name: "Saturn", 
    diameter: 120536, 
    distance: 9.54, 
    moons: 146,
    description: "A gas giant best known for its stunning ring system.",
    temperature: "-139°C average",
    atmosphere: "96% hydrogen, 3% helium",
    dayLength: "10.7 hours",
    yearLength: "29 Earth years",
    gravity: "10.44 m/s²"
  },
  { 
    name: "Uranus", 
    diameter: 51118, 
    distance: 19.2, 
    moons: 27,
    description: "An ice giant that rotates on its side with a pale blue-green color.",
    temperature: "-197°C average",
    atmosphere: "82.5% hydrogen, 15.2% helium, 2.3% methane",
    dayLength: "17.2 hours",
    yearLength: "84 Earth years",
    gravity: "8.87 m/s²"
  },
  { 
    name: "Neptune", 
    diameter: 49528, 
    distance: 30.06, 
    moons: 16,
    description: "A deep blue ice giant with supersonic winds and storms.",
    temperature: "-201°C average",
    atmosphere: "80% hydrogen, 19% helium, 1% methane",
    dayLength: "16.1 hours",
    yearLength: "165 Earth years",
    gravity: "11.15 m/s²"
  }
];

function renderTestPlanets() {
  console.log("=== PLANETS TEST START ===");
  console.log("TEST_PLANETS data:", TEST_PLANETS);
  
  const grid = document.getElementById("planetGrid");
  console.log("Grid element found:", !!grid);
  
  if (!grid) {
    console.error("ERROR: planetGrid element not found!");
    document.body.innerHTML += "<div style='color: red; padding: 20px;'>ERROR: planetGrid element not found!</div>";
    return;
  }

  console.log("Rendering planets...");
  
  // Use the same CSS classes as other cards
  grid.innerHTML = TEST_PLANETS.map(planet => `
    <article class="planet-card card card--glass">
      <h3 class="planet-card__name">${planet.name}</h3>
      <p class="planet-card__meta">Diameter: ${planet.diameter.toLocaleString()} km</p>
      <p class="planet-card__meta">Distance: ${planet.distance} AU</p>
      <p class="planet-card__meta">Moons: ${planet.moons}</p>
      <div class="planet-card__actions">
        <button class="btn btn--ghost btn--sm" data-planet="${planet.name}" data-role="learn" onclick="openPlanetModal('${planet.name}')">Learn more</button>
        <button class="planet-card__fav" data-planet="${planet.name}" data-role="fav">
          ☆
        </button>
      </div>
    </article>
  `).join('');
  
  console.log("Planets rendered successfully!");
  console.log("Grid HTML length:", grid.innerHTML.length);
  console.log("=== PLANETS TEST END ===");
}

function openPlanetModal(name) {
  console.log("Opening modal for:", name);
  const modal = document.getElementById("planetModal");
  const content = document.getElementById("planetModalContent");
  const data = TEST_PLANETS.find((p) => p.name === name);
  
  if (!modal || !content || !data) {
    console.error("Modal elements not found or planet data missing");
    return;
  }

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
  `;

  modal.classList.add("modal--open");
}

// Test immediately when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderTestPlanets);
} else {
  renderTestPlanets();
}

// Also test after a short delay
setTimeout(renderTestPlanets, 500);

// Modal close functionality
document.addEventListener('click', (e) => {
  if (e.target.hasAttribute('data-close') || e.target.classList.contains('modal__backdrop')) {
    const modal = document.getElementById('planetModal');
    if (modal) {
      modal.classList.remove('modal--open');
    }
  }
});

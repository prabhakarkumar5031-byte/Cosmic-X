const ASTRONAUTS = [
  {
    name: "Neil Armstrong",
    role: "Apollo 11 Commander",
    fact: "First human to walk on the Moon.",
  },
  {
    name: "Kalpana Chawla",
    role: "NASA Astronaut",
    fact: "First woman of Indian origin in space.",
  },
  {
    name: "Yuri Gagarin",
    role: "Vostok 1 Cosmonaut",
    fact: "First human in space.",
  },
  {
    name: "Sunita Williams",
    role: "NASA Astronaut",
    fact: "Held records for most spacewalk time by a woman.",
  },
  {
    name: "Rakesh Sharma",
    role: "Indian Cosmonaut",
    fact: "First Indian citizen in space.",
  },
];

const SPACE_FACTS = [
  "A day on Venus is longer than a year on Venus.",
  "There are more trees on Earth than stars in the Milky Way (possibly).",
  "Neutron stars can spin at hundreds of times per second.",
  "A teaspoon of a neutron star would weigh about a billion tons.",
];

window.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("astronautGrid");
  const factsList = document.getElementById("spaceFacts");
  const track = document.getElementById("carouselTrack");

  if (grid) {
    grid.innerHTML = ASTRONAUTS.map(
      (a) => `
        <article class="astronaut-card">
          <div class="astronaut-card__inner">
            <div class="astronaut-card__face">
              <h3 class="astronaut-card__name">${a.name}</h3>
              <p class="astronaut-card__role">${a.role}</p>
              <p>${a.fact}</p>
            </div>
            <div class="astronaut-card__face astronaut-card__face--back">
              <p>${a.name} has played a key role in shaping human space exploration history.</p>
            </div>
          </div>
        </article>`
    ).join("");
  }

  if (factsList) {
    factsList.innerHTML = SPACE_FACTS.map((f) => `<li>• ${f}</li>`).join("");
  }

  if (track) {
    const inner = document.createElement("div");
    inner.className = "carousel__inner";
    inner.innerHTML = ASTRONAUTS.map(
      (a) => `<div class="carousel__item">${a.name}: ${a.fact}</div>`
    ).join("");
    track.appendChild(inner);

    let index = 0;
    const max = ASTRONAUTS.length;

    function updateCarousel() {
      inner.style.transform = `translateX(-${index * 100}%)`;
    }

    document
      .querySelectorAll(".carousel__control")
      .forEach((btn) => {
        btn.addEventListener("click", () => {
          const dir = btn.getAttribute("data-dir");
          if (dir === "next") index = (index + 1) % max;
          else index = (index - 1 + max) % max;
          updateCarousel();
        });
      });

    setInterval(() => {
      index = (index + 1) % max;
      updateCarousel();
    }, 5000);
  }
});

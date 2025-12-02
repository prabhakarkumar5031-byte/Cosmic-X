document.addEventListener("DOMContentLoaded", () => {
  const detail = document.getElementById("planetDetail");
  const system = document.getElementById("solarSystem");
  if (system && detail) {
    system.addEventListener("click", (e) => {
      const btn = e.target.closest(".explore__planet");
      if (!btn) return;
      const name = btn.getAttribute("data-name");
      const match = PLANETS?.find?.((p) => p.name === name);
      if (!match) {
        detail.innerHTML = `<h3>${name}</h3><p>No data available.</p>`;
        return;
      }
      detail.innerHTML = `
        <h3>${match.name}</h3>
        <p>${match.description || ""}</p>
        <p><strong>Diameter:</strong> ${match.diameter.toLocaleString()} km</p>
        <p><strong>Distance:</strong> ${match.distance} AU</p>
      `;
    });
  }

  fetchMarsRoverPhotos("marsPhotos");
});

document.addEventListener("DOMContentLoaded", () => {
  const stage = document.getElementById("stageSelect");
  const fuel = document.getElementById("fuelSelect");
  const payload = document.getElementById("payloadSelect");
  const rocket = document.getElementById("rocketSprite");
  const launchBtn = document.getElementById("launchBtn");

  if (!stage || !fuel || !payload || !rocket || !launchBtn) return;

  function describeRocket() {
    return `${stage.value} stage, ${fuel.value} fuel, ${payload.value} payload`;
  }

  launchBtn.addEventListener("click", () => {
    rocket.classList.remove("rocket__sprite--launch");
    // Force reflow to restart animation
    void rocket.offsetWidth;
    rocket.classList.add("rocket__sprite--launch");
    alert(`Launching a rocket with ${describeRocket()}!`);
  });
});

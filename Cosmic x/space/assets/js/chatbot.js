const BOT_RESPONSES = [
  {
    match: /planet|planets/i,
    text: "Our solar system has 8 planets. Visit the Planets page to explore them all.",
  },
  {
    match: /mission|apollo|isro|spacex|webb/i,
    text: "Check the Missions page for Apollo, ISRO, SpaceX and James Webb highlights.",
  },
  {
    match: /astronaut|who/i,
    text: "The Astronauts page shows pioneers like Neil Armstrong, Kalpana Chawla and more.",
  },
  {
    match: /hello|hi|hey/i,
    text: "Hello! I am a frontend-only mock chatbot. I don't call real AI APIs.",
  },
];

function getBotReply(message) {
  for (const rule of BOT_RESPONSES) {
    if (rule.match.test(message)) return rule.text;
  }
  return "I don't know that yet, but you can explore the other pages for more info!";
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("chatForm");
  const input = document.getElementById("chatInput");
  const messages = document.getElementById("chatMessages");
  if (!form || !input || !messages) return;

  function addMessage(text, type) {
    const div = document.createElement("div");
    div.className = `chat__message chat__message--${type}`;
    div.textContent = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const value = input.value.trim();
    if (!value) return;
    addMessage(value, "user");
    input.value = "";

    setTimeout(() => {
      addMessage(getBotReply(value), "bot");
    }, 300);
  });

  addMessage("Ask me something about space!", "bot");
});

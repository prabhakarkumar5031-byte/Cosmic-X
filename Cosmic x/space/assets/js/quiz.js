const QUIZ_QUESTIONS = [
  {
    q: "Which planet is known as the Red Planet?",
    options: ["Mars", "Jupiter", "Venus", "Mercury"],
    answer: 0,
  },
  {
    q: "What does NASA stand for?",
    options: [
      "National Aeronautics and Space Administration",
      "North American Space Alliance",
      "National Aerospace Security Agency",
      "New Age Space Agency",
    ],
    answer: 0,
  },
  {
    q: "Which telescope succeeded Hubble as the next-generation space telescope?",
    options: [
      "Chandra",
      "James Webb Space Telescope",
      "Spitzer",
      "Kepler",
    ],
    answer: 1,
  },
  {
    q: "How many planets are there in our solar system?",
    options: ["7", "8", "9", "10"],
    answer: 1,
  },
  {
    q: "What is the name of our galaxy?",
    options: ["Andromeda", "Whirlpool", "Milky Way", "Sombrero"],
    answer: 2,
  },
];

let quizIndex = 0;
let score = 0;
let selected = null;
const answersReview = [];

window.addEventListener("DOMContentLoaded", () => {
  const qEl = document.getElementById("quizQuestion");
  const optEl = document.getElementById("quizOptions");
  const nextBtn = document.getElementById("nextQuestion");
  const progressEl = document.getElementById("quizProgress");
  const resultEl = document.getElementById("quizResult");
  const scoreText = document.getElementById("scoreText");
  const reviewEl = document.getElementById("quizReview");

  function renderQuestion() {
    const item = QUIZ_QUESTIONS[quizIndex];
    qEl.textContent = item.q;
    selected = null;
    optEl.innerHTML = item.options
      .map(
        (opt, i) => `
        <button class="quiz__option" data-index="${i}">${opt}</button>`
      )
      .join("");
    progressEl.textContent = `Question ${
      quizIndex + 1
    } of ${QUIZ_QUESTIONS.length}`;
  }

  optEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".quiz__option");
    if (!btn) return;
    selected = parseInt(btn.getAttribute("data-index"), 10);
    document
      .querySelectorAll(".quiz__option")
      .forEach((b) => b.classList.remove("quiz__option--selected"));
    btn.classList.add("quiz__option--selected");
  });

  nextBtn.addEventListener("click", () => {
    if (selected === null) {
      alert("Please select an answer.");
      return;
    }
    const current = QUIZ_QUESTIONS[quizIndex];
    if (selected === current.answer) {
      score++;
    } else {
      answersReview.push({
        question: current.q,
        selected: current.options[selected],
        correct: current.options[current.answer],
      });
    }
    quizIndex++;
    if (quizIndex >= QUIZ_QUESTIONS.length) {
      document.getElementById("quizCard").style.display = "none";
      resultEl.hidden = false;
      const percent = Math.round((score / QUIZ_QUESTIONS.length) * 100);
      let current = 0;
      const anim = setInterval(() => {
        current++;
        scoreText.textContent = `${current}% correct`;
        if (current >= percent) clearInterval(anim);
      }, 20);

      if (reviewEl) {
        if (!answersReview.length) {
          reviewEl.textContent = "Perfect score! You answered every question correctly.";
        } else {
          reviewEl.innerHTML =
            "<h4>Review</h4>" +
            answersReview
              .map(
                (r) =>
                  `<p><strong>Q:</strong> ${r.question}<br/><strong>Your answer:</strong> ${
                    r.selected || "(no answer)"
                  }<br/><strong>Correct answer:</strong> ${r.correct}</p>`
              )
              .join("");
        }
      }
      return;
    }
    renderQuestion();
  });

  renderQuestion();
});

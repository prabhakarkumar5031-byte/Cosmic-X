const STORAGE_USERS_KEY = "cosmic_users";
const STORAGE_CURRENT_KEY = "cosmic_current_user";

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_USERS_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
}

function setCurrentUser(user, remember) {
  const payload = { ...user, lastLogin: new Date().toISOString(), remember };
  localStorage.setItem(STORAGE_CURRENT_KEY, JSON.stringify(payload));
}

function getCurrentUser() {
  try {
    const raw = localStorage.getItem(STORAGE_CURRENT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function logoutUser() {
  localStorage.removeItem(STORAGE_CURRENT_KEY);
  window.location.href = "login.html";
}

function validatePasswordStrength(pw) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score;
}

function setupSignup() {
  const form = document.getElementById("signupForm");
  if (!form) return;

  const nameEl = document.getElementById("signupName");
  const emailEl = document.getElementById("signupEmail");
  const pwEl = document.getElementById("signupPassword");
  const imgEl = document.getElementById("profileImage");
  const strengthBar = document.getElementById("strengthBar");
  const strengthLabel = document.getElementById("strengthLabel");

  function updateStrength() {
    const score = validatePasswordStrength(pwEl.value || "");
    const widths = ["0%", "25%", "50%", "75%", "100%"];
    const labels = [
      "Too weak",
      "Very weak",
      "Weak",
      "Good",
      "Strong",
    ];
    const idx = Math.min(score, 4);
    if (strengthBar) {
      strengthBar.style.setProperty("--strength-width", widths[idx]);
    }
    if (strengthLabel) strengthLabel.textContent = labels[idx];
  }

  if (pwEl) {
    pwEl.addEventListener("input", updateStrength);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = nameEl.value.trim();
    const email = emailEl.value.trim().toLowerCase();
    const pw = pwEl.value;

    let hasError = false;

    const nameErr = document.getElementById("signupNameError");
    const emailErr = document.getElementById("signupEmailError");
    const pwErr = document.getElementById("signupPasswordError");

    nameErr.textContent = "";
    emailErr.textContent = "";
    pwErr.textContent = "";

    if (!name) {
      nameErr.textContent = "Name is required.";
      hasError = true;
    }

    if (!email) {
      emailErr.textContent = "Email is required.";
      hasError = true;
    } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      emailErr.textContent = "Enter a valid email.";
      hasError = true;
    }

    const users = getUsers();
    if (users.some((u) => u.email === email)) {
      emailErr.textContent = "An account with this email already exists.";
      hasError = true;
    }

    const score = validatePasswordStrength(pw);
    if (score < 2) {
      pwErr.textContent = "Use a stronger password (8+ chars, numbers, symbols).";
      hasError = true;
    }

    if (hasError) return;

    const newUser = {
      name,
      email,
      password: pw,
      avatar: imgEl.value.trim() || "",
    };

    users.push(newUser);
    saveUsers(users);
    alert("Signup successful! You can now log in.");
    window.location.href = "login.html";
  });
}

function setupLogin() {
  const form = document.getElementById("loginForm");
  if (!form) return;

  const emailEl = document.getElementById("loginEmail");
  const pwEl = document.getElementById("loginPassword");
  const rememberEl = document.getElementById("rememberMe");
  const otpBtn = document.getElementById("mockOtpBtn");
  const otpSection = document.getElementById("otpSection");
  const otpInput = document.getElementById("otpInput");

  const emailErr = document.getElementById("loginEmailError");
  const pwErr = document.getElementById("loginPasswordError");
  const otpErr = document.getElementById("otpError");

  otpBtn.addEventListener("click", () => {
    otpSection.hidden = false;
    otpErr.textContent = "";
    alert("OTP 0000 sent (simulation).");
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    emailErr.textContent = "";
    pwErr.textContent = "";
    otpErr.textContent = "";

    const email = emailEl.value.trim().toLowerCase();
    const pw = pwEl.value;

    if (!email) {
      emailErr.textContent = "Email is required.";
      return;
    }
    if (!pw) {
      pwErr.textContent = "Password is required.";
      return;
    }

    if (!otpSection.hidden && otpInput.value !== "0000") {
      otpErr.textContent = "Invalid OTP (use 0000).";
      return;
    }

    const users = getUsers();
    const match = users.find((u) => u.email === email && u.password === pw);

    if (!match) {
      pwErr.textContent = "Invalid email or password.";
      return;
    }

    setCurrentUser(match, !!rememberEl.checked);
    window.location.href = "dashboard.html";
  });
}

function setupPasswordToggles() {
  document.querySelectorAll(".auth__toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");
      const input = document.getElementById(targetId);
      if (!input) return;
      const isPw = input.type === "password";
      input.type = isPw ? "text" : "password";
      btn.textContent = isPw ? "Hide" : "Show";
    });
  });
}

window.addEventListener("DOMContentLoaded", () => {
  setupSignup();
  setupLogin();
  setupPasswordToggles();
});

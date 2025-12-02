document.addEventListener("DOMContentLoaded", () => {
  hidePreloader();
  setupNavbar();
  setupTypingEffect();
  setupAuthNav();
  setupUserMenu();
});

function hidePreloader() {
  const preloader = document.getElementById("preloader");
  if (!preloader) return;
  setTimeout(() => {
    preloader.style.opacity = "0";
    preloader.style.pointerEvents = "none";
    setTimeout(() => preloader.remove(), 400);
  }, 700);
}

function setupNavbar() {
  const nav = document.getElementById("mainNavbar");
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");

  if (toggle && links) {
    toggle.addEventListener("click", () => {
      links.classList.toggle("navbar__links--open");
    });
  }

  window.addEventListener("scroll", () => {
    if (!nav) return;
    const scrolled = window.scrollY > 20;
    nav.style.boxShadow = scrolled
      ? "0 14px 40px rgba(0,0,0,0.65)"
      : "none";
  });
}

function setupUserMenu() {
  const toggle = document.getElementById("userMenuToggle");
  const dropdown = document.getElementById("userMenuDropdown");
  if (!toggle || !dropdown) return;

  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdown.classList.toggle("navbar__user-dropdown--open");
  });

  document.addEventListener("click", () => {
    dropdown.classList.remove("navbar__user-dropdown--open");
  });
}

function setupAuthNav() {
  const navLinks = document.getElementById("navLinks");
  if (!navLinks) return;

  let loggedIn = false;
  try {
    loggedIn = !!localStorage.getItem("cosmic_current_user");
  } catch {
    loggedIn = false;
  }

  // If already logged in and on the home page, go straight to dashboard
  const path = window.location.pathname || "";
  if (loggedIn && (path.endsWith("index.html") || path === "/")) {
    window.location.href = "dashboard.html";
    return;
  }

  const links = Array.from(navLinks.querySelectorAll("a"));
  const loginLikeHrefs = ["login.html", "signup.html", "index.html"];

  if (!loggedIn) {
    // Guest: only show Home + Login/Signup if present
    links.forEach((link) => {
      const href = link.getAttribute("href") || "";
      const shouldShow = loginLikeHrefs.some((h) => href.endsWith(h));
      link.style.display = shouldShow ? "" : "none";
    });
    return;
  }

  // Logged in: show all links
  links.forEach((link) => {
    link.style.display = "";
  });

  // When logged in, hide the Home link (index.html), hide Login, and ensure Dashboard link is visible
  const authLink = document.getElementById("navAuth");
  const dashboardLink = document.getElementById("navDashboard");
  const homeLink = links.find((l) =>
    (l.getAttribute("href") || "").endsWith("index.html")
  );

  if (homeLink) {
    homeLink.style.display = "none";
  }
  if (authLink) {
    authLink.style.display = "none";
  }
  if (dashboardLink) {
    dashboardLink.style.display = "";
  }
}

function setupTypingEffect() {
  const el = document.getElementById("typingText");
  if (!el) return;

  let texts;
  try {
    texts = JSON.parse(el.getAttribute("data-texts") || "[]");
  } catch (e) {
    texts = [];
  }
  if (!texts.length) return;

  let index = 0;
  let charIndex = 0;
  let deleting = false;

  function type() {
    const current = texts[index];

    if (!deleting) {
      charIndex++;
      if (charIndex === current.length + 4) {
        deleting = true;
        setTimeout(type, 800);
        return;
      }
    } else {
      charIndex--;
      if (charIndex === 0) {
        deleting = false;
        index = (index + 1) % texts.length;
      }
    }

    el.textContent = current.slice(0, Math.max(charIndex, 0));
    setTimeout(type, deleting ? 40 : 70);
  }

  type();
}

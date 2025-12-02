const STORAGE_CURRENT_KEY = "cosmic_current_user";

// Pages that don't require authentication
const PUBLIC_PAGES = [
  "index.html",
  "login.html", 
  "register.html",
  "about.html",
  "contact.html",
  "faq.html"
];

function isUserLoggedIn() {
  try {
    const raw = localStorage.getItem(STORAGE_CURRENT_KEY);
    return !!raw;
  } catch {
    return false;
  }
}

function isPublicPage() {
  const currentPath = window.location.pathname;
  const currentPage = currentPath.split('/').pop() || 'index.html';
  return PUBLIC_PAGES.includes(currentPage);
}

document.addEventListener("DOMContentLoaded", () => {
  // Only check authentication for protected pages
  if (!isPublicPage() && !isUserLoggedIn()) {
    window.location.href = "login.html";
  }
});

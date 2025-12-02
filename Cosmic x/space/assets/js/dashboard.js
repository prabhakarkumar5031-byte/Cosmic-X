// Initialize dashboard when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  // Get current user data
  const user = getCurrentUser();
  
  // Redirect to login if no user is found
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  // Set user data
  const name = user.name || "Explorer";
  const lastLogin = user.lastLogin
    ? new Date(user.lastLogin).toLocaleString()
    : "First mission";

  // Get DOM elements for personalized welcome
  const welcomeTitle = document.getElementById("welcomeTitle");
  const welcomeSubtitle = document.getElementById("welcomeSubtitle");

  // Update welcome text with user name
  if (welcomeTitle) welcomeTitle.textContent = `Welcome back, ${name}!`;
  if (welcomeSubtitle) welcomeSubtitle.textContent = "Your cosmic control center is ready.";

  // Initialize other dashboard components (if elements exist)
  renderFavoritePlanets();

  // Set up logout button if it exists
  if (logoutBtn) {
    logoutBtn.addEventListener("click", (e) => {
      e.preventDefault();
      logoutUser();
      window.location.href = "login.html";
    });
  }

});

// Helper function to get current user from localStorage
function getCurrentUser() {
  try {
    const userData = localStorage.getItem('cosmic_current_user');
    if (!userData) return null;
    
    const user = JSON.parse(userData);
    
    // Initialize user properties if they don't exist
    if (!user.joinDate) {
      user.joinDate = new Date().toISOString();
      localStorage.setItem('cosmic_current_user', JSON.stringify(user));
    }
    
    return user;
  } catch (error) {
    console.error("Error getting user data:", error);
    return null;
  }
}

// Logout function
function logoutUser() {
  try {
    // Clear user session
    localStorage.removeItem('cosmic_current_user');
  } catch (error) {
    console.error("Error during logout:", error);
  }
}

function renderFavoritePlanets() {
  const list = document.getElementById("favoritePlanets");
  if (!list) return;
  let favs = [];
  try {
    favs = JSON.parse(localStorage.getItem("cosmic_favorite_planets") || "[]");
  } catch {
    favs = [];
  }
  if (!favs.length) {
    list.innerHTML = "<li>No favorites yet.</li>";
    return;
  }
  list.innerHTML = favs
    .map((p) => `<li>★ ${p}</li>`)
    .join("");
}

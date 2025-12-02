// Run this in browser console to set test user data
localStorage.setItem('cosmic_current_user', JSON.stringify({
  name: "Space Explorer",
  email: "explorer@cosmic.com",
  joinDate: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(), // 12 days ago
  lastLogin: new Date().toISOString(),
  completedMissions: ["Mission 1", "Mission 2", "Mission 3", "Mission 4", "Mission 5", "Mission 6", "Mission 7", "Mission 8"],
  avatar: null
}));

console.log('Test user data set! Refresh the page to see changes.');
location.reload();

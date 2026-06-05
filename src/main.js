// src/main.js
import { router } from './modules/router.js';
import { sessionManager } from './modules/sessionManager.js';
import { loginPage } from './pages/loginPage.js';
import { dashboardPage } from './pages/dashboardPage.js';
import { projectsPage } from './pages/projectsPage.js';
import { notFoundPage } from './pages/notFoundPage.js';

// Register routes
router.register('/login', loginPage);
router.register('/dashboard', dashboardPage, true);
router.register('/projects', projectsPage, true);
router.register('/not-found', notFoundPage);

// Set app container
router.setContainer('app');

// Initialize the app
function initializeApp() {
  // Check if user is logged in
  const isLoggedIn = sessionManager.isSessionActive();
  
  // Set initial route
  const initialRoute = isLoggedIn ? '/dashboard' : '/login';
  router.navigate(initialRoute);
}

// Handle navigation using back/forward buttons
window.addEventListener('popstate', () => {
  const route = router.getCurrentRoute();
  router.navigate(route || '/login');
});

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  initializeApp();
}

// Make router available globally for debugging
window.router = router;
window.sessionManager = sessionManager;

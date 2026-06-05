// modules/router.js
import { sessionManager } from './sessionManager.js';
import { permissions } from './permissions.js';

export const router = {
  routes: new Map(),
  currentRoute: null,
  appContainer: null,

  register(path, component, requiresAuth = false, requiredRole = null) {
    this.routes.set(path, { 
      component, 
      requiresAuth, 
      requiredRole 
    });
  },

  setContainer(containerId) {
    this.appContainer = document.getElementById(containerId);
  },

  async navigate(path) {
    const route = this.routes.get(path);

    // If route doesn't exist, show 404
    if (!route) {
      this.currentRoute = '/not-found';
      return this.render('/not-found');
    }

    // Check authentication
    if (route.requiresAuth && !sessionManager.isSessionActive()) {
      this.currentRoute = '/login';
      return this.render('/login');
    }

    // Check role permission
    if (route.requiredRole) {
      const userRole = sessionManager.getUserRole();
      if (userRole !== route.requiredRole) {
        // Redirect to appropriate page based on role
        const defaultRoute = userRole === 'manager' ? '/dashboard' : '/projects';
        this.currentRoute = defaultRoute;
        return this.render(defaultRoute);
      }
    }

    this.currentRoute = path;
    return this.render(path);
  },

  render(path) {
    const route = this.routes.get(path);
    if (!route) return;

    try {
      const content = route.component.render();
      this.appContainer.innerHTML = '';
      this.appContainer.appendChild(content);

      // Trigger route-specific setup if available
      if (route.component.setup) {
        route.component.setup();
      }
    } catch (error) {
      console.error('Error rendering route:', error);
      this.appContainer.innerHTML = `<div class="error-container"><p>Error loading page: ${error.message}</p></div>`;
    }
  },

  getCurrentRoute() {
    return this.currentRoute;
  }
};

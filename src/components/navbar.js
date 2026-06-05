// components/navbar.js
import { sessionManager } from '../modules/sessionManager.js';
import { router } from '../modules/router.js';
import { permissions } from '../modules/permissions.js';

export const navbar = {
  render() {
    const user = sessionManager.getCurrentUser();
    const container = document.createElement('nav');
    container.className = 'navbar';
    
    container.innerHTML = `
      <div class="navbar-container">
        <div class="navbar-brand">
          <h2>Project Manager</h2>
        </div>
        
        <div class="navbar-menu">
          <button class="nav-link" id="dashboardLink">Dashboard</button>
          <button class="nav-link" id="projectsLink">Projects</button>
        </div>
        
        <div class="navbar-user">
          <span class="user-info">
            <strong>${user.name}</strong>
            <small>${user.role}</small>
          </span>
          <button id="logoutBtn" class="btn btn-danger btn-small">Logout</button>
        </div>
      </div>
    `;

    return container;
  },

  setup() {
    const dashboardLink = document.getElementById('dashboardLink');
    const projectsLink = document.getElementById('projectsLink');
    const logoutBtn = document.getElementById('logoutBtn');

    dashboardLink.addEventListener('click', () => router.navigate('/dashboard'));
    projectsLink.addEventListener('click', () => router.navigate('/projects'));

    logoutBtn.addEventListener('click', () => {
      sessionManager.logout();
      router.navigate('/login');
    });
  }
};

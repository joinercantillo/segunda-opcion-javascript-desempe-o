// pages/dashboardPage.js
import { sessionManager } from '../modules/sessionManager.js';
import { api } from '../modules/api.js';
import { permissions } from '../modules/permissions.js';
import { navbar } from '../components/navbar.js';

export const dashboardPage = {
  render() {
    const container = document.createElement('div');
    container.className = 'dashboard-page';
    
    const user = sessionManager.getCurrentUser();
    const isManager = permissions.isManager(user.role);
    
    container.innerHTML = `
      ${navbar.render().outerHTML}
      <div class="dashboard-content">
        <div class="container">
          <h1>Dashboard</h1>
          <p class="welcome-text">Welcome, <strong>${user.name}</strong> (${user.role})</p>
          
          <div class="stats-grid" id="statsGrid">
            <!-- Stats will be loaded here -->
          </div>
        </div>
      </div>
    `;

    return container;
  },

  setup() {
    const user = sessionManager.getCurrentUser();
    const isManager = permissions.isManager(user.role);
    
    // Setup navbar event listeners
    navbar.setup();
    
    this.loadStats(user, isManager);
  },

  async loadStats(user, isManager) {
    const statsGrid = document.getElementById('statsGrid');
    
    try {
      if (isManager) {
        await this.loadManagerStats(statsGrid);
      } else {
        await this.loadCollaboratorStats(statsGrid, user.id);
      }
    } catch (error) {
      statsGrid.innerHTML = `<div class="error">Error loading stats: ${error.message}</div>`;
    }
  },

  async loadManagerStats(container) {
    const projects = await api.getProjects();
    
    const activeProjects = projects.filter(p => p.status === 'In Progress').length;
    const completedProjects = projects.filter(p => p.status === 'Completed').length;
    const pendingProjects = projects.filter(p => p.status === 'Pending').length;

    container.innerHTML = `
      <div class="stat-card">
        <div class="stat-value">${projects.length}</div>
        <div class="stat-label">Total Projects</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${activeProjects}</div>
        <div class="stat-label">In Progress</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${completedProjects}</div>
        <div class="stat-label">Completed</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${pendingProjects}</div>
        <div class="stat-label">Pending</div>
      </div>
    `;
  },

  async loadCollaboratorStats(container, userId) {
    const projects = await api.getProjectsByUser(userId);
    
    const activeProjects = projects.filter(p => p.status === 'In Progress').length;
    const completedProjects = projects.filter(p => p.status === 'Completed').length;
    const pendingProjects = projects.filter(p => p.status === 'Pending').length;

    container.innerHTML = `
      <div class="stat-card">
        <div class="stat-value">${projects.length}</div>
        <div class="stat-label">Assigned Projects</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${activeProjects}</div>
        <div class="stat-label">In Progress</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${completedProjects}</div>
        <div class="stat-label">Completed</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${pendingProjects}</div>
        <div class="stat-label">Pending</div>
      </div>
    `;
  }
};

// pages/projectsPage.js
import { sessionManager } from '../modules/sessionManager.js';
import { api } from '../modules/api.js';
import { permissions } from '../modules/permissions.js';
import { navbar } from '../components/navbar.js';
import { projectList } from '../components/projectList.js';
import { projectForm } from '../components/projectForm.js';

export const projectsPage = {
  render() {
    const container = document.createElement('div');
    container.className = 'projects-page';
    
    const user = sessionManager.getCurrentUser();
    const canCreate = permissions.canCreateProject(user.role) || permissions.hasPermission(user.role, 'create_own_project');
    
    container.innerHTML = `
      ${navbar.render().outerHTML}
      <div class="projects-content">
        <div class="container">
          <div class="projects-header">
            <h1>Projects</h1>
            ${canCreate ? `<button id="newProjectBtn" class="btn btn-primary">+ New Project</button>` : ''}
          </div>

          <div id="projectFormContainer" class="project-form-container" style="display: none;"></div>
          
          <div id="projectsContainer" class="projects-container">
            <!-- Projects will be loaded here -->
          </div>
        </div>
      </div>
    `;

    return container;
  },

  setup() {
    const user = sessionManager.getCurrentUser();
    const canCreate = permissions.canCreateProject(user.role) || permissions.hasPermission(user.role, 'create_own_project');

    // Setup navbar event listeners
    navbar.setup();

    this.loadProjects(user);

    if (canCreate) {
      const newProjectBtn = document.getElementById('newProjectBtn');
      newProjectBtn.addEventListener('click', () => this.showProjectForm(user));
    }
  },

  async loadProjects(user) {
    const container = document.getElementById('projectsContainer');
    
    try {
      let projects;
      if (permissions.canViewAllProjects(user.role)) {
        projects = await api.getProjects();
      } else {
        projects = await api.getProjectsByUser(user.id);
      }

      if (projects.length === 0) {
        container.innerHTML = '<p class="no-projects">No projects available</p>';
        return;
      }

      container.innerHTML = '';
      container.appendChild(projectList.render(projects, user));
      projectList.setup(projects, user);
    } catch (error) {
      container.innerHTML = `<div class="error">Error loading projects: ${error.message}</div>`;
    }
  },

  showProjectForm(user) {
    const formContainer = document.getElementById('projectFormContainer');
    formContainer.style.display = 'block';
    formContainer.innerHTML = '';
    
    const form = projectForm.render(user);
    formContainer.appendChild(form);
    projectForm.setup(() => {
      formContainer.style.display = 'none';
      this.loadProjects(user);
    }, null, user);
  }
};

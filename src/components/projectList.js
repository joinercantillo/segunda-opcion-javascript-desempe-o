// components/projectList.js
import { api } from '../modules/api.js';
import { permissions } from '../modules/permissions.js';
import { projectForm } from './projectForm.js';

export const projectList = {
  filterProjectsByRole(projects, user) {
    // Managers see all projects
    if (permissions.isManager(user.role)) {
      return projects;
    }
    
    // Collaborators see only their own projects (where createdBy or assignedTo is them)
    if (permissions.isCollaborator(user.role)) {
      return projects.filter(p => p.createdBy === user.id || p.assignedTo === user.id);
    }
    
    return [];
  },

  render(projects, user) {
    const container = document.createElement('div');
    container.className = 'projects-list';

    // Filter projects based on user role
    const filteredProjects = this.filterProjectsByRole(projects, user);

    const statusColors = {
      'In Progress': '#3498db',
      'Completed': '#2ecc71',
      'Pending': '#f39c12'
    };

    if (filteredProjects.length === 0) {
      container.innerHTML = '<div class="no-projects">No projects available</div>';
      return container;
    }

    container.innerHTML = filteredProjects.map(project => {
      const isOwnProject = project.createdBy === user.id;
      const canEditProject = permissions.isManager(user.role) || 
                            (permissions.isCollaborator(user.role) && isOwnProject);
      const schedulesStr = project.schedules && project.schedules.length > 0 
        ? project.schedules.join(', ') 
        : 'No schedules';

      return `
      <div class="project-card" data-project-id="${project.id}">
        <div class="project-card-header">
          <h3>${project.name}</h3>
          <span class="status-badge" style="background-color: ${statusColors[project.status] || '#95a5a6'}">
            ${project.status}
          </span>
        </div>
        
        <p class="project-description">${project.description}</p>
        
        <div class="project-meta">
          <small>Created: ${new Date(project.createdDate).toLocaleDateString()}</small>
          <small>Assigned to: User #${project.assignedTo}</small>
        </div>

        ${permissions.isManager(user.role) ? `
        <div class="project-schedules">
          <small><strong>Schedules:</strong> ${schedulesStr}</small>
        </div>
        ` : ''}

        <div class="project-actions">
          ${canEditProject ? 
            `<button class="btn btn-secondary btn-small edit-btn" data-id="${project.id}">Edit</button>` : 
            ''}
          ${permissions.canDeleteProject(user.role) ? 
            `<button class="btn btn-danger btn-small delete-btn" data-id="${project.id}">Delete</button>` : 
            ''}
          ${permissions.canUpdateProjectStatus(user.role) ? 
            `<button class="btn btn-info btn-small status-btn" data-id="${project.id}">Change Status</button>` : 
            ''}
        </div>
      </div>
    `;
    }).join('');

    return container;
  },

  setup(projects, user) {
    const editBtns = document.querySelectorAll('.edit-btn');
    const deleteBtns = document.querySelectorAll('.delete-btn');
    const statusBtns = document.querySelectorAll('.status-btn');

    editBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const projectId = parseInt(e.target.dataset.id);
        this.editProject(projectId, projects, user);
      });
    });

    deleteBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const projectId = parseInt(e.target.dataset.id);
        this.deleteProject(projectId);
      });
    });

    statusBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const projectId = parseInt(e.target.dataset.id);
        this.changeStatus(projectId, projects);
      });
    });
  },

  editProject(projectId, projects, user) {
    const project = projects.find(p => p.id === projectId);
    const formContainer = document.getElementById('projectFormContainer') || this.createFormContainer();
    
    formContainer.style.display = 'block';
    formContainer.innerHTML = '';
    
    const form = projectForm.renderEdit(project, user);
    formContainer.appendChild(form);
    projectForm.setup(() => {
      formContainer.style.display = 'none';
      window.location.reload();
    }, project, user);
  },

  async deleteProject(projectId) {
    if (!confirm('Are you sure you want to delete this project?')) {
      return;
    }

    try {
      await api.deleteProject(projectId);
      window.location.reload();
    } catch (error) {
      alert(`Error deleting project: ${error.message}`);
    }
  },

  changeStatus(projectId, projects) {
    const project = projects.find(p => p.id === projectId);
    const statuses = ['Pending', 'In Progress', 'Completed'];
    const currentIndex = statuses.indexOf(project.status);
    const nextStatus = statuses[(currentIndex + 1) % statuses.length];

    this.updateProjectStatus(projectId, nextStatus);
  },

  async updateProjectStatus(projectId, newStatus) {
    try {
      await api.updateProject(projectId, { status: newStatus });
      window.location.reload();
    } catch (error) {
      alert(`Error updating status: ${error.message}`);
    }
  },

  createFormContainer() {
    const container = document.createElement('div');
    container.id = 'projectFormContainer';
    container.className = 'project-form-container';
    document.querySelector('.projects-content .container').insertBefore(
      container,
      document.querySelector('.projects-container')
    );
    return container;
  }
};

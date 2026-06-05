// components/projectForm.js
import { api } from '../modules/api.js';
import { sessionManager } from '../modules/sessionManager.js';
import { permissions } from '../modules/permissions.js';

export const projectForm = {
  render(user = null) {
    const container = document.createElement('div');
    container.className = 'project-form';
    
    const isManager = user && permissions.isManager(user.role);
    const isCollaborator = user && permissions.isCollaborator(user.role);

    container.innerHTML = `
      <div class="form-overlay">
        <div class="form-modal">
          <div class="form-header">
            <h2>Create New Project</h2>
            <button id="closeFormBtn" class="btn-close">×</button>
          </div>

          <form id="projectForm">
            <div class="form-group">
              <label for="projectName">Project Name</label>
              <input 
                type="text" 
                id="projectName" 
                name="name" 
                placeholder="Enter project name"
                required
              >
            </div>

            <div class="form-group">
              <label for="projectDescription">Description</label>
              <textarea 
                id="projectDescription" 
                name="description" 
                placeholder="Enter project description"
                rows="4"
                required
              ></textarea>
            </div>

            <div class="form-group">
              <label for="projectStatus">Status</label>
              <select id="projectStatus" name="status" required>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            ${isManager ? `
            <div class="form-group">
              <label for="projectAssignedTo">Assign To (User ID)</label>
              <input 
                type="number" 
                id="projectAssignedTo" 
                name="assignedTo" 
                placeholder="Enter user ID"
                value="1"
                required
              >
            </div>
            ` : isCollaborator ? `
            <input 
              type="hidden" 
              id="projectAssignedTo" 
              name="assignedTo" 
              value="${user.id}"
            >
            ` : ''}

            ${isManager ? `
            <div class="form-group">
              <label for="projectSchedules">Task Schedules</label>
              <p class="schedule-help">Add multiple times separated by commas (HH:MM format)</p>
              <input 
                type="text" 
                id="projectSchedules" 
                name="schedules" 
                placeholder="e.g., 09:00, 14:00, 16:30"
                value="09:00"
              >
            </div>
            ` : `
            <input 
              type="hidden" 
              id="projectSchedules" 
              name="schedules" 
              value="09:00"
            >
            `}

            <div id="formError" class="error-message"></div>

            <div class="form-actions">
              <button type="submit" class="btn btn-primary">Create Project</button>
              <button type="button" id="cancelFormBtn" class="btn btn-secondary">Cancel</button>
            </div>
          </form>
        </div>
      </div>
    `;

    return container;
  },

  renderEdit(project, user = null) {
    const container = document.createElement('div');
    container.className = 'project-form';
    
    const isManager = user && permissions.isManager(user.role);
    const isCollaborator = user && permissions.isCollaborator(user.role);
    const schedulesStr = project.schedules && project.schedules.length > 0 
      ? project.schedules.join(', ') 
      : '09:00';

    container.innerHTML = `
      <div class="form-overlay">
        <div class="form-modal">
          <div class="form-header">
            <h2>Edit Project</h2>
            <button id="closeFormBtn" class="btn-close">×</button>
          </div>

          <form id="projectForm">
            <div class="form-group">
              <label for="projectName">Project Name</label>
              <input 
                type="text" 
                id="projectName" 
                name="name" 
                value="${project.name}"
                required
              >
            </div>

            <div class="form-group">
              <label for="projectDescription">Description</label>
              <textarea 
                id="projectDescription" 
                name="description" 
                rows="4"
                required
              >${project.description}</textarea>
            </div>

            <div class="form-group">
              <label for="projectStatus">Status</label>
              <select id="projectStatus" name="status" required>
                <option value="Pending" ${project.status === 'Pending' ? 'selected' : ''}>Pending</option>
                <option value="In Progress" ${project.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                <option value="Completed" ${project.status === 'Completed' ? 'selected' : ''}>Completed</option>
              </select>
            </div>

            ${isManager ? `
            <div class="form-group">
              <label for="projectAssignedTo">Assign To (User ID)</label>
              <input 
                type="number" 
                id="projectAssignedTo" 
                name="assignedTo" 
                value="${project.assignedTo}"
                required
              >
            </div>
            ` : isCollaborator ? `
            <input 
              type="hidden" 
              id="projectAssignedTo" 
              name="assignedTo" 
              value="${project.assignedTo}"
            >
            ` : ''}

            ${isManager ? `
            <div class="form-group">
              <label for="projectSchedules">Task Schedules</label>
              <p class="schedule-help">Add multiple times separated by commas (HH:MM format)</p>
              <input 
                type="text" 
                id="projectSchedules" 
                name="schedules" 
                placeholder="e.g., 09:00, 14:00, 16:30"
                value="${schedulesStr}"
              >
            </div>
            ` : `
            <input 
              type="hidden" 
              id="projectSchedules" 
              name="schedules" 
              value="${schedulesStr}"
            >
            `}

            <div id="formError" class="error-message"></div>

            <div class="form-actions">
              <button type="submit" class="btn btn-primary">Update Project</button>
              <button type="button" id="cancelFormBtn" class="btn btn-secondary">Cancel</button>
            </div>
          </form>
        </div>
      </div>
    `;

    return container;
  },

  setup(onSuccess, editProject = null, user = null) {
    const form = document.getElementById('projectForm');
    const closeBtn = document.getElementById('closeFormBtn');
    const cancelBtn = document.getElementById('cancelFormBtn');
    const errorMessage = document.getElementById('formError');

    closeBtn.addEventListener('click', () => this.closeForm());
    cancelBtn.addEventListener('click', () => this.closeForm());

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Parse schedules
      const schedulesInput = form.schedules ? form.schedules.value.trim() : '09:00';
      const schedules = schedulesInput
        .split(',')
        .map(s => s.trim())
        .filter(s => /^\d{2}:\d{2}$/.test(s));

      if (schedules.length === 0) {
        errorMessage.textContent = 'Invalid schedule format. Use HH:MM format (e.g., 09:00)';
        return;
      }

      const formData = {
        name: form.name.value.trim(),
        description: form.description.value.trim(),
        status: form.status.value,
        assignedTo: parseInt(form.assignedTo.value),
        schedules: schedules,
        createdDate: editProject ? editProject.createdDate : new Date().toISOString().split('T')[0],
        createdBy: editProject ? editProject.createdBy : (user ? user.id : 1)
      };

      errorMessage.textContent = '';

      // Validation
      if (!formData.name || !formData.description) {
        errorMessage.textContent = 'All fields are required';
        return;
      }

      try {
        if (editProject) {
          await api.updateProject(editProject.id, formData);
        } else {
          await api.createProject(formData);
        }
        onSuccess();
      } catch (error) {
        errorMessage.textContent = error.message;
      }
    });
  },

  closeForm() {
    const formContainer = document.getElementById('projectFormContainer');
    if (formContainer) {
      formContainer.style.display = 'none';
      formContainer.innerHTML = '';
    }
  }
};

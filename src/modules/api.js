// modules/api.js
const API_BASE_URL = 'http://localhost:3000';

export const api = {
  // Users endpoints
  async loginUser(email, password) {
    try {
      const response = await fetch(`${API_BASE_URL}/users`);
      if (!response.ok) throw new Error('Failed to fetch users');
      
      const users = await response.json();
      const user = users.find(u => u.email === email && u.password === password);
      
      if (!user) {
        throw new Error('Invalid email or password');
      }
      
      return user;
    } catch (error) {
      throw new Error(error.message);
    }
  },

  // Projects endpoints
  async getProjects() {
    try {
      const response = await fetch(`${API_BASE_URL}/projects`);
      if (!response.ok) throw new Error('Failed to fetch projects');
      return await response.json();
    } catch (error) {
      throw new Error(error.message);
    }
  },

  async getProjectById(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/projects/${id}`);
      if (!response.ok) throw new Error('Failed to fetch project');
      return await response.json();
    } catch (error) {
      throw new Error(error.message);
    }
  },

  async createProject(projectData) {
    try {
      const response = await fetch(`${API_BASE_URL}/projects`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(projectData),
      });
      if (!response.ok) throw new Error('Failed to create project');
      return await response.json();
    } catch (error) {
      throw new Error(error.message);
    }
  },

  async updateProject(id, projectData) {
    try {
      const response = await fetch(`${API_BASE_URL}/projects/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(projectData),
      });
      if (!response.ok) throw new Error('Failed to update project');
      return await response.json();
    } catch (error) {
      throw new Error(error.message);
    }
  },

  async deleteProject(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/projects/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete project');
      return true;
    } catch (error) {
      throw new Error(error.message);
    }
  },

  async getProjectsByUser(userId) {
    try {
      const projects = await this.getProjects();
      return projects.filter(p => p.assignedTo === userId);
    } catch (error) {
      throw new Error(error.message);
    }
  }
};

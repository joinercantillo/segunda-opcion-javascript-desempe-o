// modules/permissions.js

export const permissions = {
  ROLES: {
    MANAGER: 'manager',
    COLLABORATOR: 'collaborator'
  },

  ACTIONS: {
    VIEW_ALL_PROJECTS: 'view_all_projects',
    VIEW_ASSIGNED_PROJECTS: 'view_assigned_projects',
    CREATE_PROJECT: 'create_project',
    EDIT_PROJECT: 'edit_project',
    DELETE_PROJECT: 'delete_project',
    UPDATE_PROJECT_STATUS: 'update_project_status',
    VIEW_DASHBOARD: 'view_dashboard',
    EDIT_OWN_PROJECT: 'edit_own_project',
    CREATE_OWN_PROJECT: 'create_own_project'
  },

  rolePermissions: {
    manager: [
      'view_all_projects',
      'create_project',
      'edit_project',
      'delete_project',
      'update_project_status',
      'view_dashboard'
    ],
    collaborator: [
      'view_assigned_projects',
      'update_project_status',
      'view_dashboard',
      'create_own_project',
      'edit_own_project'
    ]
  },

  hasPermission(role, action) {
    if (!role || !this.rolePermissions[role]) {
      return false;
    }
    return this.rolePermissions[role].includes(action);
  },

  canViewAllProjects(role) {
    return this.hasPermission(role, 'view_all_projects');
  },

  canCreateProject(role) {
    return this.hasPermission(role, 'create_project');
  },

  canEditProject(role) {
    return this.hasPermission(role, 'edit_project');
  },

  canDeleteProject(role) {
    return this.hasPermission(role, 'delete_project');
  },

  canUpdateProjectStatus(role) {
    return this.hasPermission(role, 'update_project_status');
  },

  isManager(role) {
    return role === this.ROLES.MANAGER;
  },

  isCollaborator(role) {
    return role === this.ROLES.COLLABORATOR;
  }
};

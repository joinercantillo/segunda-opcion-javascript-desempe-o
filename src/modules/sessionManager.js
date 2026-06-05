// modules/sessionManager.js

export const sessionManager = {
  STORAGE_KEY: 'projectManagerSession',

  saveSession(user) {
    const sessionData = {
      userId: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      loginTime: new Date().toISOString(),
    };
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(sessionData));
  },

  getSession() {
    const sessionData = localStorage.getItem(this.STORAGE_KEY);
    return sessionData ? JSON.parse(sessionData) : null;
  },

  isSessionActive() {
    return this.getSession() !== null;
  },

  clearSession() {
    localStorage.removeItem(this.STORAGE_KEY);
  },

  getCurrentUser() {
    const session = this.getSession();
    return session ? {
      id: session.userId,
      name: session.name,
      email: session.email,
      role: session.role,
    } : null;
  },

  getUserRole() {
    const session = this.getSession();
    return session ? session.role : null;
  },

  logout() {
    this.clearSession();
  }
};

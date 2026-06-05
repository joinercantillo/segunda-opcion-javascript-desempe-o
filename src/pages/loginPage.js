// pages/loginPage.js
import { api } from '../modules/api.js';
import { sessionManager } from '../modules/sessionManager.js';
import { router } from '../modules/router.js';

export const loginPage = {
  render() {
    const container = document.createElement('div');
    container.className = 'login-page';
    container.innerHTML = `
      <div class="login-container">
        <div class="login-card">
          <h1>Project Manager</h1>
          <p class="subtitle">Internal Project Management System</p>
          
          <form id="loginForm" class="login-form">
            <div class="form-group">
              <label for="email">Email</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                placeholder="Enter your email"
                required
              >
            </div>
            
            <div class="form-group">
              <label for="password">Password</label>
              <input 
                type="password" 
                id="password" 
                name="password" 
                placeholder="Enter your password"
                required
              >
            </div>

            <button type="submit" class="btn btn-primary btn-block">Login</button>
          </form>

          <div id="errorMessage" class="error-message"></div>
          
          <div class="test-users">
            <p class="test-label">Test Users:</p>
            <div class="test-user">
              <strong>Manager:</strong>
              <p>Email: manager@test.com</p>
              <p>Password: 123456</p>
            </div>
            <div class="test-user">
              <strong>Collaborator:</strong>
              <p>Email: user@test.com</p>
              <p>Password: 123456</p>
            </div>
          </div>
        </div>
      </div>
    `;

    return container;
  },

  setup() {
    const form = document.getElementById('loginForm');
    const errorMessage = document.getElementById('errorMessage');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const email = form.email.value.trim();
      const password = form.password.value;

      errorMessage.textContent = '';
      errorMessage.style.display = 'none';

      try {
        const user = await api.loginUser(email, password);
        sessionManager.saveSession(user);
        
        // Redirect based on role
        const redirectPath = user.role === 'manager' ? '/dashboard' : '/projects';
        router.navigate(redirectPath);
      } catch (error) {
        errorMessage.textContent = error.message;
        errorMessage.style.display = 'block';
        form.password.value = '';
      }
    });
  }
};

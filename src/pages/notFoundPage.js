// pages/notFoundPage.js
import { router } from '../modules/router.js';

export const notFoundPage = {
  render() {
    const container = document.createElement('div');
    container.className = 'not-found-page';
    container.innerHTML = `
      <div class="not-found-container">
        <div class="not-found-content">
          <h1>404</h1>
          <h2>Page Not Found</h2>
          <p>The page you're looking for doesn't exist.</p>
          <button id="goBackBtn" class="btn btn-primary">Go to Dashboard</button>
        </div>
      </div>
    `;

    return container;
  },

  setup() {
    const goBackBtn = document.getElementById('goBackBtn');
    goBackBtn.addEventListener('click', () => {
      router.navigate('/dashboard');
    });
  }
};

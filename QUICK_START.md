# Quick Start Guide

## Installation and Execution

### 1. Install Dependencies
```bash
npm install
```

### 2. Start JSON Server (Terminal 1)
```bash
npm run server
```
This starts the mock API on `http://localhost:3000`

### 3. Start Vite Dev Server (Terminal 2)
```bash
npm run dev
```
This starts the development server on `http://localhost:5173`

## Test Credentials

### Manager
- Email: manager@test.com
- Password: 123456

### Collaborator  
- Email: user@test.com
- Password: 123456

## Project Features

✅ Authentication system with pre-defined users
✅ Role-based access control (Manager/Collaborator)
✅ Session persistence using localStorage
✅ Complete CRUD for projects
✅ Responsive design (mobile, tablet, desktop)
✅ SPA with client-side routing
✅ Real-time dashboard with statistics
✅ Permission-based UI rendering

## File Structure

```
src/
├── main.js                 # App entry point
├── modules/
│   ├── api.js             # API calls
│   ├── router.js          # SPA routing
│   ├── sessionManager.js  # Session handling
│   └── permissions.js     # Role permissions
├── pages/
│   ├── loginPage.js
│   ├── dashboardPage.js
│   ├── projectsPage.js
│   └── notFoundPage.js
├── components/
│   ├── navbar.js
│   ├── projectList.js
│   └── projectForm.js
└── styles/
    └── main.css           # All styles (responsive)
```

## Building for Production

```bash
npm run build
```

Output will be in the `dist/` folder.

## Troubleshooting

- **Port already in use**: Change port in vite.config.js or db.json commands
- **Module errors**: Clear node_modules and run `npm install` again
- **Session not working**: Check if localStorage is enabled in browser
- **API errors**: Ensure json-server is running on port 3000

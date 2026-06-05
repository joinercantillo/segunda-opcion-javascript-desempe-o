# Project Manager SPA

## Description

Project Manager SPA is a Single Page Application (SPA) for internal project management within a software development company. It provides an intuitive interface for managing projects with role-based access control, authentication, and persistent sessions.

The application supports two user roles:
- **Manager**: Full control over all projects (create, read, update, delete)
- **Collaborator**: Can view and update only assigned projects

## Technologies

- **Frontend Framework**: Vanilla JavaScript (ES6+)
- **Build Tool**: Vite
- **Backend Server**: json-server (for API simulation)
- **Storage**: localStorage (for session persistence)
- **Styling**: Pure CSS3 with responsive design

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

### Steps

1. **Clone or download the project**
```bash
cd simulacro
```

2. **Install dependencies**
```bash
npm install
```

## Running the Project

### Start the Development Server

Open two terminal windows:

**Terminal 1 - Start JSON Server (API)**
```bash
npm run server
```
This will start the JSON server on http://localhost:3000

**Terminal 2 - Start Vite Dev Server**
```bash
npm run dev
```
This will start the development server on http://localhost:5173

The application will automatically open in your browser.

### Build for Production

```bash
npm run build
```

This creates a `dist` folder with the production-ready files.

### Preview Production Build

```bash
npm run preview
```

## Running JSON Server

The `db.json` file contains the mock data:
- **Users**: Pre-defined manager and collaborator accounts
- **Projects**: Sample projects with different statuses

To run the JSON server independently:
```bash
json-server --watch db.json --port 3000
```

Access the API at: http://localhost:3000

## Test Users

### Manager Account
- **Email**: manager@test.com
- **Password**: 123456
- **Role**: manager

### Collaborator Account
- **Email**: user@test.com
- **Password**: 123456
- **Role**: collaborator

## Project Structure

```
simulacro/
├── index.html              # Main HTML file
├── db.json                 # JSON Server database
├── package.json            # Project dependencies
├── vite.config.js          # Vite configuration
├── README.md               # This file
└── src/
    ├── main.js             # Application entry point
    ├── styles/
    │   └── main.css        # Global styles and responsive design
    ├── modules/
    │   ├── api.js          # API communication module
    │   ├── router.js       # SPA routing system
    │   ├── sessionManager.js   # Session persistence
    │   └── permissions.js  # Role-based permissions
    ├── pages/
    │   ├── loginPage.js    # Login page component
    │   ├── dashboardPage.js    # Dashboard page component
    │   ├── projectsPage.js     # Projects management page
    │   └── notFoundPage.js     # 404 page component
    └── components/
        ├── navbar.js       # Navigation bar component
        ├── projectList.js  # Projects list component
        └── projectForm.js  # Project form component (create/edit)
```

## Role Permissions

### Manager Permissions
- ✅ View all projects
- ✅ Create new projects
- ✅ Edit all projects
- ✅ Delete projects
- ✅ View project details
- ✅ Change project status
- ✅ View comprehensive dashboard with statistics

### Collaborator Permissions
- ✅ View assigned projects only
- ✅ View project details
- ✅ Update project status
- ❌ Create projects
- ❌ Delete projects
- ❌ Edit project details
- ✅ View personal dashboard with assigned project statistics

## Features

### Authentication
- Email and password login validation
- Pre-defined user accounts (no registration)
- Session persistence using localStorage
- Automatic redirect based on authentication status
- Logout functionality

### Session Management
- Persistent sessions across browser refresh
- Automatic session restoration on page load
- Session data includes user info and login timestamp
- Complete session cleanup on logout

### Project Management
- Create projects with name, description, status, and assignment
- View projects in an organized card layout
- Edit project details (for managers)
- Delete projects (for managers only)
- Update project status
- Filter projects by assignment (for collaborators)

### Dashboard
**Manager Dashboard**
- Total number of projects
- Count of active (In Progress) projects
- Count of completed projects
- Count of pending projects

**Collaborator Dashboard**
- Number of assigned projects
- Count by status (In Progress, Completed, Pending)

### User Interface
- Responsive design for desktop, tablet, and mobile
- Clean and intuitive navigation
- Real-time form validation
- Error handling and user feedback
- Status badges with color coding
- Smooth transitions and hover effects

## Technical Decisions

### Architecture
- **Modular Design**: Separated concerns into modules (API, Router, Session, Permissions)
- **Component-Based**: Reusable components for UI elements
- **SPA Implementation**: No page reloads; client-side routing with dynamic rendering

### State Management
- **localStorage**: Used for session persistence to maintain state across browser sessions
- **Session Manager Module**: Centralized session handling

### Routing
- **Custom Router**: Custom implementation of SPA routing
- **Protected Routes**: Authentication and authorization checks before rendering
- **Automatic Redirects**: Redirects based on user role and authentication status

### API Integration
- **Fetch API**: Standard browser API for HTTP requests
- **Error Handling**: Comprehensive error handling for all API calls
- **Mock Data**: JSON server provides realistic REST API experience

### Styling Strategy
- **CSS Grid & Flexbox**: Modern layout techniques
- **Mobile-First Responsive Design**: Breakpoints for 480px, 768px
- **CSS Variables**: Easy theme customization through root variables
- **BEM Naming**: Clear and maintainable CSS class naming

### Data Persistence
- **Fields Preserved**: Project creation dates and user assignments maintained
- **Data Validation**: Form validation before API calls
- **Error Recovery**: User-friendly error messages with recovery options

## How to Use

1. **Login**: Enter credentials (manager@test.com / 123456 or user@test.com / 123456)
2. **View Dashboard**: See statistics based on your role
3. **Manage Projects**:
   - **Managers**: Create, edit, delete, and view all projects
   - **Collaborators**: View and update status of assigned projects
4. **Logout**: Click logout button in navbar to end session

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### JSON Server Not Running
- Ensure port 3000 is not in use
- Run: `npm run server`

### Vite Server Not Starting
- Ensure port 5173 is not in use
- Check Node.js version (14+)
- Run: `npm install` to verify dependencies

### Session Not Persisting
- Check if localStorage is enabled in browser
- Clear browser cache and reload
- Try incognito/private mode

### API Errors
- Ensure both servers (Vite and JSON Server) are running
- Check browser console for error messages
- Verify db.json file is not corrupted

## Future Enhancements

- Dark mode toggle
- Advanced search functionality
- Filter and sort options
- Pagination for large projects
- Toast notifications
- Loading indicators
- Advanced form validations
- Project categories/tags
- Team member management
- Project timeline/Gantt chart
- Export project data (CSV/PDF)
- Deployment to hosting platform

## License

MIT License - feel free to use this project for educational and commercial purposes.

## Author

Created as a project management system SPA for internal company use.

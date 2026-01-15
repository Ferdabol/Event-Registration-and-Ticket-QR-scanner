# Authentication System - Event Registration & QR Ticket Scanner

## Overview
A complete authentication system with login and registration functionality for an event management platform with QR code ticket scanning.

## Features

### Authentication Context (`authcontext.jsx`)
- Centralized authentication state management
- User login and registration
- Token-based authentication
- Persistent sessions using localStorage
- Role-based access control (Admin, Organizer, Attendee)

### Login Page (`login.jsx`)
- Email and password authentication
- Form validation
- Remember me functionality
- Forgot password link
- Role-based redirects after login
- Error handling and display

### Register Page (`register.jsx`)
- Multi-field registration form
- Role selection (Attendee or Organizer)
- Strong password validation
- Confirm password matching
- Phone number validation (optional)
- Auto-login after successful registration

### Protected Routes (`protectedroute.jsx`)
- Route protection based on authentication
- Role-based access control
- Automatic redirects for unauthorized access
- Loading state handling

## Getting Started

### 1. Install Dependencies
```bash
cd frontend
npm install
```

Required packages (already installed):
- `react-router-dom` - For routing
- `prop-types` - For component prop validation

### 2. Start Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Usage

### Basic Implementation

The App.jsx is already set up with routing:

```jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/authcontext';
import Login from './pages/auth/login';
import Register from './pages/auth/register';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          {/* Add more routes here */}
        </Routes>
      </AuthProvider>
    </Router>
  );
}
```

### Using the Auth Context

In any component:

```jsx
import { useAuth } from '../../context/authcontext';

function MyComponent() {
  const { user, login, logout, isAuthenticated } = useAuth();
  
  return (
    <div>
      {isAuthenticated ? (
        <p>Welcome, {user.firstName}!</p>
      ) : (
        <p>Please log in</p>
      )}
    </div>
  );
}
```

### Protected Routes

Wrap routes that require authentication:

```jsx
import ProtectedRoute from './components/common/protectedroute';

// Protect a route
<Route 
  path="/events" 
  element={
    <ProtectedRoute>
      <EventList />
    </ProtectedRoute>
  } 
/>

// Restrict to specific roles
<Route 
  path="/admin/dashboard" 
  element={
    <ProtectedRoute allowedRoles={['admin']}>
      <AdminDashboard />
    </ProtectedRoute>
  } 
/>
```

## User Roles

1. **Attendee** - Default role for event attendees
   - Can register for events
   - View tickets
   - Generate QR codes

2. **Organizer** - For event organizers
   - Create and manage events
   - View attendee lists
   - Scan QR codes for check-in

3. **Admin** - System administrators
   - Manage all events
   - Manage users
   - Access reports and analytics

## API Integration

### Backend Setup Required

Update the API endpoints in `authcontext.jsx`:

```javascript
// Line 27 - Login endpoint
const response = await fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ email, password }),
});

// Line 52 - Register endpoint
const response = await fetch('http://localhost:5000/api/auth/register', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(userData),
});
```

### Expected API Response Format

**Login Response:**
```json
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "attendee",
    "phone": "+1234567890"
  }
}
```

**Registration Response:**
```json
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "organizer",
    "phone": "+1234567890"
  }
}
```

### Error Response:
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

## Form Validation

### Login Validation
- Email must be valid format
- Password must be at least 6 characters

### Registration Validation
- First name: minimum 2 characters
- Last name: minimum 2 characters
- Email: valid format
- Phone: valid format (optional)
- Password: minimum 6 characters, must contain uppercase, lowercase, and number
- Confirm password: must match password

## Styling

The authentication pages use a modern, responsive design with:
- Gradient backgrounds
- Card-based layouts
- Form validation feedback
- Loading states
- Smooth animations
- Mobile-responsive design

All styles are in `auth.css` with additional global styles in `App.css`.

## Security Features

1. **Password Requirements**
   - Minimum 6 characters
   - Must contain uppercase letter
   - Must contain lowercase letter
   - Must contain number

2. **Token Storage**
   - JWT tokens stored in localStorage
   - Automatic token inclusion in API requests
   - Session persistence across page refreshes

3. **Protected Routes**
   - Automatic redirect to login for unauthenticated users
   - Role-based access control
   - Previous route preservation for post-login redirect

## Next Steps

1. **Set up Backend API**
   - Create authentication endpoints
   - Implement JWT token generation
   - Set up user database

2. **Add More Features**
   - Password reset functionality
   - Email verification
   - OAuth integration (Google, Facebook)
   - Two-factor authentication

3. **Create Protected Pages**
   - Event listing page
   - User dashboard
   - Admin panel
   - Organizer dashboard

## File Structure

```
frontend/src/
├── context/
│   └── authcontext.jsx          # Authentication state management
├── pages/
│   └── auth/
│       ├── login.jsx             # Login page
│       ├── register.jsx          # Registration page
│       └── auth.css              # Auth pages styling
├── components/
│   └── common/
│       └── protectedroute.jsx    # Route protection component
├── App.jsx                        # Main app with routing
└── App.css                        # Global styles
```

## Troubleshooting

### Issue: CORS errors
**Solution:** Configure your backend to allow requests from `http://localhost:5173`

### Issue: 401 Unauthorized
**Solution:** Check that token is being sent with requests. Verify token in localStorage.

### Issue: Redirect loops
**Solution:** Ensure protected routes don't redirect to other protected routes without proper authentication checks.

## Support

For issues or questions, please refer to the project documentation or contact the development team.

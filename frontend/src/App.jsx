import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/authcontext';
import ProtectedRoute from './components/common/protectedroute';

// Auth Pages
import Login from './pages/auth/login';
import Register from './pages/auth/register';

// Admin Pages
import AdminDashboard from './pages/admin/admindashboard';
import ManageEvents from './pages/admin/manageevents';
import ManageUsers from './pages/admin/manageusers';
import Reports from './pages/admin/reports';

// Attendee Pages
import EventList from './pages/attendee/eventlist';
import EventView from './pages/attendee/eventview';
import MyTickets from './pages/attendee/mytickets';
import RegisterEvent from './pages/attendee/registerevent';

// Organizer Pages
import OrganizerDashboard from './pages/organizer/organizerdashboard';
import MyEvents from './pages/organizer/myevents';
import AttendeeList from './pages/organizer/attendeelist';
import CheckInScanner from './pages/organizer/checkinscanner';

import './App.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/manage-events" element={<ProtectedRoute allowedRoles={['admin']}><ManageEvents /></ProtectedRoute>} />
          <Route path="/admin/manage-users" element={<ProtectedRoute allowedRoles={['admin']}><ManageUsers /></ProtectedRoute>} />
          <Route path="/admin/reports" element={<ProtectedRoute allowedRoles={['admin']}><Reports /></ProtectedRoute>} />
          
          {/* Attendee Routes */}
          <Route path="/attendee/events" element={<ProtectedRoute allowedRoles={['attendee']}><EventList /></ProtectedRoute>} />
          <Route path="/attendee/events/:eventId" element={<ProtectedRoute allowedRoles={['attendee']}><EventView /></ProtectedRoute>} />
          <Route path="/attendee/tickets" element={<ProtectedRoute allowedRoles={['attendee']}><MyTickets /></ProtectedRoute>} />
          <Route path="/attendee/register/:eventId" element={<ProtectedRoute allowedRoles={['attendee']}><RegisterEvent /></ProtectedRoute>} />
          
          {/* Organizer Routes */}
          <Route path="/organizer/dashboard" element={<ProtectedRoute allowedRoles={['organizer']}><OrganizerDashboard /></ProtectedRoute>} />
          <Route path="/organizer/my-events" element={<ProtectedRoute allowedRoles={['organizer']}><MyEvents /></ProtectedRoute>} />
          <Route path="/organizer/attendees" element={<ProtectedRoute allowedRoles={['organizer']}><AttendeeList /></ProtectedRoute>} />
          <Route path="/organizer/scanner" element={<ProtectedRoute allowedRoles={['organizer']}><CheckInScanner /></ProtectedRoute>} />
          
          {/* Default Route */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          
          {/* 404 Route */}
          <Route path="*" element={<div style={{ padding: '2rem', textAlign: 'center' }}><h1>404 - Page Not Found</h1></div>} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;

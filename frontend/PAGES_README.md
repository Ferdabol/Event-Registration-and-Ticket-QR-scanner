# Event Registration and QR Ticket Scanner - Pages Documentation

## Overview
This document provides comprehensive information about all 12 pages built for the Event Registration and QR Ticket Scanner system, organized by user role.

---

## 🔐 Authentication Pages

### Login & Register
- **Location**: `src/pages/auth/`
- **Files**: `login.jsx`, `register.jsx`
- **Features**:
  - Email/password authentication
  - Role selection (Attendee/Organizer) during registration
  - Form validation
  - Automatic role-based redirection
  - Remember me functionality

---

## 👨‍💼 Admin Pages (4 Pages)

### 1. Admin Dashboard
- **Path**: `/admin/dashboard`
- **File**: `src/pages/admin/admindashboard.jsx`
- **Features**:
  - Overview statistics (total events, users, tickets, revenue)
  - Real-time metrics with percentage changes
  - Quick action cards for common tasks
  - Recent activity feed
  - Stats cards with color-coded icons
- **Components Used**: Navbar, Footer

### 2. Manage Events
- **Path**: `/admin/manage-events`
- **File**: `src/pages/admin/manageevents.jsx`
- **Features**:
  - View all events in the system
  - Search and filter events by status
  - Create new events with modal form
  - Edit existing events
  - Delete events with confirmation
  - View attendee lists per event
  - Event statistics overview
- **Components Used**: Navbar, Footer, EventCard, EventForm

### 3. Manage Users
- **Path**: `/admin/manage-users`
- **File**: `src/pages/admin/manageusers.jsx`
- **Features**:
  - Complete user database table
  - Search users by name/email
  - Filter by role (admin/organizer/attendee)
  - Edit user roles and status
  - Delete users with confirmation
  - User activity metrics
  - Role-based statistics
- **Components Used**: Navbar, Footer

### 4. Reports & Analytics
- **Path**: `/admin/reports`
- **File**: `src/pages/admin/reports.jsx`
- **Features**:
  - Comprehensive revenue analytics
  - Event statistics by category
  - Top performing events ranking
  - User growth metrics
  - Date range filtering (7/30/90/365 days)
  - Export functionality (CSV/PDF/Excel)
  - Key insights cards
  - Revenue by month visualization
- **Components Used**: Navbar, Footer

---

## 🎫 Attendee Pages (4 Pages)

### 1. Event List (Browse Events)
- **Path**: `/attendee/events`
- **File**: `src/pages/attendee/eventlist.jsx`
- **Features**:
  - Browse all available events
  - Search events by name/location/description
  - Filter by category and price (free/paid)
  - Sort by date, price, or popularity
  - Event cards with images and details
  - Responsive grid layout
  - Hero section with call-to-action
- **Components Used**: Navbar, Footer, EventCard

### 2. Event Details View
- **Path**: `/attendee/events/:eventId`
- **File**: `src/pages/attendee/eventview.jsx`
- **Features**:
  - Complete event information
  - Large hero image
  - Detailed description
  - Event agenda/schedule
  - Amenities list
  - Organizer contact information
  - Register button
  - Back to events navigation
- **Components Used**: Navbar, Footer, EventDetails

### 3. My Tickets
- **Path**: `/attendee/tickets`
- **File**: `src/pages/attendee/mytickets.jsx`
- **Features**:
  - View all registered event tickets
  - Filter tickets (all/upcoming/past/valid/used)
  - Expandable QR codes for each ticket
  - Ticket status badges
  - Event details on each card
  - Empty state for new users
  - Download/print ticket options
- **Components Used**: Navbar, Footer, TicketCard

### 4. Event Registration
- **Path**: `/attendee/register/:eventId`
- **File**: `src/pages/attendee/registerevent.jsx`
- **Features**:
  - Multi-section registration form
  - Pre-filled user information
  - Additional attendee details
  - Dietary restrictions and special requests
  - Event summary card
  - Available spots indicator
  - Full event check (prevents registration if full)
  - Success confirmation page
  - Terms and conditions checkbox
- **Components Used**: Navbar, Footer

---

## 🎪 Organizer Pages (4 Pages)

### 1. Organizer Dashboard
- **Path**: `/organizer/dashboard`
- **File**: `src/pages/organizer/organizerdashboard.jsx`
- **Features**:
  - Personal event statistics
  - Quick action cards (create event, manage, scan, attendees)
  - Recent events table with progress bars
  - Revenue and attendee metrics
  - Create event button in header
  - Event status indicators
- **Components Used**: Navbar, Footer

### 2. My Events
- **Path**: `/organizer/my-events`
- **File**: `src/pages/organizer/myevents.jsx`
- **Features**:
  - View all organizer's events
  - Filter by status (all/active/upcoming/past)
  - Create new events with modal
  - Edit existing events
  - Delete events with confirmation
  - View attendees for each event
  - Event cards with action buttons
  - Empty state for new organizers
- **Components Used**: Navbar, Footer, EventCard, EventForm

### 3. Attendee Management
- **Path**: `/organizer/attendees`
- **File**: `src/pages/organizer/attendeelist.jsx`
- **Features**:
  - Select event from dropdown
  - View all attendees for selected event
  - Search attendees by name/email/ticket ID
  - Filter by check-in status
  - Complete attendee information table
  - Check-in statistics (total, checked-in, pending, rate)
  - Export attendee list to CSV
  - Check-in timestamps
- **Components Used**: Navbar, Footer

### 4. Check-In Scanner
- **Path**: `/organizer/scanner`
- **File**: `src/pages/organizer/checkinscanner.jsx`
- **Features**:
  - QR code scanner for ticket check-in
  - Event selection dropdown
  - Real-time scan statistics
  - Recent scans history
  - Success/failure indicators
  - Scan reason display for failures
  - Live success rate calculation
  - Separate panels for scanner and history
- **Components Used**: Navbar, Footer, QRScanner

---

## 🎨 Styling Files

### Admin Styles
- **File**: `src/pages/admin/admin.css`
- **Features**:
  - Stats grid with gradient cards
  - Data table styles
  - Search and filter bar
  - Modal overlay and content
  - Quick action cards
  - Activity list
  - Chart placeholders
  - Responsive design

### Attendee Styles
- **File**: `src/pages/attendee/attendee.css`
- **Features**:
  - Hero section with gradient
  - Filter section layouts
  - Event grid responsive design
  - Registration form styles
  - Success message display
  - Ticket card layouts
  - Empty state styles
  - Mobile-responsive breakpoints

### Organizer Styles
- **File**: `src/pages/organizer/organizer.css`
- **Features**:
  - Dashboard layout
  - Stats cards with icons
  - Quick actions grid
  - Scanner interface
  - Attendee table styles
  - Event management layouts
  - Export button styles
  - Responsive grid systems

---

## 🔒 Protected Routes

All pages (except login/register) are protected by role-based access control:

- **Admin Routes**: Only accessible to users with `role: 'admin'`
- **Attendee Routes**: Only accessible to users with `role: 'attendee'`
- **Organizer Routes**: Only accessible to users with `role: 'organizer'`

### Route Protection Implementation
```jsx
<Route 
  path="/admin/dashboard" 
  element={
    <ProtectedRoute allowedRoles={['admin']}>
      <AdminDashboard />
    </ProtectedRoute>
  } 
/>
```

---

## 📱 Responsive Design

All pages include responsive breakpoints for:
- **Desktop**: Full-width layouts with multi-column grids
- **Tablet**: Adjusted grid columns (typically 2 columns)
- **Mobile**: Single-column layouts with stacked elements

### Common Breakpoint: `@media (max-width: 768px)`

---

## 🔗 Navigation Flow

### Admin Flow:
```
Login → Admin Dashboard → Manage Events/Users → Reports
```

### Attendee Flow:
```
Login → Browse Events → Event Details → Register → My Tickets
```

### Organizer Flow:
```
Login → Dashboard → Create/Manage Events → View Attendees → Scan Tickets
```

---

## 🌐 API Integration Points

All pages include API integration placeholders with:
- Try/catch error handling
- Loading states
- Mock data fallbacks for development
- Authorization headers with JWT tokens

### Example API Pattern:
```javascript
const response = await fetch('http://localhost:5000/api/endpoint', {
  headers: {
    'Authorization': `Bearer ${localStorage.getItem('token')}`,
  },
});
```

---

## ✨ Key Features Across All Pages

1. **Consistent Navigation**: Navbar with role-based menu items
2. **Loading States**: Spinner animations while fetching data
3. **Empty States**: Friendly messages when no data exists
4. **Error Handling**: Graceful fallbacks for API failures
5. **Form Validation**: Required field indicators and validation
6. **Confirmation Dialogs**: Delete confirmations to prevent accidents
7. **Success Messages**: Clear feedback after actions
8. **Search & Filter**: Quick data access across tables and lists
9. **Responsive Design**: Mobile-friendly on all devices
10. **Accessibility**: Semantic HTML and proper form labels

---

## 🚀 Getting Started

1. **Login** with a test account:
   - Admin: Uses admin role
   - Organizer: Select during registration
   - Attendee: Default role during registration

2. **Navigate** to your dashboard based on role

3. **Explore** the features relevant to your role

---

## 📝 Component Dependencies

### Shared Components Used:
- `Navbar` - All pages
- `Footer` - All pages
- `EventCard` - Event listings
- `EventForm` - Create/edit events
- `EventDetails` - Event view page
- `TicketCard` - My tickets page
- `QRScanner` - Check-in scanner
- `ProtectedRoute` - Route protection

### Context Providers:
- `AuthContext` - User authentication state
- `EventContext` - Event management (optional)

---

## 🎯 Future Enhancements

Potential additions:
- Real-time notifications
- Calendar integration
- Email confirmations
- Payment processing
- Social sharing
- Event reminders
- Analytics dashboard improvements
- Mobile app version
- Batch operations (bulk delete, etc.)
- Advanced reporting with charts

---

## 📧 Support

For questions or issues, refer to:
- `AUTH_README.md` - Authentication system
- `COMPONENTS_README.md` - Component documentation
- `QUICK_START.md` - Testing guide

---

**Last Updated**: January 2025  
**Version**: 1.0.0  
**Total Pages**: 12 (4 Admin + 4 Attendee + 4 Organizer)

# Application Routing Map

```
┌─────────────────────────────────────────────────────────────────┐
│                    EVENT REGISTRATION SYSTEM                     │
└─────────────────────────────────────────────────────────────────┘

┌──────────────────┐
│   PUBLIC ROUTES  │
└──────────────────┘
    │
    ├── /login          → Login Page
    ├── /register       → Register Page  
    └── /               → Redirect to /login

┌──────────────────┐
│   ADMIN ROUTES   │  (Role: admin)
└──────────────────┘
    │
    ├── /admin/dashboard      → Admin Dashboard
    │   ├── Stats Overview (Events, Users, Tickets, Revenue)
    │   ├── Quick Actions
    │   └── Recent Activity
    │
    ├── /admin/manage-events  → Manage All Events
    │   ├── Search & Filter
    │   ├── Create Event (Modal)
    │   ├── Edit Event (Modal)
    │   ├── Delete Event
    │   └── View Attendees
    │
    ├── /admin/manage-users   → User Management
    │   ├── Search Users
    │   ├── Filter by Role
    │   ├── Edit User Role/Status
    │   └── Delete Users
    │
    └── /admin/reports        → Reports & Analytics
        ├── Revenue Analytics
        ├── Events by Category
        ├── Top Events Ranking
        ├── User Statistics
        └── Export (CSV/PDF/Excel)

┌──────────────────┐
│ ATTENDEE ROUTES  │  (Role: attendee)
└──────────────────┘
    │
    ├── /attendee/events      → Browse Events
    │   ├── Search Events
    │   ├── Filter (Category, Price)
    │   ├── Sort (Date, Price, Popularity)
    │   └── Event Cards Grid
    │
    ├── /attendee/events/:id  → Event Details
    │   ├── Event Information
    │   ├── Agenda/Schedule
    │   ├── Organizer Info
    │   └── Register Button
    │
    ├── /attendee/register/:id → Register for Event
    │   ├── Registration Form
    │   ├── Personal Info
    │   ├── Additional Details
    │   ├── Event Summary
    │   └── Success Page
    │
    └── /attendee/tickets     → My Tickets
        ├── Filter (All/Upcoming/Past/Valid/Used)
        ├── Ticket Cards with QR
        ├── Ticket Details
        └── Download/Print

┌──────────────────┐
│ ORGANIZER ROUTES │  (Role: organizer)
└──────────────────┘
    │
    ├── /organizer/dashboard  → Organizer Dashboard
    │   ├── Personal Stats
    │   ├── Quick Actions
    │   └── Recent Events Table
    │
    ├── /organizer/my-events  → My Events
    │   ├── Filter by Status
    │   ├── Create Event (Modal)
    │   ├── Edit Event
    │   ├── Delete Event
    │   └── View Attendees Link
    │
    ├── /organizer/attendees  → Attendee Management
    │   ├── Select Event
    │   ├── Search Attendees
    │   ├── Filter by Status
    │   ├── Attendee Table
    │   ├── Check-in Stats
    │   └── Export to CSV
    │
    └── /organizer/scanner    → Check-In Scanner
        ├── Select Event
        ├── QR Scanner
        ├── Scan Statistics
        └── Recent Scans History

┌──────────────────┐
│  NAVIGATION FLOW │
└──────────────────┘

ADMIN:
Login → Dashboard → [Manage Events | Manage Users | Reports]

ATTENDEE:
Login → Browse Events → Event Details → Register → My Tickets

ORGANIZER:
Login → Dashboard → [My Events | Attendees | Scanner]
                 ↓
         Create Event → Manage → View Attendees → Scan Tickets

┌──────────────────┐
│  COMMON ELEMENTS │
└──────────────────┘

Every Page Includes:
├── Navbar (with role-based menu)
├── Footer (with links)
├── Loading States
├── Error Handling
└── Responsive Design

┌──────────────────┐
│ PROTECTED ROUTES │
└──────────────────┘

ProtectedRoute Component:
├── Checks authentication
├── Validates user role
├── Redirects if unauthorized
└── Renders page if authorized

┌──────────────────┐
│ ROUTE PARAMETERS │
└──────────────────┘

/:eventId    → Used in event details and registration
/?event=:id  → Used in attendee list query parameter

┌──────────────────┐
│  ERROR HANDLING  │
└──────────────────┘

/404 or /*   → 404 Page Not Found
Unauthorized → Redirect to Login
Invalid Role → Access Denied
```

## Quick Navigation Guide

### For Admins:
```
Start: /admin/dashboard
├─ Manage Everything: /admin/manage-events
├─ User Control: /admin/manage-users
└─ View Reports: /admin/reports
```

### For Attendees:
```
Start: /attendee/events
├─ View Event: /attendee/events/:id
├─ Register: /attendee/register/:id
└─ My Tickets: /attendee/tickets
```

### For Organizers:
```
Start: /organizer/dashboard
├─ Events: /organizer/my-events
├─ Attendees: /organizer/attendees
└─ Scanner: /organizer/scanner
```

## Route Protection Matrix

| Route Pattern         | Admin | Organizer | Attendee | Public |
|-----------------------|-------|-----------|----------|--------|
| /login                |   ✓   |     ✓     |    ✓     |   ✓    |
| /register             |   ✓   |     ✓     |    ✓     |   ✓    |
| /admin/*              |   ✓   |     ✗     |    ✗     |   ✗    |
| /attendee/*           |   ✗   |     ✗     |    ✓     |   ✗    |
| /organizer/*          |   ✗   |     ✓     |    ✗     |   ✗    |

Legend: ✓ = Allowed, ✗ = Denied

## State Management Flow

```
Login Success
    ↓
Store Token + User in localStorage
    ↓
AuthContext Updates
    ↓
Navbar Shows Role Menu
    ↓
Protected Routes Allow Access
    ↓
Pages Fetch Data with Token
```

---

**Total Routes**: 14 protected + 2 public = **16 routes**  
**Total Pages**: **12 unique pages**  
**Access Control**: **Role-based (3 roles)**  
**Navigation**: **Navbar with dynamic menu**

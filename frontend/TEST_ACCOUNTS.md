# Test Accounts for Development

## Quick Access Test Accounts

Use these credentials to test different user roles in the system.

---

## 👨‍💼 Admin Account

**Email**: `admin@eventapp.com`  
**Password**: `Admin123!`  
**Role**: Administrator  

**Access**:
- Admin Dashboard: `/admin/dashboard`
- Manage Events: `/admin/manage-events`
- Manage Users: `/admin/manage-users`
- Reports: `/admin/reports`

---

## 🎪 Organizer Account

**Email**: `organizer@eventapp.com`  
**Password**: `Organizer123!`  
**Role**: Event Organizer  

**Access**:
- Organizer Dashboard: `/organizer/dashboard`
- My Events: `/organizer/my-events`
- Attendees: `/organizer/attendees`
- Check-In Scanner: `/organizer/scanner`

---

## 🎫 Attendee Account

**Email**: `attendee@eventapp.com`  
**Password**: `Attendee123!`  
**Role**: Event Attendee  

**Access**:
- Browse Events: `/attendee/events`
- Event Details: `/attendee/events/:id`
- My Tickets: `/attendee/tickets`
- Register for Events: `/attendee/register/:id`

---

## 🧪 Additional Test Accounts

### Organizer #2
**Email**: `john.organizer@eventapp.com`  
**Password**: `John123!`  
**Name**: John Smith  
**Role**: Organizer

### Attendee #2
**Email**: `jane.attendee@eventapp.com`  
**Password**: `Jane123!`  
**Name**: Jane Doe  
**Role**: Attendee

### Attendee #3
**Email**: `bob.attendee@eventapp.com`  
**Password**: `Bob123!`  
**Name**: Bob Johnson  
**Role**: Attendee

---

## 🚀 Quick Start Testing

### 1. Test Admin Flow
```
1. Login with: admin@eventapp.com / Admin123!
2. Navigate to Admin Dashboard
3. Try:
   - View statistics
   - Manage all events (create, edit, delete)
   - Manage users
   - View reports and analytics
```

### 2. Test Organizer Flow
```
1. Login with: organizer@eventapp.com / Organizer123!
2. Navigate to Organizer Dashboard
3. Try:
   - Create a new event
   - View your events
   - Check attendee lists
   - Use the QR scanner
```

### 3. Test Attendee Flow
```
1. Login with: attendee@eventapp.com / Attendee123!
2. Navigate to Browse Events
3. Try:
   - Search and filter events
   - View event details
   - Register for an event
   - View your tickets
```

---

## 🔐 Default Login Behavior

After login, users are automatically redirected based on their role:

- **Admin** → `/admin/dashboard`
- **Organizer** → `/organizer/dashboard`
- **Attendee** → `/attendee/events`

---

## 💡 Testing Tips

### Testing Authentication
1. Try logging in with each account type
2. Verify automatic redirects work
3. Try accessing unauthorized routes (should redirect to login)
4. Test logout functionality

### Testing Role-Based Access
1. Login as Admin - try accessing `/organizer/dashboard` (should be blocked)
2. Login as Organizer - try accessing `/admin/dashboard` (should be blocked)
3. Login as Attendee - try accessing `/admin/dashboard` (should be blocked)

### Testing Page Features
1. **Search & Filter**: Try searching events, users, attendees
2. **CRUD Operations**: Create, edit, delete events/users
3. **Forms**: Test validation on registration forms
4. **Modals**: Open/close create/edit modals
5. **Responsive**: Resize browser to test mobile views

---

## 🗄️ Mock Data Available

When logged in, you'll see mock data for:
- **Events**: 6+ sample events
- **Tickets**: 4+ sample tickets
- **Attendees**: Sample attendee lists
- **Statistics**: Dashboard metrics
- **Reports**: Analytics data

---

## 🔄 Password Reset (Future)

Currently not implemented. Use the test accounts above.

---

## ⚠️ Important Notes

1. **No Real Backend**: These accounts work with mock authentication
2. **Data Not Persistent**: Refreshing may reset mock data
3. **localStorage Used**: Auth tokens stored locally
4. **Development Only**: These are test accounts for development

---

## 🎯 Recommended Testing Order

### Day 1: Basic Navigation
1. Test login with all 3 roles
2. Explore each dashboard
3. Navigate through all menu items

### Day 2: Admin Features
1. Login as Admin
2. Create/edit/delete events
3. Manage user roles
4. View reports

### Day 3: Organizer Features
1. Login as Organizer
2. Create your own events
3. View attendee lists
4. Test QR scanner

### Day 4: Attendee Features
1. Login as Attendee
2. Browse and search events
3. Register for events
4. View tickets with QR codes

### Day 5: Integration Testing
1. Create event as Organizer
2. Register as Attendee
3. Check-in as Organizer
4. View reports as Admin

---

## 🐛 Known Limitations (Mock Mode)

- ✅ UI and navigation fully functional
- ✅ Forms and validation working
- ⚠️ Data doesn't persist between sessions
- ⚠️ API calls return mock data
- ⚠️ QR codes are placeholders
- ⚠️ Email notifications not sent
- ⚠️ Payment processing not implemented

---

## 🔧 For Backend Integration

When connecting to a real backend:
1. These accounts should be seeded in the database
2. Passwords should be properly hashed
3. JWT tokens should be generated server-side
4. Real QR codes should be generated
5. Email notifications should be configured

---

**Happy Testing! 🎉**

If you encounter any issues, check the browser console for error messages.

# Quick Start Guide

## Testing the Authentication System

### 1. Start the Development Server

```bash
cd frontend
npm run dev
```

Visit: `http://localhost:5173`

### 2. Test the UI (Without Backend)

You can view and interact with the forms immediately:

- Visit `http://localhost:5173/login` to see the login page
- Visit `http://localhost:5173/register` to see the registration page
- Try filling out forms to see validation in action

**Note:** Without a backend, you'll see connection errors when submitting. This is expected!

### 3. Backend Integration

To make the authentication fully functional, you need to set up backend endpoints:

#### Required Endpoints:

**POST /api/auth/login**
- Request body: `{ email, password }`
- Response: `{ success: true, token: "jwt_token", user: {...} }`

**POST /api/auth/register**
- Request body: `{ firstName, lastName, email, password, role, phone }`
- Response: `{ success: true, token: "jwt_token", user: {...} }`

### 4. Mock Backend (For Testing)

If you want to test without a real backend, you can temporarily modify the auth context:

In `authcontext.jsx`, replace the fetch calls with mock data:

```javascript
// Mock login
const login = async (email, password) => {
  try {
    setError(null);
    setLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock successful response
    const mockUser = {
      id: '123',
      email: email,
      firstName: 'Test',
      lastName: 'User',
      role: 'attendee'
    };
    
    const mockToken = 'mock-jwt-token-12345';
    
    localStorage.setItem('user', JSON.stringify(mockUser));
    localStorage.setItem('token', mockToken);
    setUser(mockUser);
    
    return { success: true, user: mockUser };
  } catch (err) {
    setError(err.message);
    return { success: false, error: err.message };
  } finally {
    setLoading(false);
  }
};
```

### 5. Features to Test

- [ ] Form validation (try submitting empty forms)
- [ ] Email format validation
- [ ] Password strength validation
- [ ] Password confirmation matching
- [ ] Role selection (Attendee vs Organizer)
- [ ] Navigation between login and register
- [ ] Error message display
- [ ] Loading states

### 6. Expected Behavior

**Login Flow:**
1. User enters email and password
2. Form validates input
3. Request sent to backend
4. On success: User redirected based on role
   - Admin → `/admin/dashboard`
   - Organizer → `/organizer/dashboard`
   - Attendee → `/events`
5. On error: Error message displayed

**Register Flow:**
1. User fills registration form
2. Selects account type (Attendee/Organizer)
3. Form validates all fields
4. Request sent to backend
5. On success: Auto-login and redirect
6. On error: Error message displayed

## Environment Configuration

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:5000
```

Update authcontext.jsx to use:
```javascript
const API_URL = import.meta.env.VITE_API_URL;
```

## Common Issues

### Issue: Forms not submitting
- Check browser console for errors
- Verify backend is running
- Check CORS configuration

### Issue: Validation not working
- Check browser console
- Clear browser cache
- Verify form field names match

### Issue: Redirects not working
- Ensure react-router-dom is installed
- Check App.jsx routing setup
- Verify protected routes configuration

## Next Steps

After confirming authentication works:

1. Build the event listing page
2. Create user dashboard
3. Implement QR code generation
4. Build the scanner component
5. Add event management for organizers
6. Create admin panel

## Testing Checklist

- [ ] Registration form displays correctly
- [ ] Login form displays correctly
- [ ] All form validations work
- [ ] Error messages show properly
- [ ] Loading states display
- [ ] Navigation links work
- [ ] Forms are responsive on mobile
- [ ] Backend integration successful
- [ ] Tokens stored correctly
- [ ] Protected routes redirect properly

Good luck! 🚀

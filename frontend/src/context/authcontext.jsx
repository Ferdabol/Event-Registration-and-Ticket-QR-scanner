import { createContext, useState, useContext, useEffect } from 'react';
import PropTypes from 'prop-types';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check for existing session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    
    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      setError(null);
      setLoading(true);

      // Mock authentication for testing (remove when backend is ready)
      await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API delay

      const mockUsers = {
        'admin@eventapp.com': {
          id: '1',
          email: 'admin@eventapp.com',
          name: 'Admin User',
          role: 'admin',
          password: 'Admin123!'
        },
        'organizer@eventapp.com': {
          id: '2',
          email: 'organizer@eventapp.com',
          name: 'Event Organizer',
          role: 'organizer',
          password: 'Organizer123!'
        },
        'attendee@eventapp.com': {
          id: '3',
          email: 'attendee@eventapp.com',
          name: 'John Attendee',
          role: 'attendee',
          password: 'Attendee123!'
        },
        'john.organizer@eventapp.com': {
          id: '4',
          email: 'john.organizer@eventapp.com',
          name: 'John Smith',
          role: 'organizer',
          password: 'John123!'
        },
        'jane.attendee@eventapp.com': {
          id: '5',
          email: 'jane.attendee@eventapp.com',
          name: 'Jane Doe',
          role: 'attendee',
          password: 'Jane123!'
        },
        'bob.attendee@eventapp.com': {
          id: '6',
          email: 'bob.attendee@eventapp.com',
          name: 'Bob Johnson',
          role: 'attendee',
          password: 'Bob123!'
        }
      };

      const user = mockUsers[email.toLowerCase()];

      if (!user || user.password !== password) {
        throw new Error('Invalid email or password');
      }

      const userData = {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      };

      const mockToken = 'mock-jwt-token-' + user.id;

      // Store user and token
      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('token', mockToken);
      setUser(userData);
      
      return { success: true, user: userData };

      /* Real API call (uncomment when backend is ready)
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }

      localStorage.setItem('user', JSON.stringify(data.user));
      localStorage.setItem('token', data.token);
      setUser(data.user);
      
      return { success: true, user: data.user };
      */
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setError(null);
      setLoading(true);

      // Mock registration for testing (remove when backend is ready)
      await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API delay

      // Check if email already exists
      const existingEmails = [
        'admin@eventapp.com',
        'organizer@eventapp.com',
        'attendee@eventapp.com',
        'john.organizer@eventapp.com',
        'jane.attendee@eventapp.com',
        'bob.attendee@eventapp.com'
      ];

      if (existingEmails.includes(userData.email.toLowerCase())) {
        throw new Error('Email already registered');
      }

      const newUser = {
        id: 'user-' + Date.now(),
        email: userData.email,
        name: userData.name,
        role: userData.role || 'attendee'
      };

      const mockToken = 'mock-jwt-token-' + newUser.id;

      // Auto-login after successful registration
      localStorage.setItem('user', JSON.stringify(newUser));
      localStorage.setItem('token', mockToken);
      setUser(newUser);
      
      return { success: true, user: newUser };

      /* Real API call (uncomment when backend is ready)
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      localStorage.setItem('user', JSON.stringify(data.user));
      localStorage.setItem('token', data.token);
      setUser(data.user);
      
      return { success: true, user: data.user };
      */
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
    setError(null);
  };

  const value = {
    user,
    loading,
    error,
    login,
    register,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default AuthContext;

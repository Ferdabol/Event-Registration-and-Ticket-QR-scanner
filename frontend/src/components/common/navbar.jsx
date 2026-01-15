import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/authcontext';
import './common.css';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsProfileDropdownOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleProfileDropdown = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const getDashboardLink = () => {
    if (!user) return '/';
    switch (user.role) {
      case 'admin':
        return '/admin/dashboard';
      case 'organizer':
        return '/organizer/dashboard';
      case 'attendee':
        return '/attendee/events';
      default:
        return '/login';
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
          <span>EventHub</span>
        </Link>

        {/* Desktop Menu */}
        <div className="navbar-menu">
          {isAuthenticated ? (
            <>
              <Link to={getDashboardLink()} className="navbar-link">Dashboard</Link>
              
              {user?.role === 'attendee' && (
                <Link to="/my-tickets" className="navbar-link">My Tickets</Link>
              )}
              
              {user?.role === 'organizer' && (
                <>
                  <Link to="/organizer/my-events" className="navbar-link">My Events</Link>
                  <Link to="/organizer/scanner" className="navbar-link">Scanner</Link>
                </>
              )}
              
              {user?.role === 'admin' && (
                <>
                  <Link to="/admin/manage-events" className="navbar-link">Manage Events</Link>
                  <Link to="/admin/manage-users" className="navbar-link">Users</Link>
                </>
              )}
            </>
          ) : (
            <>
              <Link to="/about" className="navbar-link">About</Link>
              <Link to="/contact" className="navbar-link">Contact</Link>
            </>
          )}
        </div>

        {/* Right Side Actions */}
        <div className="navbar-actions">
          {isAuthenticated ? (
            <div className="profile-dropdown">
              <button 
                className="profile-button" 
                onClick={toggleProfileDropdown}
                aria-label="User menu"
              >
                <div className="profile-avatar">
                  {user?.firstName?.[0]}{user?.lastName?.[0]}
                </div>
                <span className="profile-name">{user?.firstName}</span>
                <svg 
                  width="16" 
                  height="16" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2"
                  className={isProfileDropdownOpen ? 'rotate-180' : ''}
                >
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>

              {isProfileDropdownOpen && (
                <div className="dropdown-menu">
                  <div className="dropdown-header">
                    <p className="dropdown-name">{user?.firstName} {user?.lastName}</p>
                    <p className="dropdown-email">{user?.email}</p>
                    <span className="dropdown-badge">{user?.role}</span>
                  </div>
                  <div className="dropdown-divider"></div>
                  <Link 
                    to={getDashboardLink()} 
                    className="dropdown-item"
                    onClick={() => setIsProfileDropdownOpen(false)}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="7" height="7"></rect>
                      <rect x="14" y="3" width="7" height="7"></rect>
                      <rect x="14" y="14" width="7" height="7"></rect>
                      <rect x="3" y="14" width="7" height="7"></rect>
                    </svg>
                    Dashboard
                  </Link>
                  <Link 
                    to="/profile" 
                    className="dropdown-item"
                    onClick={() => setIsProfileDropdownOpen(false)}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                    Profile
                  </Link>
                  <div className="dropdown-divider"></div>
                  <button 
                    className="dropdown-item dropdown-item-danger"
                    onClick={handleLogout}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                      <polyline points="16 17 21 12 16 7"></polyline>
                      <line x1="21" y1="12" x2="9" y2="12"></line>
                    </svg>
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="btn-secondary">Login</Link>
              <Link to="/register" className="btn-primary-nav">Get Started</Link>
            </>
          )}

          {/* Mobile Menu Button */}
          <button 
            className="mobile-menu-button" 
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="mobile-menu">
          {isAuthenticated ? (
            <>
              <div className="mobile-menu-header">
                <div className="profile-avatar-mobile">
                  {user?.firstName?.[0]}{user?.lastName?.[0]}
                </div>
                <div>
                  <p className="mobile-menu-name">{user?.firstName} {user?.lastName}</p>
                  <p className="mobile-menu-email">{user?.email}</p>
                </div>
              </div>
              
              <Link to={getDashboardLink()} className="mobile-menu-link" onClick={closeMobileMenu}>
                Dashboard
              </Link>
              
              {user?.role === 'attendee' && (
                <Link to="/my-tickets" className="mobile-menu-link" onClick={closeMobileMenu}>
                  My Tickets
                </Link>
              )}
              
              {user?.role === 'organizer' && (
                <>
                  <Link to="/organizer/my-events" className="mobile-menu-link" onClick={closeMobileMenu}>
                    My Events
                  </Link>
                  <Link to="/organizer/scanner" className="mobile-menu-link" onClick={closeMobileMenu}>
                    Scanner
                  </Link>
                </>
              )}
              
              {user?.role === 'admin' && (
                <>
                  <Link to="/admin/manage-events" className="mobile-menu-link" onClick={closeMobileMenu}>
                    Manage Events
                  </Link>
                  <Link to="/admin/manage-users" className="mobile-menu-link" onClick={closeMobileMenu}>
                    Users
                  </Link>
                </>
              )}
              
              <div className="mobile-menu-divider"></div>
              <Link to="/profile" className="mobile-menu-link" onClick={closeMobileMenu}>
                Profile
              </Link>
              <button className="mobile-menu-link mobile-menu-logout" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/about" className="mobile-menu-link" onClick={closeMobileMenu}>
                About
              </Link>
              <Link to="/contact" className="mobile-menu-link" onClick={closeMobileMenu}>
                Contact
              </Link>
              <div className="mobile-menu-divider"></div>
              <Link to="/login" className="mobile-menu-link" onClick={closeMobileMenu}>
                Login
              </Link>
              <Link to="/register" className="mobile-menu-link-primary" onClick={closeMobileMenu}>
                Get Started
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;

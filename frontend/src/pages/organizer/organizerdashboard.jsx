import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/authcontext';
import Navbar from '../../components/common/navbar';
import Footer from '../../components/common/footer';
import './organizer.css';

const OrganizerDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalEvents: 0,
    activeEvents: 0,
    totalAttendees: 0,
    totalRevenue: 0,
  });
  const [recentEvents, setRecentEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/organizer/dashboard', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setStats(data.stats);
        setRecentEvents(data.recentEvents || []);
      } else {
        // Mock data
        setStats({
          totalEvents: 12,
          activeEvents: 8,
          totalAttendees: 1543,
          totalRevenue: 45670,
        });
        setRecentEvents([
          {
            id: 1,
            title: 'Tech Conference 2025',
            date: '2025-08-15',
            registeredCount: 342,
            capacity: 500,
            revenue: 102258,
            status: 'active',
          },
          {
            id: 2,
            title: 'Summer Music Festival',
            date: '2025-07-20',
            registeredCount: 854,
            capacity: 1000,
            revenue: 128100,
            status: 'active',
          },
          {
            id: 3,
            title: 'Business Workshop',
            date: '2025-06-10',
            registeredCount: 45,
            capacity: 100,
            revenue: 0,
            status: 'active',
          },
        ]);
      }
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading dashboard...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="organizer-container">
        <div className="organizer-header">
          <div>
            <h1>Organizer Dashboard</h1>
            <p>Welcome back, {user?.firstName}! Here's your event overview.</p>
          </div>
          <Link to="/organizer/events/create" className="btn-primary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            Create New Event
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card stat-card-blue">
            <div className="stat-card-header">
              <div className="stat-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
              </div>
              <span className="stat-title">Total Events</span>
            </div>
            <div className="stat-value">{stats.totalEvents}</div>
            <Link to="/organizer/my-events" className="stat-link">View all →</Link>
          </div>

          <div className="stat-card stat-card-green">
            <div className="stat-card-header">
              <div className="stat-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              </div>
              <span className="stat-title">Active Events</span>
            </div>
            <div className="stat-value">{stats.activeEvents}</div>
          </div>

          <div className="stat-card stat-card-purple">
            <div className="stat-card-header">
              <div className="stat-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <span className="stat-title">Total Attendees</span>
            </div>
            <div className="stat-value">{stats.totalAttendees.toLocaleString()}</div>
          </div>

          <div className="stat-card stat-card-orange">
            <div className="stat-card-header">
              <div className="stat-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="1" x2="12" y2="23"></line>
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                </svg>
              </div>
              <span className="stat-title">Total Revenue</span>
            </div>
            <div className="stat-value">${stats.totalRevenue.toLocaleString()}</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="organizer-section">
          <h2>Quick Actions</h2>
          <div className="quick-actions">
            <Link to="/organizer/events/create" className="action-card">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              <h3>Create Event</h3>
              <p>Start organizing a new event</p>
            </Link>

            <Link to="/organizer/my-events" className="action-card">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
              <h3>Manage Events</h3>
              <p>Edit and update your events</p>
            </Link>

            <Link to="/organizer/scanner" className="action-card">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="9" y1="3" x2="9" y2="21"></line>
                <line x1="15" y1="3" x2="15" y2="21"></line>
              </svg>
              <h3>Check-In Scanner</h3>
              <p>Scan tickets at your events</p>
            </Link>

            <Link to="/organizer/attendees" className="action-card">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
              <h3>View Attendees</h3>
              <p>Manage your event attendees</p>
            </Link>
          </div>
        </div>

        {/* Recent Events */}
        <div className="organizer-section">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2>Recent Events</h2>
            <Link to="/organizer/my-events" className="text-link">View All →</Link>
          </div>
          {recentEvents.length > 0 ? (
            <div className="data-table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Event</th>
                    <th>Date</th>
                    <th>Registrations</th>
                    <th>Revenue</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentEvents.map(event => (
                    <tr key={event.id}>
                      <td><strong>{event.title}</strong></td>
                      <td>{new Date(event.date).toLocaleDateString()}</td>
                      <td>
                        {event.registeredCount} / {event.capacity}
                        <div style={{ 
                          width: '100%', 
                          height: '4px', 
                          background: '#e5e7eb', 
                          borderRadius: '2px',
                          marginTop: '4px'
                        }}>
                          <div style={{
                            width: `${(event.registeredCount / event.capacity) * 100}%`,
                            height: '100%',
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            borderRadius: '2px',
                          }}></div>
                        </div>
                      </td>
                      <td>${event.revenue.toLocaleString()}</td>
                      <td>
                        <span className={`status-badge status-${event.status}`}>
                          {event.status}
                        </span>
                      </td>
                      <td>
                        <div className="table-actions">
                          <Link
                            to={`/organizer/events/${event.id}`}
                            className="btn-icon"
                            title="View details"
                          >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                              <circle cx="12" cy="12" r="3"></circle>
                            </svg>
                          </Link>
                          <Link
                            to={`/organizer/events/${event.id}/edit`}
                            className="btn-icon btn-edit"
                            title="Edit event"
                          >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                            </svg>
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="no-data">No events yet. Create your first event to get started!</p>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default OrganizerDashboard;

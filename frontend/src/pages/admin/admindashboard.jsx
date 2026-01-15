import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/authcontext';
import Navbar from '../../components/common/navbar';
import Footer from '../../components/common/footer';
import './admin.css';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalEvents: 0,
    totalUsers: 0,
    totalTickets: 0,
    revenue: 0,
    activeEvents: 0,
    upcomingEvents: 0,
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // TODO: Replace with actual API calls
      const response = await fetch('http://localhost:5000/api/admin/dashboard', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setStats(data.stats);
        setRecentActivity(data.recentActivity || []);
      } else {
        // Mock data for demo
        setStats({
          totalEvents: 156,
          totalUsers: 1234,
          totalTickets: 5678,
          revenue: 125340,
          activeEvents: 45,
          upcomingEvents: 23,
        });
        setRecentActivity([
          { id: 1, type: 'event', message: 'New event created: Tech Conference 2025', time: '5 minutes ago' },
          { id: 2, type: 'user', message: 'New user registration: john@example.com', time: '15 minutes ago' },
          { id: 3, type: 'ticket', message: '25 tickets sold for Summer Music Festival', time: '1 hour ago' },
          { id: 4, type: 'event', message: 'Event cancelled: Workshop Series', time: '2 hours ago' },
        ]);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      // Set mock data on error
      setStats({
        totalEvents: 156,
        totalUsers: 1234,
        totalTickets: 5678,
        revenue: 125340,
        activeEvents: 45,
        upcomingEvents: 23,
      });
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ title, value, icon, color, change, link }) => (
    <div className={`stat-card stat-card-${color}`}>
      <div className="stat-card-header">
        <div className="stat-icon">{icon}</div>
        <span className="stat-title">{title}</span>
      </div>
      <div className="stat-value">{value}</div>
      {change && (
        <div className={`stat-change ${change.type}`}>
          {change.type === 'increase' ? '↑' : '↓'} {change.value}
        </div>
      )}
      {link && (
        <Link to={link} className="stat-link">
          View details →
        </Link>
      )}
    </div>
  );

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
      <div className="admin-container">
        <div className="admin-header">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Welcome back, {user?.firstName}! Here's what's happening today.</p>
          </div>
          <div className="header-actions">
            <button className="btn-secondary" onClick={fetchDashboardData}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="23 4 23 10 17 10"></polyline>
                <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
              </svg>
              Refresh
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          <StatCard
            title="Total Events"
            value={stats.totalEvents}
            color="blue"
            icon={
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
            }
            change={{ type: 'increase', value: '12% this month' }}
            link="/admin/manage-events"
          />

          <StatCard
            title="Total Users"
            value={stats.totalUsers}
            color="green"
            icon={
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            }
            change={{ type: 'increase', value: '8% this month' }}
            link="/admin/manage-users"
          />

          <StatCard
            title="Tickets Sold"
            value={stats.totalTickets}
            color="purple"
            icon={
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 13.5V4a2 2 0 0 1 2-2h8.5L20 7.5V20a2 2 0 0 1-2 2h-5.5"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
              </svg>
            }
            change={{ type: 'increase', value: '23% this month' }}
          />

          <StatCard
            title="Revenue"
            value={`$${stats.revenue.toLocaleString()}`}
            color="orange"
            icon={
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="1" x2="12" y2="23"></line>
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
              </svg>
            }
            change={{ type: 'increase', value: '15% this month' }}
            link="/admin/reports"
          />

          <StatCard
            title="Active Events"
            value={stats.activeEvents}
            color="teal"
            icon={
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
            }
          />

          <StatCard
            title="Upcoming Events"
            value={stats.upcomingEvents}
            color="pink"
            icon={
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
            }
          />
        </div>

        {/* Quick Actions */}
        <div className="admin-section">
          <h2>Quick Actions</h2>
          <div className="quick-actions">
            <Link to="/admin/manage-events" className="action-card">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              <h3>Manage Events</h3>
              <p>View and manage all events</p>
            </Link>

            <Link to="/admin/manage-users" className="action-card">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
              <h3>Manage Users</h3>
              <p>View and manage all users</p>
            </Link>

            <Link to="/admin/reports" className="action-card">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="20" x2="12" y2="10"></line>
                <line x1="18" y1="20" x2="18" y2="4"></line>
                <line x1="6" y1="20" x2="6" y2="16"></line>
              </svg>
              <h3>View Reports</h3>
              <p>Analytics and insights</p>
            </Link>

            <button className="action-card" onClick={fetchDashboardData}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              <h3>System Status</h3>
              <p>Check system health</p>
            </button>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="admin-section">
          <h2>Recent Activity</h2>
          <div className="activity-list">
            {recentActivity.length > 0 ? (
              recentActivity.map(activity => (
                <div key={activity.id} className="activity-item">
                  <div className={`activity-icon activity-${activity.type}`}>
                    {activity.type === 'event' && (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="16" y1="2" x2="16" y2="6"></line>
                        <line x1="8" y1="2" x2="8" y2="6"></line>
                        <line x1="3" y1="10" x2="21" y2="10"></line>
                      </svg>
                    )}
                    {activity.type === 'user' && (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                      </svg>
                    )}
                    {activity.type === 'ticket' && (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 13.5V4a2 2 0 0 1 2-2h8.5L20 7.5V20a2 2 0 0 1-2 2h-5.5"></path>
                      </svg>
                    )}
                  </div>
                  <div className="activity-content">
                    <p className="activity-message">{activity.message}</p>
                    <span className="activity-time">{activity.time}</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="no-data">No recent activity</p>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default AdminDashboard;

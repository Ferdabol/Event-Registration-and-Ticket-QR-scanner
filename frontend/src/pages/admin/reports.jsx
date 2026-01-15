import { useState, useEffect } from 'react';
import Navbar from '../../components/common/navbar';
import Footer from '../../components/common/footer';
import './admin.css';

const Reports = () => {
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState('30'); // days
  const [exportFormat, setExportFormat] = useState('csv');

  useEffect(() => {
    fetchReportData();
  }, [dateRange]);

  const fetchReportData = async () => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:5000/api/admin/reports?days=${dateRange}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setReportData(data);
      } else {
        // Mock data
        setReportData({
          overview: {
            totalRevenue: 125340,
            totalTicketsSold: 5678,
            totalEvents: 156,
            averageTicketPrice: 87.5,
            revenueGrowth: 15.3,
            ticketGrowth: 23.1,
          },
          eventsByCategory: [
            { category: 'Technology', count: 45, revenue: 45000 },
            { category: 'Music', count: 32, revenue: 38000 },
            { category: 'Business', count: 28, revenue: 22000 },
            { category: 'Art', count: 25, revenue: 15000 },
            { category: 'Sports', count: 26, revenue: 5340 },
          ],
          topEvents: [
            { id: 1, title: 'Tech Conference 2025', tickets: 342, revenue: 102258 },
            { id: 2, title: 'Summer Music Festival', tickets: 8543, revenue: 12814 },
            { id: 3, title: 'Business Summit', tickets: 234, revenue: 23400 },
            { id: 4, title: 'Art Exhibition', tickets: 189, revenue: 4725 },
            { id: 5, title: 'Sports Tournament', tickets: 567, revenue: 28350 },
          ],
          userStats: {
            totalUsers: 1234,
            newUsers: 98,
            activeUsers: 876,
            attendees: 1000,
            organizers: 234,
          },
          revenueByMonth: [
            { month: 'Jan', revenue: 18500 },
            { month: 'Feb', revenue: 22300 },
            { month: 'Mar', revenue: 25700 },
            { month: 'Apr', revenue: 28900 },
            { month: 'May', revenue: 29940 },
          ],
        });
      }
    } catch (error) {
      console.error('Error fetching reports:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    alert(`Exporting report as ${exportFormat.toUpperCase()}...`);
    // TODO: Implement actual export functionality
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading reports...</p>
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
            <h1>Reports & Analytics</h1>
            <p>Comprehensive insights and statistics</p>
          </div>
          <div className="header-actions">
            <select
              className="filter-select"
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
            >
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
              <option value="90">Last 3 months</option>
              <option value="365">Last year</option>
            </select>
            <select
              className="filter-select"
              value={exportFormat}
              onChange={(e) => setExportFormat(e.target.value)}
            >
              <option value="csv">CSV</option>
              <option value="pdf">PDF</option>
              <option value="xlsx">Excel</option>
            </select>
            <button className="btn-primary" onClick={handleExport}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              Export
            </button>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="stats-grid">
          <div className="stat-card stat-card-blue">
            <div className="stat-card-header">
              <div className="stat-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="1" x2="12" y2="23"></line>
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                </svg>
              </div>
              <span className="stat-title">Total Revenue</span>
            </div>
            <div className="stat-value">${reportData.overview.totalRevenue.toLocaleString()}</div>
            <div className="stat-change increase">
              ↑ {reportData.overview.revenueGrowth}% from last period
            </div>
          </div>

          <div className="stat-card stat-card-green">
            <div className="stat-card-header">
              <div className="stat-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 13.5V4a2 2 0 0 1 2-2h8.5L20 7.5V20a2 2 0 0 1-2 2h-5.5"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                </svg>
              </div>
              <span className="stat-title">Tickets Sold</span>
            </div>
            <div className="stat-value">{reportData.overview.totalTicketsSold.toLocaleString()}</div>
            <div className="stat-change increase">
              ↑ {reportData.overview.ticketGrowth}% from last period
            </div>
          </div>

          <div className="stat-card stat-card-purple">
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
            <div className="stat-value">{reportData.overview.totalEvents}</div>
          </div>

          <div className="stat-card stat-card-orange">
            <div className="stat-card-header">
              <div className="stat-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="20" x2="12" y2="10"></line>
                  <line x1="18" y1="20" x2="18" y2="4"></line>
                  <line x1="6" y1="20" x2="6" y2="16"></line>
                </svg>
              </div>
              <span className="stat-title">Avg Ticket Price</span>
            </div>
            <div className="stat-value">${reportData.overview.averageTicketPrice}</div>
          </div>
        </div>

        {/* Charts */}
        <div className="charts-container">
          <div className="admin-section">
            <h2>Revenue by Month</h2>
            <div className="chart-placeholder">
              <div style={{ textAlign: 'left', padding: '1rem' }}>
                {reportData.revenueByMonth.map(item => (
                  <div key={item.month} style={{ marginBottom: '0.5rem' }}>
                    <strong>{item.month}:</strong> ${item.revenue.toLocaleString()}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="admin-section">
            <h2>User Statistics</h2>
            <div style={{ padding: '1rem' }}>
              <div style={{ marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span>Total Users:</span>
                  <strong>{reportData.userStats.totalUsers}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span>New Users (this period):</span>
                  <strong>{reportData.userStats.newUsers}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span>Active Users:</span>
                  <strong>{reportData.userStats.activeUsers}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span>Attendees:</span>
                  <strong>{reportData.userStats.attendees}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Organizers:</span>
                  <strong>{reportData.userStats.organizers}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Events by Category */}
        <div className="admin-section">
          <h2>Events by Category</h2>
          <div className="data-table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Number of Events</th>
                  <th>Revenue</th>
                  <th>Percentage</th>
                </tr>
              </thead>
              <tbody>
                {reportData.eventsByCategory.map(item => (
                  <tr key={item.category}>
                    <td><strong>{item.category}</strong></td>
                    <td>{item.count}</td>
                    <td>${item.revenue.toLocaleString()}</td>
                    <td>
                      {((item.revenue / reportData.overview.totalRevenue) * 100).toFixed(1)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Performing Events */}
        <div className="admin-section">
          <h2>Top Performing Events</h2>
          <div className="data-table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Event Title</th>
                  <th>Tickets Sold</th>
                  <th>Revenue</th>
                </tr>
              </thead>
              <tbody>
                {reportData.topEvents.map((event, index) => (
                  <tr key={event.id}>
                    <td>
                      <div style={{
                        width: '30px',
                        height: '30px',
                        borderRadius: '50%',
                        background: index < 3 ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#e5e7eb',
                        color: index < 3 ? 'white' : '#6b7280',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 'bold',
                      }}>
                        {index + 1}
                      </div>
                    </td>
                    <td><strong>{event.title}</strong></td>
                    <td>{event.tickets.toLocaleString()}</td>
                    <td>${event.revenue.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Additional Insights */}
        <div className="admin-section">
          <h2>Key Insights</h2>
          <div style={{ display: 'grid', gap: '1rem' }}>
            <div style={{ padding: '1rem', background: '#f0fdf4', borderRadius: '8px', borderLeft: '4px solid #10b981' }}>
              <strong style={{ color: '#065f46' }}>Revenue Growth</strong>
              <p style={{ margin: '0.5rem 0 0', color: '#047857' }}>
                Revenue increased by {reportData.overview.revenueGrowth}% compared to the previous period.
              </p>
            </div>

            <div style={{ padding: '1rem', background: '#eff6ff', borderRadius: '8px', borderLeft: '4px solid #3b82f6' }}>
              <strong style={{ color: '#1e40af' }}>Ticket Sales</strong>
              <p style={{ margin: '0.5rem 0 0', color: '#1e3a8a' }}>
                Sold {reportData.overview.totalTicketsSold.toLocaleString()} tickets with a {reportData.overview.ticketGrowth}% increase.
              </p>
            </div>

            <div style={{ padding: '1rem', background: '#fef3c7', borderRadius: '8px', borderLeft: '4px solid #f59e0b' }}>
              <strong style={{ color: '#92400e' }}>Popular Category</strong>
              <p style={{ margin: '0.5rem 0 0', color: '#78350f' }}>
                {reportData.eventsByCategory[0].category} is the most popular category with {reportData.eventsByCategory[0].count} events.
              </p>
            </div>

            <div style={{ padding: '1rem', background: '#fce7f3', borderRadius: '8px', borderLeft: '4px solid #ec4899' }}>
              <strong style={{ color: '#9f1239' }}>User Growth</strong>
              <p style={{ margin: '0.5rem 0 0', color: '#831843' }}>
                {reportData.userStats.newUsers} new users joined in the selected period.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Reports;

import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../../components/common/navbar';
import Footer from '../../components/common/footer';
import './organizer.css';

const AttendeeList = () => {
  const [searchParams] = useSearchParams();
  const eventId = searchParams.get('event');
  
  const [events, setEvents] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState(eventId || '');
  const [attendees, setAttendees] = useState([]);
  const [filteredAttendees, setFilteredAttendees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    fetchOrganizerEvents();
  }, []);

  useEffect(() => {
    if (selectedEventId) {
      fetchAttendees(selectedEventId);
    }
  }, [selectedEventId]);

  useEffect(() => {
    filterAttendees();
  }, [searchTerm, statusFilter, attendees]);

  const fetchOrganizerEvents = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/organizer/events', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setEvents(data.events || []);
        if (data.events.length > 0 && !selectedEventId) {
          setSelectedEventId(data.events[0].id.toString());
        }
      } else {
        // Mock data
        const mockEvents = [
          { id: 1, title: 'Tech Conference 2025', registeredCount: 342 },
          { id: 2, title: 'Summer Music Festival', registeredCount: 854 },
          { id: 3, title: 'Business Workshop', registeredCount: 85 },
        ];
        setEvents(mockEvents);
        if (!selectedEventId) {
          setSelectedEventId(mockEvents[0].id.toString());
        }
      }
    } catch (error) {
      console.error('Error fetching events:', error);
    }
  };

  const fetchAttendees = async (evtId) => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:5000/api/organizer/events/${evtId}/attendees`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setAttendees(data.attendees || []);
      } else {
        // Mock data
        setAttendees([
          {
            id: 1,
            firstName: 'John',
            lastName: 'Doe',
            email: 'john@example.com',
            phone: '+1 (555) 123-4567',
            ticketId: 'TKT-001-2025',
            registrationDate: '2025-01-20',
            checkInStatus: 'checked-in',
            checkInTime: '2025-01-25T09:15:00',
            company: 'Tech Corp',
          },
          {
            id: 2,
            firstName: 'Jane',
            lastName: 'Smith',
            email: 'jane@example.com',
            phone: '+1 (555) 987-6543',
            ticketId: 'TKT-002-2025',
            registrationDate: '2025-01-22',
            checkInStatus: 'registered',
            checkInTime: null,
            company: 'Design Studio',
          },
          {
            id: 3,
            firstName: 'Bob',
            lastName: 'Johnson',
            email: 'bob@example.com',
            phone: '+1 (555) 456-7890',
            ticketId: 'TKT-003-2025',
            registrationDate: '2025-01-25',
            checkInStatus: 'registered',
            checkInTime: null,
            company: null,
          },
          {
            id: 4,
            firstName: 'Alice',
            lastName: 'Williams',
            email: 'alice@example.com',
            phone: '+1 (555) 321-0987',
            ticketId: 'TKT-004-2025',
            registrationDate: '2025-01-18',
            checkInStatus: 'checked-in',
            checkInTime: '2025-01-25T09:30:00',
            company: 'Marketing Co',
          },
        ]);
      }
    } catch (error) {
      console.error('Error fetching attendees:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterAttendees = () => {
    let filtered = [...attendees];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(attendee =>
        attendee.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        attendee.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        attendee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        attendee.ticketId.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(attendee => attendee.checkInStatus === statusFilter);
    }

    setFilteredAttendees(filtered);
  };

  const handleExport = () => {
    alert('Exporting attendee list to CSV...');
    // TODO: Implement CSV export
  };

  const selectedEvent = events.find(e => e.id.toString() === selectedEventId);

  if (loading && !attendees.length) {
    return (
      <>
        <Navbar />
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading attendees...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="attendees-container">
        <div className="organizer-header">
          <div>
            <h1>Attendee Management</h1>
            <p>View and manage attendees for your events</p>
          </div>
          <button className="btn-export" onClick={handleExport}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            Export to CSV
          </button>
        </div>

        {/* Event Selector and Filters */}
        <div className="organizer-section">
          <div className="attendees-filters">
            <select
              className="filter-select"
              value={selectedEventId}
              onChange={(e) => setSelectedEventId(e.target.value)}
            >
              {events.map(event => (
                <option key={event.id} value={event.id}>
                  {event.title} ({event.registeredCount || 0} attendees)
                </option>
              ))}
            </select>

            <input
              type="text"
              className="filter-input"
              placeholder="Search by name, email, or ticket ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <select
              className="filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="registered">Registered</option>
              <option value="checked-in">Checked In</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          {/* Stats */}
          {selectedEvent && (
            <div className="stats-grid" style={{ marginTop: '1.5rem' }}>
              <div className="stat-card stat-card-blue">
                <div className="stat-card-header">
                  <span className="stat-title">Total Registered</span>
                </div>
                <div className="stat-value">{attendees.length}</div>
              </div>
              <div className="stat-card stat-card-green">
                <div className="stat-card-header">
                  <span className="stat-title">Checked In</span>
                </div>
                <div className="stat-value">
                  {attendees.filter(a => a.checkInStatus === 'checked-in').length}
                </div>
              </div>
              <div className="stat-card stat-card-purple">
                <div className="stat-card-header">
                  <span className="stat-title">Pending Check-In</span>
                </div>
                <div className="stat-value">
                  {attendees.filter(a => a.checkInStatus === 'registered').length}
                </div>
              </div>
              <div className="stat-card stat-card-orange">
                <div className="stat-card-header">
                  <span className="stat-title">Check-In Rate</span>
                </div>
                <div className="stat-value">
                  {attendees.length > 0
                    ? Math.round((attendees.filter(a => a.checkInStatus === 'checked-in').length / attendees.length) * 100)
                    : 0}%
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Attendees Table */}
        <div className="organizer-section">
          <h2>Attendee List ({filteredAttendees.length})</h2>
          {filteredAttendees.length > 0 ? (
            <div className="data-table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Company</th>
                    <th>Ticket ID</th>
                    <th>Registration Date</th>
                    <th>Status</th>
                    <th>Check-In Time</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAttendees.map(attendee => (
                    <tr key={attendee.id}>
                      <td>
                        <strong>{attendee.firstName} {attendee.lastName}</strong>
                      </td>
                      <td>{attendee.email}</td>
                      <td>{attendee.phone}</td>
                      <td>{attendee.company || '-'}</td>
                      <td>
                        <code style={{
                          background: '#f3f4f6',
                          padding: '0.25rem 0.5rem',
                          borderRadius: '4px',
                          fontSize: '0.875rem',
                        }}>
                          {attendee.ticketId}
                        </code>
                      </td>
                      <td>{new Date(attendee.registrationDate).toLocaleDateString()}</td>
                      <td>
                        <span className={`status-badge status-${attendee.checkInStatus}`}>
                          {attendee.checkInStatus === 'checked-in' ? 'Checked In' : 
                           attendee.checkInStatus === 'registered' ? 'Registered' : 
                           'Cancelled'}
                        </span>
                      </td>
                      <td>
                        {attendee.checkInTime
                          ? new Date(attendee.checkInTime).toLocaleString()
                          : '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="no-data">
              {searchTerm || statusFilter !== 'all'
                ? 'No attendees match your filters'
                : 'No attendees registered yet'}
            </p>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default AttendeeList;

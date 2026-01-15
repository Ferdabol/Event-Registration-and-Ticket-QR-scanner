import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/common/navbar';
import Footer from '../../components/common/footer';
import EventCard from '../../components/events/eventcard';
import EventForm from '../../components/events/eventform';
import './admin.css';

const ManageEvents = () => {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    fetchEvents();
  }, []);

  useEffect(() => {
    filterEvents();
  }, [searchTerm, filterStatus, events]);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/admin/events', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setEvents(data.events || []);
      } else {
        // Mock data
        setEvents([
          {
            id: 1,
            title: 'Tech Conference 2025',
            description: 'Annual technology conference featuring latest innovations',
            date: '2025-08-15',
            time: '09:00',
            location: 'San Francisco, CA',
            price: 299,
            capacity: 500,
            registeredCount: 342,
            status: 'active',
            category: 'Technology',
            organizer: { name: 'Tech Events Inc' },
            imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800'
          },
          {
            id: 2,
            title: 'Summer Music Festival',
            description: 'Three days of music, art, and culture',
            date: '2025-07-20',
            time: '14:00',
            location: 'Austin, TX',
            price: 150,
            capacity: 10000,
            registeredCount: 8543,
            status: 'active',
            category: 'Music',
            organizer: { name: 'Festival Productions' },
            imageUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800'
          },
          {
            id: 3,
            title: 'Business Workshop Series',
            description: 'Learn essential business skills from industry experts',
            date: '2025-06-10',
            time: '10:00',
            location: 'New York, NY',
            price: 0,
            capacity: 100,
            registeredCount: 45,
            status: 'upcoming',
            category: 'Business',
            organizer: { name: 'Business Academy' },
            imageUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800'
          },
          {
            id: 4,
            title: 'Art Exhibition 2025',
            description: 'Showcase of contemporary art from emerging artists',
            date: '2025-05-05',
            time: '18:00',
            location: 'Los Angeles, CA',
            price: 25,
            capacity: 200,
            registeredCount: 189,
            status: 'active',
            category: 'Art',
            organizer: { name: 'Modern Art Gallery' },
            imageUrl: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=800'
          },
        ]);
      }
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterEvents = () => {
    let filtered = [...events];

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(event =>
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by status
    if (filterStatus !== 'all') {
      filtered = filtered.filter(event => event.status === filterStatus);
    }

    setFilteredEvents(filtered);
  };

  const handleCreateEvent = () => {
    setSelectedEvent(null);
    setShowModal(true);
  };

  const handleEditEvent = (event) => {
    setSelectedEvent(event);
    setShowModal(true);
  };

  const handleDeleteEvent = async (eventId) => {
    if (!window.confirm('Are you sure you want to delete this event?')) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000/api/admin/events/${eventId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (response.ok) {
        setEvents(events.filter(e => e.id !== eventId));
        alert('Event deleted successfully!');
      } else {
        alert('Failed to delete event');
      }
    } catch (error) {
      console.error('Error deleting event:', error);
      alert('Error deleting event');
    }
  };

  const handleEventSubmit = async (formData) => {
    try {
      const url = selectedEvent
        ? `http://localhost:5000/api/admin/events/${selectedEvent.id}`
        : 'http://localhost:5000/api/admin/events';
      
      const method = selectedEvent ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert(selectedEvent ? 'Event updated successfully!' : 'Event created successfully!');
        setShowModal(false);
        fetchEvents();
      } else {
        alert('Failed to save event');
      }
    } catch (error) {
      console.error('Error saving event:', error);
      alert('Error saving event');
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading events...</p>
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
            <h1>Manage Events</h1>
            <p>View, edit, and manage all events in the system</p>
          </div>
          <div className="header-actions">
            <button className="btn-primary" onClick={handleCreateEvent}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
              Create Event
            </button>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="search-filter-bar">
          <input
            type="text"
            className="search-input"
            placeholder="Search events..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select
            className="filter-select"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="upcoming">Upcoming</option>
            <option value="past">Past</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        {/* Events Stats */}
        <div className="admin-section">
          <div className="stats-grid">
            <div className="stat-card stat-card-blue">
              <div className="stat-card-header">
                <span className="stat-title">Total Events</span>
              </div>
              <div className="stat-value">{events.length}</div>
            </div>
            <div className="stat-card stat-card-green">
              <div className="stat-card-header">
                <span className="stat-title">Active Events</span>
              </div>
              <div className="stat-value">
                {events.filter(e => e.status === 'active').length}
              </div>
            </div>
            <div className="stat-card stat-card-purple">
              <div className="stat-card-header">
                <span className="stat-title">Total Registrations</span>
              </div>
              <div className="stat-value">
                {events.reduce((sum, e) => sum + e.registeredCount, 0)}
              </div>
            </div>
            <div className="stat-card stat-card-orange">
              <div className="stat-card-header">
                <span className="stat-title">Total Revenue</span>
              </div>
              <div className="stat-value">
                ${events.reduce((sum, e) => sum + (e.price * e.registeredCount), 0).toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        {/* Events List */}
        <div className="admin-section">
          <h2>All Events ({filteredEvents.length})</h2>
          {filteredEvents.length > 0 ? (
            <div className="events-grid">
              {filteredEvents.map(event => (
                <div key={event.id} className="event-card-wrapper">
                  <EventCard event={event} />
                  <div className="event-card-actions">
                    <Link to={`/admin/events/${event.id}/attendees`} className="btn-secondary">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                        <circle cx="9" cy="7" r="4"></circle>
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                      </svg>
                      Attendees ({event.registeredCount})
                    </Link>
                    <button className="btn-secondary" onClick={() => handleEditEvent(event)}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                      </svg>
                      Edit
                    </button>
                    <button
                      className="btn-danger"
                      onClick={() => handleDeleteEvent(event.id)}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                      </svg>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-data">No events found</p>
          )}
        </div>
      </div>

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{selectedEvent ? 'Edit Event' : 'Create New Event'}</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
            <EventForm
              event={selectedEvent}
              onSubmit={handleEventSubmit}
              onCancel={() => setShowModal(false)}
            />
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default ManageEvents;

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/common/navbar';
import Footer from '../../components/common/footer';
import EventCard from '../../components/events/eventcard';
import EventForm from '../../components/events/eventform';
import './organizer.css';

const MyEvents = () => {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    fetchMyEvents();
  }, []);

  useEffect(() => {
    filterEvents();
  }, [filterStatus, events]);

  const fetchMyEvents = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/organizer/events', {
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
            description: 'Annual technology conference',
            date: '2025-08-15',
            time: '09:00',
            location: 'San Francisco, CA',
            price: 299,
            capacity: 500,
            registeredCount: 342,
            status: 'active',
            category: 'Technology',
            imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800'
          },
          {
            id: 2,
            title: 'Summer Music Festival',
            description: 'Three days of music',
            date: '2025-07-20',
            time: '14:00',
            location: 'Austin, TX',
            price: 150,
            capacity: 1000,
            registeredCount: 854,
            status: 'active',
            category: 'Music',
            imageUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800'
          },
          {
            id: 3,
            title: 'Business Workshop',
            date: '2024-12-10',
            time: '10:00',
            location: 'New York, NY',
            price: 0,
            capacity: 100,
            registeredCount: 85,
            status: 'past',
            category: 'Business',
            imageUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800'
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
    if (filterStatus === 'all') {
      setFilteredEvents(events);
    } else {
      setFilteredEvents(events.filter(e => e.status === filterStatus));
    }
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
      const response = await fetch(`http://localhost:5000/api/organizer/events/${eventId}`, {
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
        ? `http://localhost:5000/api/organizer/events/${selectedEvent.id}`
        : 'http://localhost:5000/api/organizer/events';
      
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
        fetchMyEvents();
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
          <p>Loading your events...</p>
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
            <h1>My Events</h1>
            <p>Manage all your organized events</p>
          </div>
          <button className="btn-primary" onClick={handleCreateEvent}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            Create New Event
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="organizer-section">
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
            <button
              className={`filter-btn ${filterStatus === 'all' ? 'active' : ''}`}
              onClick={() => setFilterStatus('all')}
              style={{
                padding: '0.625rem 1.5rem',
                border: '2px solid #e5e7eb',
                background: filterStatus === 'all' ? '#4f46e5' : 'white',
                color: filterStatus === 'all' ? 'white' : '#6b7280',
                borderRadius: '8px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              All Events ({events.length})
            </button>
            <button
              className={`filter-btn ${filterStatus === 'active' ? 'active' : ''}`}
              onClick={() => setFilterStatus('active')}
              style={{
                padding: '0.625rem 1.5rem',
                border: '2px solid #e5e7eb',
                background: filterStatus === 'active' ? '#4f46e5' : 'white',
                color: filterStatus === 'active' ? 'white' : '#6b7280',
                borderRadius: '8px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              Active
            </button>
            <button
              className={`filter-btn ${filterStatus === 'upcoming' ? 'active' : ''}`}
              onClick={() => setFilterStatus('upcoming')}
              style={{
                padding: '0.625rem 1.5rem',
                border: '2px solid #e5e7eb',
                background: filterStatus === 'upcoming' ? '#4f46e5' : 'white',
                color: filterStatus === 'upcoming' ? 'white' : '#6b7280',
                borderRadius: '8px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              Upcoming
            </button>
            <button
              className={`filter-btn ${filterStatus === 'past' ? 'active' : ''}`}
              onClick={() => setFilterStatus('past')}
              style={{
                padding: '0.625rem 1.5rem',
                border: '2px solid #e5e7eb',
                background: filterStatus === 'past' ? '#4f46e5' : 'white',
                color: filterStatus === 'past' ? 'white' : '#6b7280',
                borderRadius: '8px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              Past
            </button>
          </div>

          {/* Events Grid */}
          {filteredEvents.length > 0 ? (
            <div className="events-grid">
              {filteredEvents.map(event => (
                <div key={event.id} style={{ position: 'relative' }}>
                  <EventCard event={event} />
                  <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem', flexWrap: 'wrap' }}>
                    <Link
                      to={`/organizer/attendees?event=${event.id}`}
                      className="btn-secondary"
                      style={{
                        flex: 1,
                        minWidth: '120px',
                        justifyContent: 'center',
                        fontSize: '0.875rem',
                        padding: '0.625rem 1rem',
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                      }}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                        <circle cx="9" cy="7" r="4"></circle>
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                      </svg>
                      Attendees ({event.registeredCount})
                    </Link>
                    <button
                      className="btn-secondary"
                      onClick={() => handleEditEvent(event)}
                      style={{
                        flex: 1,
                        minWidth: '120px',
                        justifyContent: 'center',
                        fontSize: '0.875rem',
                        padding: '0.625rem 1rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                      }}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                      </svg>
                      Edit
                    </button>
                    <button
                      className="btn-danger"
                      onClick={() => handleDeleteEvent(event.id)}
                      style={{
                        flex: 1,
                        minWidth: '120px',
                        justifyContent: 'center',
                        fontSize: '0.875rem',
                        padding: '0.625rem 1rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                      }}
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
            <div className="no-data" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: '#9ca3af', marginBottom: '1rem' }}>
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              <h2 style={{ fontSize: '1.5rem', color: '#111827', marginBottom: '0.5rem' }}>No events found</h2>
              <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>
                {filterStatus === 'all'
                  ? "You haven't created any events yet."
                  : `No ${filterStatus} events found.`}
              </p>
              <button className="btn-primary" onClick={handleCreateEvent}>
                Create Your First Event
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Create/Edit Modal */}
      {showModal && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '1rem',
          }}
          onClick={() => setShowModal(false)}
        >
          <div
            style={{
              background: 'white',
              borderRadius: '12px',
              padding: '2rem',
              maxWidth: '600px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1.5rem',
              paddingBottom: '1rem',
              borderBottom: '2px solid #e5e7eb',
            }}>
              <h3 style={{ fontSize: '1.5rem', color: '#111827' }}>
                {selectedEvent ? 'Edit Event' : 'Create New Event'}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                style={{
                  padding: '0.5rem',
                  background: 'transparent',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  color: '#6b7280',
                  transition: 'all 0.2s ease',
                }}
              >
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

export default MyEvents;

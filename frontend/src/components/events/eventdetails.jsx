import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/authcontext';
import PropTypes from 'prop-types';
import './events.css';

const EventDetails = ({ event: propEvent }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [event, setEvent] = useState(propEvent || null);
  const [loading, setLoading] = useState(!propEvent);
  const [registering, setRegistering] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [ticketQuantity, setTicketQuantity] = useState(1);

  useEffect(() => {
    if (!propEvent && id) {
      fetchEventDetails();
    }
  }, [id, propEvent]);

  const fetchEventDetails = async () => {
    try {
      setLoading(true);
      // TODO: Replace with actual API call
      const response = await fetch(`http://localhost:5000/api/events/${id}`);
      if (!response.ok) throw new Error('Failed to fetch event details');
      const data = await response.json();
      setEvent(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const handleRegister = async () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/events/${id}` } });
      return;
    }

    try {
      setRegistering(true);
      setError(null);

      // TODO: Replace with actual API call
      const response = await fetch('http://localhost:5000/api/registrations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({
          eventId: event.id,
          userId: user.id,
          quantity: ticketQuantity,
        }),
      });

      if (!response.ok) throw new Error('Registration failed');

      setSuccess(true);
      setTimeout(() => {
        navigate('/my-tickets');
      }, 2000);
    } catch (err) {
      setError(err.message);
    } finally {
      setRegistering(false);
    }
  };

  if (loading) {
    return (
      <div className="event-details-loading">
        <div className="spinner"></div>
        <p>Loading event details...</p>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="event-details-error">
        <h2>Event not found</h2>
        <button onClick={() => navigate('/events')} className="btn-primary">
          Back to Events
        </button>
      </div>
    );
  }

  const isSoldOut = event.availableSeats === 0;
  const totalPrice = event.price * ticketQuantity;

  return (
    <div className="event-details">
      {/* Hero Section */}
      <div className="event-details-hero">
        <img 
          src={event.image || 'https://via.placeholder.com/1200x500?text=Event'} 
          alt={event.title}
          className="event-details-image"
        />
        <div className="event-details-overlay">
          <div className="event-details-header">
            <div>
              {event.category && (
                <span className="event-details-category">{event.category}</span>
              )}
              <h1 className="event-details-title">{event.title}</h1>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="event-details-container">
        <div className="event-details-main">
          {/* Info Cards */}
          <div className="event-info-cards">
            <div className="event-info-card">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              <div>
                <p className="info-label">Date</p>
                <p className="info-value">{formatDate(event.date)}</p>
              </div>
            </div>

            {event.time && (
              <div className="event-info-card">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
                <div>
                  <p className="info-label">Time</p>
                  <p className="info-value">{event.time}</p>
                </div>
              </div>
            )}

            <div className="event-info-card">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <div>
                <p className="info-label">Location</p>
                <p className="info-value">{event.location}</p>
              </div>
            </div>

            <div className="event-info-card">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
              <div>
                <p className="info-label">Available Seats</p>
                <p className="info-value">{event.availableSeats} / {event.totalSeats}</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="event-details-section">
            <h2>About This Event</h2>
            <p className="event-description">{event.description}</p>
          </div>

          {/* Organizer Info */}
          {event.organizer && (
            <div className="event-details-section">
              <h2>Organized By</h2>
              <div className="organizer-info">
                <div className="organizer-avatar">
                  {event.organizer.name?.[0] || 'O'}
                </div>
                <div>
                  <p className="organizer-name">{event.organizer.name}</p>
                  <p className="organizer-email">{event.organizer.email}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar - Registration Card */}
        <div className="event-details-sidebar">
          <div className="registration-card">
            <h3>Register for Event</h3>
            
            {success ? (
              <div className="alert alert-success">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
                <span>Registration successful! Redirecting...</span>
              </div>
            ) : error ? (
              <div className="alert alert-error">
                <span>{error}</span>
              </div>
            ) : null}

            <div className="price-section">
              <span className="price-label">Price per ticket</span>
              {event.price === 0 ? (
                <span className="price-free-large">Free</span>
              ) : (
                <span className="price-amount-large">${event.price}</span>
              )}
            </div>

            {!isSoldOut && (
              <div className="quantity-selector">
                <label htmlFor="quantity">Number of Tickets</label>
                <div className="quantity-controls">
                  <button
                    className="quantity-btn"
                    onClick={() => setTicketQuantity(Math.max(1, ticketQuantity - 1))}
                    disabled={ticketQuantity <= 1}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                  </button>
                  <input
                    type="number"
                    id="quantity"
                    value={ticketQuantity}
                    onChange={(e) => setTicketQuantity(Math.max(1, Math.min(event.availableSeats, parseInt(e.target.value) || 1)))}
                    min="1"
                    max={event.availableSeats}
                    className="quantity-input"
                  />
                  <button
                    className="quantity-btn"
                    onClick={() => setTicketQuantity(Math.min(event.availableSeats, ticketQuantity + 1))}
                    disabled={ticketQuantity >= event.availableSeats}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="12" y1="5" x2="12" y2="19"></line>
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                  </button>
                </div>
              </div>
            )}

            {event.price > 0 && !isSoldOut && (
              <div className="total-price">
                <span>Total</span>
                <span className="total-amount">${totalPrice.toFixed(2)}</span>
              </div>
            )}

            <button
              className="btn-register"
              onClick={handleRegister}
              disabled={isSoldOut || registering}
            >
              {registering ? 'Registering...' : isSoldOut ? 'Sold Out' : 'Register Now'}
            </button>

            {!isAuthenticated && (
              <p className="login-prompt">
                You need to <button onClick={() => navigate('/login')} className="link-button">login</button> to register
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

EventDetails.propTypes = {
  event: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    title: PropTypes.string,
    description: PropTypes.string,
    date: PropTypes.string,
    time: PropTypes.string,
    location: PropTypes.string,
    category: PropTypes.string,
    price: PropTypes.number,
    image: PropTypes.string,
    availableSeats: PropTypes.number,
    totalSeats: PropTypes.number,
    organizer: PropTypes.shape({
      name: PropTypes.string,
      email: PropTypes.string,
    }),
  }),
};

export default EventDetails;

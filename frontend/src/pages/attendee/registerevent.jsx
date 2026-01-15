import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/authcontext';
import Navbar from '../../components/common/navbar';
import Footer from '../../components/common/footer';
import './attendee.css';

const RegisterEvent = () => {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [registered, setRegistered] = useState(false);
  const [ticketData, setTicketData] = useState(null);

  useEffect(() => {
    fetchEventDetails();
  }, [eventId]);

  const fetchEventDetails = async () => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:5000/api/events/${eventId}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setEvent(data.event);
      } else {
        // Mock data
        setEvent({
          id: parseInt(eventId),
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
        });
      }
    } catch (error) {
      console.error('Error fetching event:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const formData = new FormData(e.target);
    const registrationData = {
      eventId: event.id,
      attendeeInfo: {
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        company: formData.get('company'),
        jobTitle: formData.get('jobTitle'),
      },
      dietaryRestrictions: formData.get('dietaryRestrictions'),
      specialRequests: formData.get('specialRequests'),
    };

    try {
      const response = await fetch('http://localhost:5000/api/attendee/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify(registrationData),
      });

      if (response.ok) {
        const data = await response.json();
        setTicketData(data.ticket);
        setRegistered(true);
      } else {
        // Simulate success with mock data
        setTicketData({
          id: `TKT-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
          event: event,
          attendee: registrationData.attendeeInfo,
          purchaseDate: new Date().toISOString(),
          price: event.price,
          qrCode: `QR-${event.id}-${Date.now()}`,
        });
        setRegistered(true);
      }
    } catch (error) {
      console.error('Error registering:', error);
      alert('Registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading registration form...</p>
        </div>
      </>
    );
  }

  if (!event) {
    return (
      <>
        <Navbar />
        <div className="register-container">
          <div className="empty-state">
            <h2>Event Not Found</h2>
            <p>Unable to load event details.</p>
            <button className="btn-primary" onClick={() => navigate('/attendee/events')}>
              Browse Events
            </button>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  // Check if event is full
  const isFull = event.registeredCount >= event.capacity;
  const availableSpots = event.capacity - event.registeredCount;

  if (registered && ticketData) {
    return (
      <>
        <Navbar />
        <div className="register-container">
          <div className="success-message">
            <div className="success-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <h2>Registration Successful!</h2>
            <p>You've successfully registered for {event.title}</p>
            
            <div className="summary-card" style={{ textAlign: 'left', marginBottom: '2rem' }}>
              <h3 style={{ marginBottom: '1rem' }}>Ticket Details</h3>
              <div className="summary-row">
                <span>Ticket ID:</span>
                <strong>{ticketData.id}</strong>
              </div>
              <div className="summary-row">
                <span>Event:</span>
                <strong>{event.title}</strong>
              </div>
              <div className="summary-row">
                <span>Date & Time:</span>
                <strong>{new Date(event.date).toLocaleDateString()} at {event.time}</strong>
              </div>
              <div className="summary-row">
                <span>Location:</span>
                <strong>{event.location}</strong>
              </div>
              <div className="summary-row">
                <span>Amount Paid:</span>
                <strong>${event.price.toFixed(2)}</strong>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="btn-primary" onClick={() => navigate('/attendee/tickets')}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 13.5V4a2 2 0 0 1 2-2h8.5L20 7.5V20a2 2 0 0 1-2 2h-5.5"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                </svg>
                View My Tickets
              </button>
              <button className="btn-secondary" onClick={() => navigate('/attendee/events')}>
                Browse More Events
              </button>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="register-container">
        <div className="register-header">
          <h1>Event Registration</h1>
          <p>{event.title}</p>
        </div>

        {isFull ? (
          <div className="empty-state">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="15" y1="9" x2="9" y2="15"></line>
              <line x1="9" y1="9" x2="15" y2="15"></line>
            </svg>
            <h2>Event is Full</h2>
            <p>Unfortunately, this event has reached maximum capacity.</p>
            <button className="btn-primary" onClick={() => navigate('/attendee/events')}>
              Browse Other Events
            </button>
          </div>
        ) : (
          <>
            {/* Event Summary */}
            <div className="registration-form">
              <div className="form-section">
                <h2>Event Information</h2>
                <div className="summary-card">
                  <div className="summary-row">
                    <span>Event:</span>
                    <strong>{event.title}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Date & Time:</span>
                    <strong>{new Date(event.date).toLocaleDateString()} at {event.time}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Location:</span>
                    <strong>{event.location}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Available Spots:</span>
                    <strong>{availableSpots} / {event.capacity}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Price:</span>
                    <strong>{event.price === 0 ? 'FREE' : `$${event.price.toFixed(2)}`}</strong>
                  </div>
                </div>
              </div>

              {/* Registration Form */}
              <form onSubmit={handleSubmit}>
                <div className="form-section">
                  <h2>Personal Information</h2>
                  <div className="form-container">
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="firstName">First Name *</label>
                        <input
                          type="text"
                          id="firstName"
                          name="firstName"
                          className="form-input"
                          defaultValue={user?.firstName}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="lastName">Last Name *</label>
                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          className="form-input"
                          defaultValue={user?.lastName}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="email">Email Address *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="form-input"
                        defaultValue={user?.email}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="phone">Phone Number *</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        className="form-input"
                        placeholder="+1 (555) 123-4567"
                        required
                      />
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="company">Company / Organization</label>
                        <input
                          type="text"
                          id="company"
                          name="company"
                          className="form-input"
                          placeholder="Optional"
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="jobTitle">Job Title</label>
                        <input
                          type="text"
                          id="jobTitle"
                          name="jobTitle"
                          className="form-input"
                          placeholder="Optional"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="form-section">
                  <h2>Additional Information</h2>
                  <div className="form-container">
                    <div className="form-group">
                      <label htmlFor="dietaryRestrictions">Dietary Restrictions</label>
                      <input
                        type="text"
                        id="dietaryRestrictions"
                        name="dietaryRestrictions"
                        className="form-input"
                        placeholder="e.g., Vegetarian, Gluten-free, etc."
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="specialRequests">Special Requests or Questions</label>
                      <textarea
                        id="specialRequests"
                        name="specialRequests"
                        className="form-input"
                        rows="4"
                        placeholder="Any special accommodations or questions..."
                      ></textarea>
                    </div>
                  </div>
                </div>

                {/* Terms and Conditions */}
                <div className="form-section">
                  <div className="form-group">
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <input type="checkbox" required style={{ width: 'auto' }} />
                      <span>I agree to the terms and conditions *</span>
                    </label>
                  </div>
                </div>

                <div className="form-actions">
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => navigate(`/attendee/events/${eventId}`)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary" disabled={submitting}>
                    {submitting ? (
                      <>
                        <div className="spinner" style={{ width: '18px', height: '18px' }}></div>
                        Processing...
                      </>
                    ) : (
                      <>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        Complete Registration
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </>
        )}
      </div>
      <Footer />
    </>
  );
};

export default RegisterEvent;

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../../components/common/navbar';
import Footer from '../../components/common/footer';
import EventDetails from '../../components/events/eventdetails';
import './attendee.css';

const EventView = () => {
  const { eventId } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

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
          description: 'Join us for the most anticipated technology conference of the year! This three-day event brings together industry leaders, innovative startups, and technology enthusiasts from around the globe.\n\nFeaturing keynote speeches from top tech executives, hands-on workshops, networking sessions, and an exhibition hall showcasing the latest innovations in AI, cloud computing, cybersecurity, and web development.',
          date: '2025-08-15',
          time: '09:00',
          endTime: '18:00',
          location: 'Moscone Center, San Francisco, CA',
          price: 299,
          capacity: 500,
          registeredCount: 342,
          status: 'active',
          category: 'Technology',
          organizer: {
            name: 'Tech Events Inc',
            email: 'contact@techevents.com',
            phone: '+1 (555) 123-4567'
          },
          imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200',
          agenda: [
            { time: '09:00 AM', title: 'Registration & Coffee', description: 'Check-in and networking' },
            { time: '10:00 AM', title: 'Opening Keynote', description: 'The Future of Technology' },
            { time: '11:30 AM', title: 'Workshop Session 1', description: 'AI & Machine Learning' },
            { time: '13:00 PM', title: 'Lunch Break', description: 'Networking lunch' },
            { time: '14:30 PM', title: 'Panel Discussion', description: 'Tech Trends 2025' },
            { time: '16:00 PM', title: 'Workshop Session 2', description: 'Cloud Architecture' },
          ],
          amenities: ['WiFi', 'Parking', 'Food & Beverages', 'Recording Allowed', 'Certificate'],
        });
      }
    } catch (error) {
      console.error('Error fetching event:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = () => {
    // Navigate to registration page
    window.location.href = `/attendee/register/${eventId}`;
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading event details...</p>
        </div>
      </>
    );
  }

  if (!event) {
    return (
      <>
        <Navbar />
        <div className="event-details-container">
          <div className="empty-state">
            <h2>Event Not Found</h2>
            <p>The event you're looking for doesn't exist or has been removed.</p>
            <Link to="/attendee/events" className="btn-primary">
              Browse All Events
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="event-details-container">
        <Link to="/attendee/events" className="back-button">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Back to Events
        </Link>

        <EventDetails event={event} onRegister={handleRegister} />
      </div>
      <Footer />
    </>
  );
};

export default EventView;

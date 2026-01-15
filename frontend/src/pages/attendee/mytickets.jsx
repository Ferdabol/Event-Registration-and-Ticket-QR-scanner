import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/authcontext';
import Navbar from '../../components/common/navbar';
import Footer from '../../components/common/footer';
import TicketCard from '../../components/tickets/ticketcard';
import './attendee.css';

const MyTickets = () => {
  const { user } = useAuth();
  const [tickets, setTickets] = useState([]);
  const [filteredTickets, setFilteredTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchTickets();
  }, []);

  useEffect(() => {
    filterTickets();
  }, [filter, tickets]);

  const fetchTickets = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/attendee/tickets', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setTickets(data.tickets || []);
      } else {
        // Mock data
        setTickets([
          {
            id: 'TKT-001-2025',
            event: {
              id: 1,
              title: 'Tech Conference 2025',
              date: '2025-08-15',
              time: '09:00',
              location: 'San Francisco, CA',
              imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400',
            },
            attendee: {
              name: `${user?.firstName} ${user?.lastName}`,
              email: user?.email,
            },
            price: 299,
            purchaseDate: '2025-01-20',
            status: 'valid',
            qrCode: 'QR-TKT-001-2025',
            checkInTime: null,
          },
          {
            id: 'TKT-002-2025',
            event: {
              id: 2,
              title: 'Summer Music Festival',
              date: '2025-07-20',
              time: '14:00',
              location: 'Austin, TX',
              imageUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400',
            },
            attendee: {
              name: `${user?.firstName} ${user?.lastName}`,
              email: user?.email,
            },
            price: 150,
            purchaseDate: '2025-02-10',
            status: 'valid',
            qrCode: 'QR-TKT-002-2025',
            checkInTime: null,
          },
          {
            id: 'TKT-003-2025',
            event: {
              id: 3,
              title: 'Business Workshop Series',
              date: '2025-06-10',
              time: '10:00',
              location: 'New York, NY',
              imageUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400',
            },
            attendee: {
              name: `${user?.firstName} ${user?.lastName}`,
              email: user?.email,
            },
            price: 0,
            purchaseDate: '2025-03-01',
            status: 'valid',
            qrCode: 'QR-TKT-003-2025',
            checkInTime: null,
          },
          {
            id: 'TKT-004-2024',
            event: {
              id: 4,
              title: 'Web Development Bootcamp',
              date: '2024-12-15',
              time: '09:00',
              location: 'Seattle, WA',
              imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400',
            },
            attendee: {
              name: `${user?.firstName} ${user?.lastName}`,
              email: user?.email,
            },
            price: 499,
            purchaseDate: '2024-11-20',
            status: 'used',
            qrCode: 'QR-TKT-004-2024',
            checkInTime: '2024-12-15T09:15:00',
          },
        ]);
      }
    } catch (error) {
      console.error('Error fetching tickets:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterTickets = () => {
    const now = new Date();
    let filtered = [...tickets];

    switch (filter) {
      case 'upcoming':
        filtered = tickets.filter(ticket => {
          const eventDate = new Date(ticket.event.date);
          return eventDate > now && ticket.status === 'valid';
        });
        break;
      case 'past':
        filtered = tickets.filter(ticket => {
          const eventDate = new Date(ticket.event.date);
          return eventDate < now || ticket.status === 'used';
        });
        break;
      case 'used':
        filtered = tickets.filter(ticket => ticket.status === 'used');
        break;
      case 'valid':
        filtered = tickets.filter(ticket => ticket.status === 'valid');
        break;
      default:
        filtered = tickets;
    }

    setFilteredTickets(filtered);
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading your tickets...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="tickets-container">
        <div className="tickets-header">
          <h1>My Tickets</h1>
          <p>View and manage all your event tickets</p>
        </div>

        {/* Filter Buttons */}
        <div className="tickets-filters">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Tickets ({tickets.length})
          </button>
          <button
            className={`filter-btn ${filter === 'upcoming' ? 'active' : ''}`}
            onClick={() => setFilter('upcoming')}
          >
            Upcoming
          </button>
          <button
            className={`filter-btn ${filter === 'past' ? 'active' : ''}`}
            onClick={() => setFilter('past')}
          >
            Past Events
          </button>
          <button
            className={`filter-btn ${filter === 'valid' ? 'active' : ''}`}
            onClick={() => setFilter('valid')}
          >
            Valid
          </button>
          <button
            className={`filter-btn ${filter === 'used' ? 'active' : ''}`}
            onClick={() => setFilter('used')}
          >
            Used
          </button>
        </div>

        {/* Tickets Grid */}
        {filteredTickets.length > 0 ? (
          <div className="tickets-grid">
            {filteredTickets.map(ticket => (
              <TicketCard key={ticket.id} ticket={ticket} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 13.5V4a2 2 0 0 1 2-2h8.5L20 7.5V20a2 2 0 0 1-2 2h-5.5"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
            </svg>
            <h2>No Tickets Found</h2>
            <p>
              {filter === 'all'
                ? "You haven't registered for any events yet."
                : `No ${filter} tickets found.`}
            </p>
            <Link to="/attendee/events" className="btn-primary">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
              </svg>
              Browse Events
            </Link>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default MyTickets;

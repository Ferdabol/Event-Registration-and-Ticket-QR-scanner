import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/common/navbar';
import Footer from '../../components/common/footer';
import EventCard from '../../components/events/eventcard';
import './attendee.css';

const EventList = () => {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [priceFilter, setPriceFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date');

  useEffect(() => {
    fetchEvents();
  }, []);

  useEffect(() => {
    filterAndSortEvents();
  }, [searchTerm, categoryFilter, priceFilter, sortBy, events]);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/events', {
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
            description: 'Annual technology conference featuring the latest innovations in AI, cloud computing, and web development',
            date: '2025-08-15',
            time: '09:00',
            location: 'San Francisco, CA',
            price: 299,
            capacity: 500,
            registeredCount: 342,
            status: 'active',
            category: 'Technology',
            organizer: { name: 'Tech Events Inc', email: 'contact@techevents.com' },
            imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800'
          },
          {
            id: 2,
            title: 'Summer Music Festival',
            description: 'Three days of music, art, and culture featuring top artists from around the world',
            date: '2025-07-20',
            time: '14:00',
            location: 'Austin, TX',
            price: 150,
            capacity: 10000,
            registeredCount: 8543,
            status: 'active',
            category: 'Music',
            organizer: { name: 'Festival Productions', email: 'info@festprod.com' },
            imageUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800'
          },
          {
            id: 3,
            title: 'Business Workshop Series',
            description: 'Learn essential business skills from industry experts covering marketing, finance, and leadership',
            date: '2025-06-10',
            time: '10:00',
            location: 'New York, NY',
            price: 0,
            capacity: 100,
            registeredCount: 45,
            status: 'active',
            category: 'Business',
            organizer: { name: 'Business Academy', email: 'hello@bizacademy.com' },
            imageUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800'
          },
          {
            id: 4,
            title: 'Art Exhibition 2025',
            description: 'Showcase of contemporary art from emerging artists around the globe',
            date: '2025-05-05',
            time: '18:00',
            location: 'Los Angeles, CA',
            price: 25,
            capacity: 200,
            registeredCount: 189,
            status: 'active',
            category: 'Art',
            organizer: { name: 'Modern Art Gallery', email: 'info@modernart.com' },
            imageUrl: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=800'
          },
          {
            id: 5,
            title: 'Food & Wine Festival',
            description: 'Experience culinary delights and fine wines from renowned chefs and vineyards',
            date: '2025-09-12',
            time: '17:00',
            location: 'Napa Valley, CA',
            price: 175,
            capacity: 300,
            registeredCount: 267,
            status: 'active',
            category: 'Food',
            organizer: { name: 'Culinary Events', email: 'events@culinary.com' },
            imageUrl: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800'
          },
          {
            id: 6,
            title: 'Marathon 2025',
            description: 'Join thousands of runners in this annual city marathon supporting local charities',
            date: '2025-10-05',
            time: '07:00',
            location: 'Boston, MA',
            price: 50,
            capacity: 5000,
            registeredCount: 4234,
            status: 'active',
            category: 'Sports',
            organizer: { name: 'City Athletics', email: 'info@cityathletics.com' },
            imageUrl: 'https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=800'
          },
        ]);
      }
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortEvents = () => {
    let filtered = [...events];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(event =>
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Category filter
    if (categoryFilter !== 'all') {
      filtered = filtered.filter(event => event.category === categoryFilter);
    }

    // Price filter
    if (priceFilter !== 'all') {
      if (priceFilter === 'free') {
        filtered = filtered.filter(event => event.price === 0);
      } else if (priceFilter === 'paid') {
        filtered = filtered.filter(event => event.price > 0);
      }
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(a.date) - new Date(b.date);
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'popularity':
          return b.registeredCount - a.registeredCount;
        default:
          return 0;
      }
    });

    setFilteredEvents(filtered);
  };

  const categories = ['all', ...new Set(events.map(e => e.category))];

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
      <div className="attendee-container">
        {/* Hero Section */}
        <div className="attendee-hero">
          <h1>Discover Amazing Events</h1>
          <p>Find and register for events that match your interests</p>
        </div>

        {/* Filters Section */}
        <div className="filters-section">
          <div className="search-bar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
            <input
              type="text"
              placeholder="Search events by name, location, or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filters-row">
            <div className="filter-group">
              <label>Category</label>
              <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat === 'all' ? 'All Categories' : cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Price</label>
              <select value={priceFilter} onChange={(e) => setPriceFilter(e.target.value)}>
                <option value="all">All Prices</option>
                <option value="free">Free</option>
                <option value="paid">Paid</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Sort By</label>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="date">Date (Earliest First)</option>
                <option value="price-low">Price (Low to High)</option>
                <option value="price-high">Price (High to Low)</option>
                <option value="popularity">Most Popular</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="results-info">
          <p>
            Showing <strong>{filteredEvents.length}</strong> of <strong>{events.length}</strong> events
          </p>
        </div>

        {/* Events Grid */}
        {filteredEvents.length > 0 ? (
          <div className="events-grid">
            {filteredEvents.map(event => (
              <Link key={event.id} to={`/attendee/events/${event.id}`} style={{ textDecoration: 'none' }}>
                <EventCard event={event} />
              </Link>
            ))}
          </div>
        ) : (
          <div className="no-results">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
            <h2>No events found</h2>
            <p>Try adjusting your filters or search terms</p>
            <button
              className="btn-primary"
              onClick={() => {
                setSearchTerm('');
                setCategoryFilter('all');
                setPriceFilter('all');
              }}
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default EventList;

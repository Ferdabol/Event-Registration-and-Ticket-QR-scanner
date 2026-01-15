import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import './events.css';

const EventCard = ({ event }) => {
  const {
    id,
    title,
    description,
    date,
    time,
    location,
    category,
    price,
    image,
    availableSeats,
    totalSeats,
  } = event;

  // Format date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  // Calculate availability percentage
  const availabilityPercentage = ((totalSeats - availableSeats) / totalSeats) * 100;
  const isAlmostFull = availabilityPercentage > 80;
  const isSoldOut = availableSeats === 0;

  return (
    <div className="event-card">
      {/* Event Image */}
      <div className="event-card-image">
        <img 
          src={image || 'https://via.placeholder.com/400x250?text=Event'} 
          alt={title}
        />
        {category && (
          <span className="event-card-category">{category}</span>
        )}
        {isSoldOut && (
          <div className="event-card-badge sold-out">Sold Out</div>
        )}
        {!isSoldOut && isAlmostFull && (
          <div className="event-card-badge almost-full">Almost Full</div>
        )}
      </div>

      {/* Event Content */}
      <div className="event-card-content">
        <h3 className="event-card-title">{title}</h3>
        <p className="event-card-description">
          {description?.length > 100 
            ? `${description.substring(0, 100)}...` 
            : description}
        </p>

        {/* Event Details */}
        <div className="event-card-details">
          <div className="event-card-detail">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            <span>{formatDate(date)}</span>
          </div>

          {time && (
            <div className="event-card-detail">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              <span>{time}</span>
            </div>
          )}

          <div className="event-card-detail">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            <span>{location}</span>
          </div>
        </div>

        {/* Availability Bar */}
        {!isSoldOut && (
          <div className="event-card-availability">
            <div className="availability-info">
              <span>{availableSeats} seats left</span>
              <span>{availableSeats}/{totalSeats}</span>
            </div>
            <div className="availability-bar">
              <div 
                className="availability-fill" 
                style={{ width: `${100 - (availableSeats / totalSeats * 100)}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="event-card-footer">
          <div className="event-card-price">
            {price === 0 ? (
              <span className="price-free">Free</span>
            ) : (
              <>
                <span className="price-amount">${price}</span>
                <span className="price-label">per ticket</span>
              </>
            )}
          </div>

          <Link 
            to={`/events/${id}`} 
            className={`btn-event-card ${isSoldOut ? 'btn-disabled' : ''}`}
          >
            {isSoldOut ? 'Sold Out' : 'View Details'}
          </Link>
        </div>
      </div>
    </div>
  );
};

EventCard.propTypes = {
  event: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string,
    date: PropTypes.string.isRequired,
    time: PropTypes.string,
    location: PropTypes.string.isRequired,
    category: PropTypes.string,
    price: PropTypes.number,
    image: PropTypes.string,
    availableSeats: PropTypes.number.isRequired,
    totalSeats: PropTypes.number.isRequired,
  }).isRequired,
};

export default EventCard;

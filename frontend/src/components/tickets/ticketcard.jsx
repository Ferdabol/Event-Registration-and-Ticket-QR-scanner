import { useState } from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import QRCodeDisplay from './qrcodedisplay';
import './tickets.css';

const TicketCard = ({ ticket }) => {
  const [showQR, setShowQR] = useState(false);
  const {
    id,
    ticketCode,
    event,
    purchaseDate,
    status,
    quantity,
  } = ticket;

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'active':
        return 'status-active';
      case 'used':
        return 'status-used';
      case 'expired':
        return 'status-expired';
      case 'cancelled':
        return 'status-cancelled';
      default:
        return 'status-pending';
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'active':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        );
      case 'used':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
        );
      case 'expired':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="15" y1="9" x2="9" y2="15"></line>
            <line x1="9" y1="9" x2="15" y2="15"></line>
          </svg>
        );
      default:
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="16" x2="12" y2="12"></line>
            <line x1="12" y1="8" x2="12.01" y2="8"></line>
          </svg>
        );
    }
  };

  const isEventPassed = () => {
    if (!event?.date) return false;
    return new Date(event.date) < new Date();
  };

  return (
    <div className={`ticket-card ${showQR ? 'ticket-card-expanded' : ''}`}>
      <div className="ticket-card-header">
        <div className="ticket-card-badge">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path>
          </svg>
          <span>TICKET</span>
        </div>
        <span className={`ticket-status ${getStatusColor(status)}`}>
          {getStatusIcon(status)}
          {status || 'Pending'}
        </span>
      </div>

      <div className="ticket-card-body">
        {/* Event Info */}
        <div className="ticket-event-info">
          {event?.image && (
            <div className="ticket-event-image">
              <img src={event.image} alt={event.title} />
            </div>
          )}
          
          <div className="ticket-event-details">
            <h3 className="ticket-event-title">{event?.title || 'Event Title'}</h3>
            
            <div className="ticket-detail-row">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              <span>{event?.date ? formatDate(event.date) : 'Date TBD'}</span>
            </div>

            {event?.time && (
              <div className="ticket-detail-row">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
                <span>{event.time}</span>
              </div>
            )}

            <div className="ticket-detail-row">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span>{event?.location || 'Location TBD'}</span>
            </div>
          </div>
        </div>

        {/* Ticket Info */}
        <div className="ticket-info-grid">
          <div className="ticket-info-item">
            <span className="ticket-info-label">Ticket ID</span>
            <span className="ticket-info-value">#{id}</span>
          </div>

          <div className="ticket-info-item">
            <span className="ticket-info-label">Quantity</span>
            <span className="ticket-info-value">{quantity || 1}</span>
          </div>

          <div className="ticket-info-item">
            <span className="ticket-info-label">Purchased</span>
            <span className="ticket-info-value">
              {purchaseDate ? formatDate(purchaseDate) : 'N/A'}
            </span>
          </div>

          {event?.price !== undefined && (
            <div className="ticket-info-item">
              <span className="ticket-info-label">Price</span>
              <span className="ticket-info-value">
                {event.price === 0 ? 'Free' : `$${event.price}`}
              </span>
            </div>
          )}
        </div>

        {/* QR Code Section */}
        {showQR && ticketCode && (
          <div className="ticket-qr-section">
            <div className="ticket-qr-header">
              <h4>Your Entry Pass</h4>
              <p>Present this QR code at the event entrance</p>
            </div>
            <QRCodeDisplay data={ticketCode} size={200} />
          </div>
        )}
      </div>

      {/* Ticket Actions */}
      <div className="ticket-card-actions">
        {status?.toLowerCase() === 'active' && !isEventPassed() && (
          <button
            className="btn-ticket-primary"
            onClick={() => setShowQR(!showQR)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <path d="M9 3v18"></path>
              <path d="M15 3v18"></path>
            </svg>
            {showQR ? 'Hide QR Code' : 'Show QR Code'}
          </button>
        )}

        <Link to={`/events/${event?.id}`} className="btn-ticket-secondary">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
          View Event
        </Link>

        {status?.toLowerCase() === 'active' && (
          <button className="btn-ticket-secondary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
              <polyline points="16 6 12 2 8 6"></polyline>
              <line x1="12" y1="2" x2="12" y2="15"></line>
            </svg>
            Share
          </button>
        )}
      </div>

      {/* Event Passed Warning */}
      {isEventPassed() && status?.toLowerCase() === 'active' && (
        <div className="ticket-warning">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
            <line x1="12" y1="9" x2="12" y2="13"></line>
            <line x1="12" y1="17" x2="12.01" y2="17"></line>
          </svg>
          This event has already passed
        </div>
      )}
    </div>
  );
};

TicketCard.propTypes = {
  ticket: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    ticketCode: PropTypes.string,
    purchaseDate: PropTypes.string,
    status: PropTypes.string,
    quantity: PropTypes.number,
    event: PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      title: PropTypes.string,
      date: PropTypes.string,
      time: PropTypes.string,
      location: PropTypes.string,
      image: PropTypes.string,
      price: PropTypes.number,
    }),
  }).isRequired,
};

export default TicketCard;

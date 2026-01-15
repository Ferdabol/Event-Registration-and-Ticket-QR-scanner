import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import './events.css';

const EventForm = ({ initialData = null, onSubmit, isEditing = false }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialData || {
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    category: '',
    price: 0,
    totalSeats: 100,
    image: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = [
    'Conference',
    'Workshop',
    'Seminar',
    'Concert',
    'Sports',
    'Festival',
    'Exhibition',
    'Networking',
    'Webinar',
    'Other',
  ];

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value
    }));

    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Event title is required';
    } else if (formData.title.length < 5) {
      newErrors.title = 'Title must be at least 5 characters';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Event description is required';
    } else if (formData.description.length < 20) {
      newErrors.description = 'Description must be at least 20 characters';
    }

    if (!formData.date) {
      newErrors.date = 'Event date is required';
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.date = 'Event date must be in the future';
      }
    }

    if (!formData.time) {
      newErrors.time = 'Event time is required';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Event location is required';
    }

    if (!formData.category) {
      newErrors.category = 'Please select a category';
    }

    if (formData.price < 0) {
      newErrors.price = 'Price cannot be negative';
    }

    if (formData.totalSeats < 1) {
      newErrors.totalSeats = 'Must have at least 1 seat';
    } else if (formData.totalSeats > 10000) {
      newErrors.totalSeats = 'Maximum 10,000 seats allowed';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      if (onSubmit) {
        await onSubmit(formData);
      } else {
        // Default submit behavior
        const url = isEditing 
          ? `http://localhost:5000/api/events/${initialData.id}`
          : 'http://localhost:5000/api/events';
        
        const response = await fetch(url, {
          method: isEditing ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
          },
          body: JSON.stringify(formData),
        });

        if (!response.ok) throw new Error('Failed to save event');

        navigate('/organizer/my-events');
      }
    } catch (error) {
      setErrors({ submit: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="event-form" onSubmit={handleSubmit}>
      <div className="event-form-header">
        <h2>{isEditing ? 'Edit Event' : 'Create New Event'}</h2>
        <p>Fill in the details below to {isEditing ? 'update' : 'create'} your event</p>
      </div>

      {errors.submit && (
        <div className="alert alert-error">
          {errors.submit}
        </div>
      )}

      <div className="form-grid">
        {/* Title */}
        <div className="form-group full-width">
          <label htmlFor="title">
            Event Title <span className="required">*</span>
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g., Annual Tech Conference 2025"
            className={errors.title ? 'input-error' : ''}
          />
          {errors.title && <span className="error-message">{errors.title}</span>}
        </div>

        {/* Description */}
        <div className="form-group full-width">
          <label htmlFor="description">
            Description <span className="required">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Provide a detailed description of your event..."
            rows="5"
            className={errors.description ? 'input-error' : ''}
          />
          <span className="char-count">{formData.description.length} characters</span>
          {errors.description && <span className="error-message">{errors.description}</span>}
        </div>

        {/* Date */}
        <div className="form-group">
          <label htmlFor="date">
            Event Date <span className="required">*</span>
          </label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className={errors.date ? 'input-error' : ''}
          />
          {errors.date && <span className="error-message">{errors.date}</span>}
        </div>

        {/* Time */}
        <div className="form-group">
          <label htmlFor="time">
            Event Time <span className="required">*</span>
          </label>
          <input
            type="time"
            id="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            className={errors.time ? 'input-error' : ''}
          />
          {errors.time && <span className="error-message">{errors.time}</span>}
        </div>

        {/* Location */}
        <div className="form-group full-width">
          <label htmlFor="location">
            Location <span className="required">*</span>
          </label>
          <input
            type="text"
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g., Convention Center, New York"
            className={errors.location ? 'input-error' : ''}
          />
          {errors.location && <span className="error-message">{errors.location}</span>}
        </div>

        {/* Category */}
        <div className="form-group">
          <label htmlFor="category">
            Category <span className="required">*</span>
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className={errors.category ? 'input-error' : ''}
          >
            <option value="">Select a category</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          {errors.category && <span className="error-message">{errors.category}</span>}
        </div>

        {/* Price */}
        <div className="form-group">
          <label htmlFor="price">
            Ticket Price ($) <span className="required">*</span>
          </label>
          <input
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            min="0"
            step="0.01"
            placeholder="0.00"
            className={errors.price ? 'input-error' : ''}
          />
          {errors.price && <span className="error-message">{errors.price}</span>}
          <small className="form-hint">Enter 0 for free events</small>
        </div>

        {/* Total Seats */}
        <div className="form-group">
          <label htmlFor="totalSeats">
            Total Seats <span className="required">*</span>
          </label>
          <input
            type="number"
            id="totalSeats"
            name="totalSeats"
            value={formData.totalSeats}
            onChange={handleChange}
            min="1"
            max="10000"
            placeholder="100"
            className={errors.totalSeats ? 'input-error' : ''}
          />
          {errors.totalSeats && <span className="error-message">{errors.totalSeats}</span>}
        </div>

        {/* Image URL */}
        <div className="form-group full-width">
          <label htmlFor="image">Event Image URL</label>
          <input
            type="url"
            id="image"
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="https://example.com/image.jpg"
          />
          <small className="form-hint">Optional: Add a cover image for your event</small>
        </div>
      </div>

      {/* Form Actions */}
      <div className="form-actions">
        <button
          type="button"
          className="btn-secondary"
          onClick={() => navigate(-1)}
          disabled={isSubmitting}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="btn-primary"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Saving...' : isEditing ? 'Update Event' : 'Create Event'}
        </button>
      </div>
    </form>
  );
};

EventForm.propTypes = {
  initialData: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    title: PropTypes.string,
    description: PropTypes.string,
    date: PropTypes.string,
    time: PropTypes.string,
    location: PropTypes.string,
    category: PropTypes.string,
    price: PropTypes.number,
    totalSeats: PropTypes.number,
    image: PropTypes.string,
  }),
  onSubmit: PropTypes.func,
  isEditing: PropTypes.bool,
};

export default EventForm;

import { useState, useEffect } from 'react';
import Navbar from '../../components/common/navbar';
import Footer from '../../components/common/footer';
import QRScanner from '../../components/scanner/qrscanner';
import './organizer.css';

const CheckInScanner = () => {
  const [events, setEvents] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState('');
  const [scanHistory, setScanHistory] = useState([]);
  const [stats, setStats] = useState({
    totalScans: 0,
    successfulScans: 0,
    failedScans: 0,
  });

  useEffect(() => {
    fetchOrganizerEvents();
  }, []);

  useEffect(() => {
    if (selectedEventId) {
      fetchScanHistory(selectedEventId);
    }
  }, [selectedEventId]);

  const fetchOrganizerEvents = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/organizer/events', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        const activeEvents = (data.events || []).filter(e => e.status === 'active');
        setEvents(activeEvents);
        if (activeEvents.length > 0) {
          setSelectedEventId(activeEvents[0].id.toString());
        }
      } else {
        // Mock data
        const mockEvents = [
          { id: 1, title: 'Tech Conference 2025', status: 'active', date: '2025-08-15' },
          { id: 2, title: 'Summer Music Festival', status: 'active', date: '2025-07-20' },
        ];
        setEvents(mockEvents);
        setSelectedEventId(mockEvents[0].id.toString());
      }
    } catch (error) {
      console.error('Error fetching events:', error);
    }
  };

  const fetchScanHistory = async (eventId) => {
    try {
      const response = await fetch(`http://localhost:5000/api/organizer/events/${eventId}/scans`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setScanHistory(data.scans || []);
        calculateStats(data.scans || []);
      }
    } catch (error) {
      console.error('Error fetching scan history:', error);
    }
  };

  const calculateStats = (scans) => {
    const total = scans.length;
    const successful = scans.filter(s => s.status === 'success').length;
    const failed = scans.filter(s => s.status === 'failed').length;
    
    setStats({
      totalScans: total,
      successfulScans: successful,
      failedScans: failed,
    });
  };

  const handleScan = async (scannedData) => {
    if (!selectedEventId) {
      return {
        success: false,
        message: 'Please select an event first',
      };
    }

    try {
      const response = await fetch('http://localhost:5000/api/organizer/check-in', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({
          eventId: selectedEventId,
          ticketData: scannedData,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        
        // Add to scan history
        const newScan = {
          id: Date.now(),
          ticketId: data.ticketId,
          attendeeName: data.attendeeName,
          time: new Date().toISOString(),
          status: 'success',
        };
        setScanHistory([newScan, ...scanHistory]);
        
        // Update stats
        setStats(prev => ({
          ...prev,
          totalScans: prev.totalScans + 1,
          successfulScans: prev.successfulScans + 1,
        }));

        return {
          success: true,
          message: `Welcome ${data.attendeeName}!`,
          data: data,
        };
      } else {
        const error = await response.json();
        
        // Add failed scan to history
        const newScan = {
          id: Date.now(),
          ticketId: scannedData,
          attendeeName: 'Unknown',
          time: new Date().toISOString(),
          status: 'failed',
          reason: error.message,
        };
        setScanHistory([newScan, ...scanHistory]);
        
        // Update stats
        setStats(prev => ({
          ...prev,
          totalScans: prev.totalScans + 1,
          failedScans: prev.failedScans + 1,
        }));

        return {
          success: false,
          message: error.message || 'Invalid ticket',
        };
      }
    } catch (error) {
      console.error('Error processing check-in:', error);
      return {
        success: false,
        message: 'Error processing check-in',
      };
    }
  };

  const selectedEvent = events.find(e => e.id.toString() === selectedEventId);

  return (
    <>
      <Navbar />
      <div className="scanner-container">
        <div className="scanner-header">
          <h1>Check-In Scanner</h1>
          <p>Scan attendee tickets to check them into your event</p>
        </div>

        {/* Event Selector */}
        {events.length > 0 ? (
          <div className="organizer-section" style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#374151' }}>
              Select Event
            </label>
            <select
              className="filter-select"
              value={selectedEventId}
              onChange={(e) => setSelectedEventId(e.target.value)}
              style={{ width: '100%', maxWidth: '500px' }}
            >
              {events.map(event => (
                <option key={event.id} value={event.id}>
                  {event.title} - {new Date(event.date).toLocaleDateString()}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <div className="organizer-section" style={{ marginBottom: '2rem', textAlign: 'center', padding: '2rem' }}>
            <p style={{ color: '#6b7280', marginBottom: '1rem' }}>
              You don't have any active events to scan tickets for.
            </p>
          </div>
        )}

        {/* Stats */}
        {selectedEventId && (
          <div className="stats-grid" style={{ marginBottom: '2rem' }}>
            <div className="stat-card stat-card-blue">
              <div className="stat-card-header">
                <span className="stat-title">Total Scans</span>
              </div>
              <div className="stat-value">{stats.totalScans}</div>
            </div>
            <div className="stat-card stat-card-green">
              <div className="stat-card-header">
                <span className="stat-title">Successful</span>
              </div>
              <div className="stat-value">{stats.successfulScans}</div>
            </div>
            <div className="stat-card stat-card-orange">
              <div className="stat-card-header">
                <span className="stat-title">Failed</span>
              </div>
              <div className="stat-value">{stats.failedScans}</div>
            </div>
            <div className="stat-card stat-card-purple">
              <div className="stat-card-header">
                <span className="stat-title">Success Rate</span>
              </div>
              <div className="stat-value">
                {stats.totalScans > 0
                  ? Math.round((stats.successfulScans / stats.totalScans) * 100)
                  : 0}%
              </div>
            </div>
          </div>
        )}

        {/* Scanner Content */}
        {selectedEventId ? (
          <div className="scanner-content">
            <div className="scanner-main">
              <h2 style={{ marginBottom: '1rem' }}>QR Code Scanner</h2>
              <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>
                Scanning for: <strong>{selectedEvent?.title}</strong>
              </p>
              <QRScanner onScan={handleScan} />
            </div>

            <div className="scanner-history">
              <h2 style={{ marginBottom: '1rem' }}>Recent Scans</h2>
              <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
                {scanHistory.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {scanHistory.map(scan => (
                      <div
                        key={scan.id}
                        style={{
                          padding: '1rem',
                          background: scan.status === 'success' ? '#d1fae5' : '#fee2e2',
                          borderRadius: '8px',
                          borderLeft: `4px solid ${scan.status === 'success' ? '#10b981' : '#ef4444'}`,
                        }}
                      >
                        <div style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'flex-start',
                          marginBottom: '0.5rem',
                        }}>
                          <div>
                            <strong style={{ color: scan.status === 'success' ? '#065f46' : '#991b1b' }}>
                              {scan.attendeeName}
                            </strong>
                            <div style={{
                              fontSize: '0.875rem',
                              color: scan.status === 'success' ? '#047857' : '#7f1d1d',
                              marginTop: '0.25rem',
                            }}>
                              {scan.ticketId}
                            </div>
                          </div>
                          <span style={{
                            fontSize: '0.75rem',
                            color: scan.status === 'success' ? '#065f46' : '#991b1b',
                          }}>
                            {new Date(scan.time).toLocaleTimeString()}
                          </span>
                        </div>
                        {scan.status === 'failed' && scan.reason && (
                          <div style={{
                            fontSize: '0.875rem',
                            color: '#7f1d1d',
                            marginTop: '0.5rem',
                          }}>
                            Reason: {scan.reason}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p style={{ textAlign: 'center', color: '#9ca3af', padding: '2rem', fontStyle: 'italic' }}>
                    No scans yet. Start scanning tickets!
                  </p>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="organizer-section" style={{ textAlign: 'center', padding: '3rem' }}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: '#9ca3af', marginBottom: '1rem' }}>
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="9" y1="3" x2="9" y2="21"></line>
              <line x1="15" y1="3" x2="15" y2="21"></line>
            </svg>
            <h2 style={{ fontSize: '1.5rem', color: '#111827', marginBottom: '0.5rem' }}>
              No Active Events
            </h2>
            <p style={{ color: '#6b7280' }}>
              You need an active event to use the check-in scanner.
            </p>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default CheckInScanner;

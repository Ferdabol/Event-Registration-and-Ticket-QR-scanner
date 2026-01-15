import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import './scanner.css';

const QRScanner = ({ onScan, onError }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState(null);
  const [lastScan, setLastScan] = useState(null);
  const [scanHistory, setScanHistory] = useState([]);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const scanIntervalRef = useRef(null);

  useEffect(() => {
    return () => {
      stopScanning();
    };
  }, []);

  const startScanning = async () => {
    try {
      setError(null);
      
      // Request camera access
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' } // Use back camera on mobile
      });

      streamRef.current = stream;
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }

      setIsScanning(true);

      // Start scanning loop
      scanIntervalRef.current = setInterval(() => {
        captureAndScan();
      }, 500);

    } catch (err) {
      const errorMessage = err.name === 'NotAllowedError' 
        ? 'Camera access denied. Please allow camera access to scan QR codes.'
        : 'Failed to access camera. Please check your camera permissions.';
      
      setError(errorMessage);
      if (onError) onError(errorMessage);
    }
  };

  const stopScanning = () => {
    // Stop video stream
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }

    // Clear scanning interval
    if (scanIntervalRef.current) {
      clearInterval(scanIntervalRef.current);
      scanIntervalRef.current = null;
    }

    setIsScanning(false);
  };

  const captureAndScan = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');

    // Set canvas size to video size
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Draw video frame to canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Get image data
    const imageData = context.getImageData(0, 0, canvas.width, canvas.height);

    // Try to decode QR code
    // Note: In production, use a library like jsQR or html5-qrcode
    try {
      const code = scanQRCode(imageData);
      if (code && code !== lastScan) {
        handleSuccessfulScan(code);
      }
    } catch (err) {
      // Scanning error - ignore and continue
    }
  };

  const scanQRCode = (imageData) => {
    // This is a placeholder. In production, use a library like jsQR:
    // import jsQR from 'jsqr';
    // const code = jsQR(imageData.data, imageData.width, imageData.height);
    // return code ? code.data : null;
    
    // For demo purposes, return null
    return null;
  };

  const handleSuccessfulScan = (data) => {
    setLastScan(data);
    
    const scanResult = {
      data,
      timestamp: new Date().toISOString(),
    };

    setScanHistory(prev => [scanResult, ...prev.slice(0, 9)]); // Keep last 10 scans

    if (onScan) {
      onScan(data);
    }

    // Play success sound (optional)
    playBeep();
  };

  const playBeep = () => {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
  };

  const manualEntry = () => {
    const code = prompt('Enter ticket code manually:');
    if (code) {
      handleSuccessfulScan(code.trim());
    }
  };

  return (
    <div className="qr-scanner">
      <div className="scanner-container">
        <div className="scanner-header">
          <h2>QR Code Scanner</h2>
          <p>Scan attendee tickets to check them in</p>
        </div>

        {error && (
          <div className="alert alert-error">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            {error}
          </div>
        )}

        {/* Scanner View */}
        <div className="scanner-view">
          {!isScanning ? (
            <div className="scanner-placeholder">
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <path d="M9 3v18"></path>
                <path d="M15 3v18"></path>
              </svg>
              <p>Camera not active</p>
            </div>
          ) : (
            <>
              <video
                ref={videoRef}
                className="scanner-video"
                playsInline
                muted
              />
              <div className="scanner-overlay">
                <div className="scanner-frame"></div>
                <p className="scanner-instruction">Align QR code within frame</p>
              </div>
            </>
          )}
          <canvas ref={canvasRef} style={{ display: 'none' }} />
        </div>

        {/* Controls */}
        <div className="scanner-controls">
          {!isScanning ? (
            <button className="btn-primary btn-large" onClick={startScanning}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="5 3 19 12 5 21 5 3"></polygon>
              </svg>
              Start Scanning
            </button>
          ) : (
            <button className="btn-danger btn-large" onClick={stopScanning}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="6" y="4" width="4" height="16"></rect>
                <rect x="14" y="4" width="4" height="16"></rect>
              </svg>
              Stop Scanning
            </button>
          )}

          <button className="btn-secondary btn-large" onClick={manualEntry}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
            </svg>
            Manual Entry
          </button>
        </div>

        {/* Last Scan Result */}
        {lastScan && (
          <div className="scan-result">
            <h3>Last Scanned</h3>
            <div className="scan-code">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              <code>{lastScan}</code>
            </div>
            <span className="scan-time">Just now</span>
          </div>
        )}

        {/* Scan History */}
        {scanHistory.length > 0 && (
          <div className="scan-history">
            <h3>Recent Scans ({scanHistory.length})</h3>
            <div className="history-list">
              {scanHistory.map((scan, index) => (
                <div key={index} className="history-item">
                  <code>{scan.data}</code>
                  <span className="history-time">
                    {new Date(scan.timestamp).toLocaleTimeString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Instructions */}
        <div className="scanner-instructions">
          <h4>How to use:</h4>
          <ol>
            <li>Click "Start Scanning" to activate the camera</li>
            <li>Point your camera at the QR code on the ticket</li>
            <li>Wait for automatic detection</li>
            <li>Use "Manual Entry" if scanning fails</li>
          </ol>
        </div>
      </div>
    </div>
  );
};

QRScanner.propTypes = {
  onScan: PropTypes.func,
  onError: PropTypes.func,
};

export default QRScanner;

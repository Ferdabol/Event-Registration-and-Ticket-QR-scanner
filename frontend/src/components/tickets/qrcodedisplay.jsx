import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import './tickets.css';

const QRCodeDisplay = ({ data, size = 256, onGenerate }) => {
  const canvasRef = useRef(null);
  const [isGenerated, setIsGenerated] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (data) {
      generateQRCode();
    }
  }, [data, size]);

  const generateQRCode = () => {
    try {
      // In production, use a library like qrcode or qr-code-styling
      // For now, we'll create a placeholder
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      canvas.width = size;
      canvas.height = size;

      // Clear canvas
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, size, size);

      // Draw placeholder QR code pattern
      drawPlaceholderQR(ctx, size);

      setIsGenerated(true);
      if (onGenerate) {
        onGenerate(canvas.toDataURL());
      }
    } catch (err) {
      setError('Failed to generate QR code');
      console.error('QR generation error:', err);
    }
  };

  const drawPlaceholderQR = (ctx, size) => {
    const moduleSize = size / 33; // 33x33 grid
    const modules = generatePlaceholderData();

    ctx.fillStyle = '#000000';
    
    for (let row = 0; row < 33; row++) {
      for (let col = 0; col < 33; col++) {
        if (modules[row][col]) {
          ctx.fillRect(
            col * moduleSize,
            row * moduleSize,
            moduleSize,
            moduleSize
          );
        }
      }
    }

    // Draw finder patterns (corners)
    drawFinderPattern(ctx, 0, 0, moduleSize);
    drawFinderPattern(ctx, 26 * moduleSize, 0, moduleSize);
    drawFinderPattern(ctx, 0, 26 * moduleSize, moduleSize);
  };

  const drawFinderPattern = (ctx, x, y, moduleSize) => {
    // Outer square (7x7)
    ctx.fillStyle = '#000000';
    ctx.fillRect(x, y, 7 * moduleSize, 7 * moduleSize);
    
    // Inner white square (5x5)
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x + moduleSize, y + moduleSize, 5 * moduleSize, 5 * moduleSize);
    
    // Center black square (3x3)
    ctx.fillStyle = '#000000';
    ctx.fillRect(x + 2 * moduleSize, y + 2 * moduleSize, 3 * moduleSize, 3 * moduleSize);
  };

  const generatePlaceholderData = () => {
    // Create a random-looking but consistent pattern based on data
    const seed = data ? data.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) : 0;
    const random = (s) => {
      const x = Math.sin(s) * 10000;
      return x - Math.floor(x);
    };

    const grid = Array(33).fill(null).map(() => Array(33).fill(false));
    
    // Add some pattern
    for (let i = 0; i < 33; i++) {
      for (let j = 0; j < 33; j++) {
        // Skip finder patterns
        if ((i < 9 && j < 9) || (i < 9 && j > 23) || (i > 23 && j < 9)) {
          continue;
        }
        grid[i][j] = random(seed + i * 33 + j) > 0.5;
      }
    }
    
    return grid;
  };

  const downloadQRCode = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = `ticket-qr-${data || 'code'}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  const printQRCode = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const win = window.open('', '_blank');
    win.document.write(`
      <html>
        <head>
          <title>Print QR Code</title>
          <style>
            body { 
              display: flex; 
              justify-content: center; 
              align-items: center; 
              min-height: 100vh; 
              margin: 0;
              flex-direction: column;
              font-family: Arial, sans-serif;
            }
            img { 
              max-width: 400px; 
              border: 2px solid #000;
              padding: 20px;
            }
            h2 { margin-top: 20px; }
            p { color: #666; }
          </style>
        </head>
        <body>
          <h2>Event Ticket</h2>
          <img src="${canvas.toDataURL()}" />
          <p>Code: ${data}</p>
          <script>window.onload = () => { window.print(); }</script>
        </body>
      </html>
    `);
  };

  if (error) {
    return (
      <div className="qr-code-error">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="qr-code-display">
      <div className="qr-code-container">
        <canvas ref={canvasRef} className="qr-code-canvas" />
        
        {!isGenerated && (
          <div className="qr-code-loading">
            <div className="spinner"></div>
            <p>Generating QR Code...</p>
          </div>
        )}
      </div>

      {data && (
        <div className="qr-code-data">
          <p className="qr-code-label">Ticket Code</p>
          <code className="qr-code-value">{data}</code>
        </div>
      )}

      <div className="qr-code-actions">
        <button className="btn-qr-action" onClick={downloadQRCode} disabled={!isGenerated}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="7 10 12 15 17 10"></polyline>
            <line x1="12" y1="15" x2="12" y2="3"></line>
          </svg>
          Download
        </button>

        <button className="btn-qr-action" onClick={printQRCode} disabled={!isGenerated}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="6 9 6 2 18 2 18 9"></polyline>
            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
            <rect x="6" y="14" width="12" height="8"></rect>
          </svg>
          Print
        </button>
      </div>

      <div className="qr-code-instructions">
        <p><strong>Note:</strong> This is a placeholder QR code. In production, integrate with a QR code library like <code>qrcode</code> or <code>qr-code-styling</code> for real QR codes.</p>
      </div>
    </div>
  );
};

QRCodeDisplay.propTypes = {
  data: PropTypes.string.isRequired,
  size: PropTypes.number,
  onGenerate: PropTypes.func,
};

export default QRCodeDisplay;

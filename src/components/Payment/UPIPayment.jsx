import React, { useState, useEffect } from 'react';
import './UPIPayment.css';

export default function UPIPayment({ orderDetails, onPaymentSuccess, onCancel }) {
  const [paymentStatus, setPaymentStatus] = useState('pending'); // pending, processing, success, failed
  const [upiId, setUpiId] = useState('');
  const [upiError, setUpiError] = useState('');
  const [timeRemaining, setTimeRemaining] = useState(300); // 5 minutes in seconds

  useEffect(() => {
    if (paymentStatus === 'processing') {
      const timer = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [paymentStatus]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const validateUPI = (upi) => {
    // UPI ID format: username@provider (e.g., user@paytm, user@ybl, user@upi)
    const upiRegex = /^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/;
    return upiRegex.test(upi);
  };

  const handleUPIChange = (e) => {
    const value = e.target.value;
    setUpiId(value);
    if (upiError && value.trim()) {
      setUpiError('');
    }
  };

  const handlePayNow = () => {
    if (!upiId.trim()) {
      setUpiError('Please enter your UPI ID');
      return;
    }

    if (!validateUPI(upiId.trim())) {
      setUpiError('Please enter a valid UPI ID (e.g., yourname@paytm, yourname@ybl)');
      return;
    }

    setPaymentStatus('processing');
    // Simulate payment processing
    setTimeout(() => {
      setPaymentStatus('success');
      setTimeout(() => {
        onPaymentSuccess();
      }, 2000);
    }, 3000);
  };

  const handleCancel = () => {
    if (paymentStatus === 'processing') {
      if (window.confirm('Payment is processing. Are you sure you want to cancel?')) {
        setPaymentStatus('failed');
      }
    } else {
      onCancel();
    }
  };

  return (
    <div className="upi-payment-container">
      <div className="upi-payment-overlay" onClick={handleCancel}></div>
      <div className="upi-payment-modal">
        <div className="upi-payment-header">
          <h2>UPI Payment</h2>
          <button className="close-upi" onClick={handleCancel}>×</button>
        </div>

        <div className="upi-payment-content">
          {paymentStatus === 'pending' && (
            <>
              <div className="payment-amount-section">
                <p className="amount-label">Amount to Pay</p>
                <h1 className="amount-value">₹{orderDetails.total.toFixed(2)}</h1>
              </div>

              <div className="upi-id-section">
                <h3>Enter Your UPI ID</h3>
                <div className="upi-input-container">
                  <input
                    type="text"
                    className={`upi-id-input ${upiError ? 'error' : ''}`}
                    placeholder="yourname@paytm or yourname@ybl"
                    value={upiId}
                    onChange={handleUPIChange}
                    disabled={paymentStatus !== 'pending'}
                  />
                  {upiError && <span className="upi-error-message">{upiError}</span>}
                </div>
                <div className="upi-apps">
                  <span>Supported UPI apps:</span>
                  <div className="upi-app-icons">
                    <span>📱 PhonePe</span>
                    <span>📱 Google Pay</span>
                    <span>📱 Paytm</span>
                    <span>📱 BHIM</span>
                  </div>
                </div>
              </div>

              <div className="payment-instructions">
                <h4>Instructions:</h4>
                <ol>
                  <li>Enter your UPI ID (e.g., yourname@paytm, yourname@ybl)</li>
                  <li>Click "Pay Now" button</li>
                  <li>You will be redirected to your UPI app</li>
                  <li>Enter your UPI PIN to complete payment</li>
                </ol>
              </div>

              <div className="upi-payment-actions">
                <button className="cancel-upi-btn" onClick={handleCancel}>
                  Cancel
                </button>
                <button className="pay-now-btn" onClick={handlePayNow}>
                  Pay Now
                </button>
              </div>
            </>
          )}

          {paymentStatus === 'processing' && (
            <div className="payment-processing">
              <div className="processing-spinner"></div>
              <h3>Processing Payment...</h3>
              <p>Please wait while we verify your payment</p>
              <p className="timer">Time remaining: {formatTime(timeRemaining)}</p>
            </div>
          )}

          {paymentStatus === 'success' && (
            <div className="payment-success">
              <div className="success-icon">✓</div>
              <h3>Payment Successful!</h3>
              <p>Your order has been confirmed</p>
            </div>
          )}

          {paymentStatus === 'failed' && (
            <div className="payment-failed">
              <div className="failed-icon">✗</div>
              <h3>Payment Failed</h3>
              <p>Please try again or choose a different payment method</p>
              <button className="retry-btn" onClick={() => setPaymentStatus('pending')}>
                Retry Payment
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


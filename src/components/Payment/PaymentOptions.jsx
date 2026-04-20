import React, { useState } from 'react';
import './PaymentOptions.css';

export default function PaymentOptions({ cartItems, total, customerInfo, onPaymentSelect, onCancel }) {
  const [selectedMethod, setSelectedMethod] = useState('');

  const paymentMethods = [
    {
      id: 'cash',
      name: 'Cash on Delivery',
      icon: '💵',
      description: 'Pay with cash when your order arrives'
    },
    {
      id: 'upi',
      name: 'UPI Payment',
      icon: '📱',
      description: 'Pay using UPI apps like PhonePe, Google Pay, Paytm'
    }
  ];

  const handleContinue = () => {
    if (!selectedMethod) {
      alert('Please select a payment method');
      return;
    }
    onPaymentSelect(selectedMethod);
  };

  return (
    <div className="payment-options-container">
      <div className="payment-options-overlay" onClick={onCancel}></div>
      <div className="payment-options-modal">
        <div className="payment-options-header">
          <h2>Select Payment Method</h2>
          <button className="close-payment" onClick={onCancel}>×</button>
        </div>

        <div className="payment-options-content">
          <div className="order-summary-payment">
            <h3>Order Summary</h3>
            <div className="order-items-payment">
              {cartItems.map((item) => (
                <div key={item.id} className="order-item-payment">
                  <span>{item.name} x{item.quantity}</span>
                  <span>₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>
            <div className="order-total-payment">
              <span>Total Amount:</span>
              <span className="total-amount">₹{total.toFixed(2)}</span>
            </div>
          </div>

          <div className="payment-methods">
            <h3>Choose Payment Method</h3>
            <div className="payment-methods-list">
              {paymentMethods.map((method) => (
                <div
                  key={method.id}
                  className={`payment-method-card ${selectedMethod === method.id ? 'selected' : ''}`}
                  onClick={() => setSelectedMethod(method.id)}
                >
                  <div className="payment-method-icon">{method.icon}</div>
                  <div className="payment-method-info">
                    <h4>{method.name}</h4>
                    <p>{method.description}</p>
                  </div>
                  <div className="payment-method-radio">
                    <input
                      type="radio"
                      name="paymentMethod"
                      id={method.id}
                      checked={selectedMethod === method.id}
                      onChange={() => setSelectedMethod(method.id)}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="payment-actions">
            <button className="cancel-payment-btn" onClick={onCancel}>
              Cancel
            </button>
            <button
              className="continue-payment-btn"
              onClick={handleContinue}
              disabled={!selectedMethod}
            >
              Continue to Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


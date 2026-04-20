import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './OrderDetails.css';

export default function OrderDetails() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrderDetails();
  }, [orderId]);

  const fetchOrderDetails = async () => {
    try {
      // Try to fetch from backend first (only if orderId doesn't start with LOCAL-)
      if (orderId && !orderId.startsWith('LOCAL-')) {
        try {
          const response = await fetch(`http://localhost:5000/api/orders/${orderId}`);
          if (response.ok) {
            const data = await response.json();
            setOrder(data.order);
            setLoading(false);
            return;
          }
        } catch (backendErr) {
          console.log('Backend fetch failed, trying localStorage:', backendErr);
          // Continue to localStorage fallback
        }
      }

      // Fallback to localStorage
      const localOrders = JSON.parse(localStorage.getItem('localOrders') || '[]');
      // Try to find by orderId or _id
      const foundOrder = localOrders.find(o => 
        o.orderId === orderId || o._id === orderId
      );
      
      if (foundOrder) {
        setOrder(foundOrder);
      } else {
        console.log('Order not found in localStorage. OrderId:', orderId);
        console.log('Available orders:', localOrders.map(o => ({ orderId: o.orderId, _id: o._id })));
        setError('Order not found');
      }
      setLoading(false);
    } catch (err) {
      console.error('Error fetching order:', err);
      setError('Failed to load order details');
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="order-details-container">
        <div className="loading-spinner">Loading order details...</div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="order-details-container">
        <div className="error-message">
          <h2>Order Not Found</h2>
          <p>{error || 'The order you are looking for does not exist.'}</p>
          <button onClick={() => navigate('/')} className="back-home-btn">
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="order-details-container">
      <div className="order-details-header">
        <button className="back-btn" onClick={() => navigate('/')}>
          ← Back to Home
        </button>
        <h1>Order Details</h1>
      </div>

      <div className="order-details-content">
        <div className="order-info-card">
          <div className="order-header-section">
            <div className="order-id-section">
              <h2>Order ID</h2>
              <p className="order-id">{order.orderId || order._id}</p>
            </div>
            <div className="order-status-section">
              <span className={`order-status ${order.status || 'confirmed'}`}>
                {order.status ? order.status.toUpperCase() : 'CONFIRMED'}
              </span>
            </div>
          </div>

          <div className="order-date-section">
            <p>
              <strong>Order Date:</strong>{' '}
              {order.createdAt
                ? new Date(order.createdAt).toLocaleString()
                : order.timestamp
                ? new Date(order.timestamp).toLocaleString()
                : 'N/A'}
            </p>
          </div>
        </div>

        <div className="customer-info-card">
          <h2>Customer Information</h2>
          <div className="customer-details">
            <div className="detail-row">
              <span className="detail-label">Name:</span>
              <span className="detail-value">{order.customerInfo?.name || 'N/A'}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Email:</span>
              <span className="detail-value">{order.customerInfo?.email || 'N/A'}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Phone:</span>
              <span className="detail-value">{order.customerInfo?.phone || 'N/A'}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Delivery Address:</span>
              <span className="detail-value">{order.customerInfo?.address || 'N/A'}</span>
            </div>
          </div>
        </div>

        <div className="order-items-card">
          <h2>Order Items</h2>
          <div className="order-items-list">
            {order.items && order.items.length > 0 ? (
              order.items.map((item, index) => (
                <div key={item.id || index} className="order-item-card">
                  <div className="order-item-image-container">
                    {item.photo && (
                      <img
                        src={item.photo}
                        alt={item.name}
                        className="order-item-image"
                      />
                    )}
                  </div>
                  <div className="order-item-info">
                    <h3>{item.name}</h3>
                    {item.type && (
                      <p className="item-type">
                        Type: {item.type === 'veg' ? '🟢 Vegetarian' : '🔴 Non-Vegetarian'}
                      </p>
                    )}
                    <div className="order-item-meta">
                      <span>Quantity: {item.quantity}</span>
                      <span>Price: ₹{item.price} each</span>
                    </div>
                  </div>
                  <div className="order-item-total">
                    <p className="item-total-price">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p>No items found in this order.</p>
            )}
          </div>
        </div>

        <div className="payment-info-card">
          <h2>Payment Information</h2>
          <div className="payment-details">
            <div className="detail-row">
              <span className="detail-label">Payment Method:</span>
              <span className="detail-value">
                {order.paymentMethod === 'upi' ? '💳 UPI Payment' : order.paymentMethod === 'cash' ? '💵 Cash on Delivery' : '💳 UPI Payment'}
              </span>
            </div>
            {order.customerInfo?.email && order.paymentMethod === 'upi' && (
              <div className="detail-row">
                <span className="detail-label">UPI ID:</span>
                <span className="detail-value">{order.customerInfo.email}</span>
              </div>
            )}
          </div>
        </div>

        <div className="order-summary-card">
          <h2>Order Summary</h2>
          <div className="summary-details">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>₹{order.total?.toFixed(2) || '0.00'}</span>
            </div>
            <div className="summary-row">
              <span>Delivery Charges:</span>
              <span>₹0.00</span>
            </div>
            <div className="summary-row total-row">
              <span>Total Amount:</span>
              <span className="total-amount">₹{order.total?.toFixed(2) || '0.00'}</span>
            </div>
          </div>
        </div>

        <div className="order-actions">
          <button className="print-order-btn" onClick={() => window.print()}>
            Print Order
          </button>
          <button className="back-home-btn" onClick={() => navigate('/')}>
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}


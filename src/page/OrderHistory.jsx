import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import logo from '../Photos/rest_logo.png';
import cart from '../Photos/shopping_bag.png';
import { useCart } from '../context/CartContext';
import Cart from '../components/Cart/Cart';
import './OrderHistory.css';

export default function OrderHistory() {
  const navigate = useNavigate();
  const location = useLocation();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { toggleCart, getTotalItems } = useCart();

  useEffect(() => {
    fetchOrders();
  }, []);

  // Refresh orders when component becomes visible
  useEffect(() => {
    const handleFocus = () => {
      fetchOrders();
    };
    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, []);

  const fetchOrders = async () => {
    try {
      // Try to fetch from backend
      try {
        const response = await fetch('http://localhost:5000/api/orders');
        if (response.ok) {
          const data = await response.json();
          // Handle both data.orders and data array formats
          const ordersArray = Array.isArray(data) ? data : (data.orders || []);
          // Filter out delivered orders (only if status is explicitly 'delivered')
          const filteredOrders = ordersArray.filter(
            order => !order.status || order.status !== 'delivered'
          );
          console.log('Backend orders fetched:', filteredOrders.length);
          setOrders(filteredOrders);
          setLoading(false);
          return;
        }
      } catch (err) {
        console.log('Backend not available, using local storage:', err);
      }

      // Fallback to localStorage
      const localOrders = JSON.parse(localStorage.getItem('localOrders') || '[]');
      console.log('Local orders found:', localOrders.length);
      console.log('Local orders data:', localOrders);
      
      // Filter out delivered orders (only if status is explicitly 'delivered') and show newest first
      const filteredOrders = localOrders
        .filter(order => {
          // Only filter out if status is explicitly 'delivered'
          const shouldShow = !order.status || order.status !== 'delivered';
          if (!shouldShow) {
            console.log('Filtering out delivered order:', order.orderId);
          }
          return shouldShow;
        })
        .reverse();
      
      console.log('Filtered orders to show:', filteredOrders.length);
      setOrders(filteredOrders);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setLoading(false);
    }
  };

  const handleViewOrder = (orderId) => {
    navigate(`/order/${orderId}`);
  };

  if (loading) {
    return (
      <>
        <div className="navbar" style={{ display: "flex", gap: "1.5rem", fontSize: "1.1rem", backgroundColor: "white" }}>
          <img src={logo} alt="logo" className="img" style={{ width: "60px", height: "60px" }} />
          <h1 className="Desc">Order History</h1>
          <div style={{ marginLeft: "auto" }}>
            <form>
              <button 
                type="button"
                className="cart-button" 
                onClick={(e) => {
                  e.preventDefault();
                  toggleCart();
                }}
              >
                <img src={cart} alt="cart" className="cart" />
                {getTotalItems() > 0 && (
                  <span className="cart-badge">{getTotalItems()}</span>
                )}
              </button>
            </form>
          </div>
        </div>
        <Cart />
        <div className="order-history-container">
          <div className="loading-spinner">Loading your orders...</div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="navbar" style={{ display: "flex", gap: "1.5rem", fontSize: "1.1rem", backgroundColor: "white", alignItems: "center" }}>
        <img src={logo} alt="logo" className="img" style={{ width: "60px", height: "60px" }} />
        <h1 className="Desc">Order History</h1>
        <nav className="nav-links" style={{ marginLeft: "auto", display: "flex", gap: "1rem", alignItems: "center" }}>
          <Link to="/" className={`nav-links ${location.pathname === "/" ? "active" : ""}`}>Home</Link>
          <Link to="/about" className={`nav-links ${location.pathname === "/about" ? "active" : ""}`}>About</Link>
          <Link to="/contact" className={`nav-links ${location.pathname === "/contact" ? "active" : ""}`}>Contact</Link>
          <Link to="/orders" className={`nav-links ${location.pathname === "/orders" ? "active" : ""}`}>My Orders</Link>
          <form style={{ margin: 0 }}>
            <button 
              type="button"
              className="cart-button" 
              onClick={(e) => {
                e.preventDefault();
                toggleCart();
              }}
            >
              <img src={cart} alt="cart" className="cart" />
              {getTotalItems() > 0 && (
                <span className="cart-badge">{getTotalItems()}</span>
              )}
            </button>
          </form>
        </nav>
      </div>
      <Cart />
      <div className="order-history-container">
        <div className="order-history-content">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h1>Your Orders</h1>
            <button 
              onClick={fetchOrders} 
              style={{ 
                padding: '8px 16px', 
                background: '#2196f3', 
                color: 'white', 
                border: 'none', 
                borderRadius: '8px', 
                cursor: 'pointer',
                fontSize: '0.9rem'
              }}
            >
              🔄 Refresh
            </button>
          </div>
          
          {orders.length === 0 ? (
            <div className="no-orders">
              <div className="no-orders-icon">📦</div>
              <h2>No Active Orders</h2>
              <p>You don't have any active orders. Delivered orders are not shown here. Start ordering from your favorite restaurants!</p>
              <button onClick={() => navigate('/')} className="start-shopping-btn">
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="orders-list">
              {orders.map((order) => (
                <div key={order.orderId || order._id} className="order-card">
                  <div className="order-card-header">
                    <div className="order-card-info">
                      <h3>Order #{order.orderId || order._id}</h3>
                      <p className="order-date">
                        {order.createdAt
                          ? new Date(order.createdAt).toLocaleString()
                          : order.timestamp
                          ? new Date(order.timestamp).toLocaleString()
                          : 'N/A'}
                      </p>
                    </div>
                    <div className="order-card-status">
                      <span className={`status-badge ${order.status || 'confirmed'}`}>
                        {order.status ? order.status.toUpperCase() : 'CONFIRMED'}
                      </span>
                    </div>
                  </div>
                  
                  <div className="order-card-body">
                    <div className="order-summary">
                      <div className="summary-item">
                        <span className="summary-label">Items:</span>
                        <span className="summary-value">
                          {order.items?.length || 0} item(s)
                        </span>
                      </div>
                      <div className="summary-item">
                        <span className="summary-label">Total:</span>
                        <span className="summary-value total-price">
                          ₹{order.total?.toFixed(2) || '0.00'}
                        </span>
                      </div>
                      <div className="summary-item">
                        <span className="summary-label">Payment:</span>
                        <span className="summary-value">
                          {order.paymentMethod === 'upi' ? '💳 UPI' : order.paymentMethod === 'cash' ? '💵 Cash on Delivery' : '💳 UPI'}
                        </span>
                      </div>
                    </div>
                    
                    {order.customerInfo && (
                      <div className="order-customer-info">
                        <p><strong>Deliver to:</strong> {order.customerInfo.name}</p>
                        <p className="customer-address">{order.customerInfo.address}</p>
                      </div>
                    )}
                  </div>
                  
                  <div className="order-card-footer">
                    <button
                      className="view-order-btn"
                      onClick={() => handleViewOrder(order.orderId || order._id)}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}


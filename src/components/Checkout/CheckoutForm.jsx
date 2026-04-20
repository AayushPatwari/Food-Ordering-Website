import React, { useState } from 'react';
import './CheckoutForm.css';

export default function CheckoutForm({ cartItems, total, onCheckout, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [touched, setTouched] = useState({});

  // Enhanced email validation function
  const validateEmail = (email) => {
    if (!email || !email.trim()) {
      return 'Email is required';
    }

    const trimmedEmail = email.trim().toLowerCase();
    
    // More comprehensive email regex pattern
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
    
    if (!emailRegex.test(trimmedEmail)) {
      return 'Please enter a valid email address (e.g., name@example.com)';
    }

    // Check for common invalid patterns
    if (trimmedEmail.startsWith('.') || trimmedEmail.startsWith('@')) {
      return 'Email cannot start with . or @';
    }

    if (trimmedEmail.includes('..')) {
      return 'Email cannot contain consecutive dots';
    }

    if (!trimmedEmail.includes('@')) {
      return 'Email must contain @ symbol';
    }

    const parts = trimmedEmail.split('@');
    if (parts.length !== 2) {
      return 'Email must contain exactly one @ symbol';
    }

    const [localPart, domain] = parts;
    
    if (localPart.length === 0 || localPart.length > 64) {
      return 'Email local part is invalid';
    }

    if (domain.length === 0 || !domain.includes('.')) {
      return 'Email domain must contain a dot (e.g., example.com)';
    }

    if (domain.startsWith('.') || domain.endsWith('.') || domain.includes('..')) {
      return 'Email domain is invalid';
    }

    // Check for valid top-level domain (at least 2 characters)
    const domainParts = domain.split('.');
    const tld = domainParts[domainParts.length - 1];
    if (tld.length < 2 || !/^[a-zA-Z]+$/.test(tld)) {
      return 'Email must have a valid domain extension (e.g., .com, .org)';
    }

    return null; // Email is valid
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let processedValue = value;

    // Normalize email (trim and lowercase)
    if (name === 'email') {
      processedValue = value.toLowerCase();
    }

    setFormData(prev => ({
      ...prev,
      [name]: processedValue
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));

    // Validate email on blur
    if (name === 'email' && value.trim()) {
      const emailError = validateEmail(value);
      if (emailError) {
        setErrors(prev => ({
          ...prev,
          [name]: emailError
        }));
      } else {
        // Clear error if email is valid
        setErrors(prev => ({
          ...prev,
          [name]: ''
        }));
      }
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    // Validate email using enhanced function
    const emailError = validateEmail(formData.email);
    if (emailError) {
      newErrors.email = emailError;
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[0-9]{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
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
      await onCheckout(formData);
    } catch (error) {
      console.error('Checkout error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="checkout-form-container">
      <div className="checkout-form-overlay" onClick={onCancel}></div>
      <div className="checkout-form-modal">
        <div className="checkout-form-header">
          <h2>Checkout</h2>
          <button className="close-checkout" onClick={onCancel}>×</button>
        </div>

        <div className="checkout-form-content">
          <div className="order-summary-section">
            <h3>Order Summary</h3>
            <div className="order-items-list">
              {cartItems.map((item) => (
                <div key={item.id} className="order-item-summary">
                  <div className="order-item-info">
                    <span className="order-item-name">{item.name}</span>
                    <span className="order-item-quantity">x{item.quantity}</span>
                  </div>
                  <span className="order-item-price">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>
            <div className="order-total-section">
              <div className="order-subtotal">
                <span>Subtotal:</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
              <div className="order-total">
                <span>Total:</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="checkout-form">
            <h3>Customer Information</h3>

            <div className="form-group">
              <label htmlFor="name">
                Full Name <span className="required">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className={errors.name ? 'error' : ''}
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">
                Email Address <span className="required">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="your.email@example.com"
                className={
                  errors.email 
                    ? 'error' 
                    : touched.email && formData.email && !errors.email
                    ? 'valid'
                    : ''
                }
                autoComplete="email"
              />
              {errors.email && (
                <span className="error-message">{errors.email}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="phone">
                Phone Number <span className="required">*</span>
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="10-digit phone number"
                className={errors.phone ? 'error' : ''}
              />
              {errors.phone && <span className="error-message">{errors.phone}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="address">
                Delivery Address <span className="required">*</span>
              </label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter your complete delivery address"
                rows="3"
                className={errors.address ? 'error' : ''}
              />
              {errors.address && <span className="error-message">{errors.address}</span>}
            </div>

            <div className="form-actions">
              <button
                type="button"
                className="cancel-btn"
                onClick={onCancel}
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="submit-order-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Processing...' : 'Continue to Payment'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}


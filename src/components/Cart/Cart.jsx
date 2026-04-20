import React, { useState, useEffect } from "react";
import { useCart } from "../../context/CartContext";
import CheckoutForm from "../Checkout/CheckoutForm";
import PaymentOptions from "../Payment/PaymentOptions";
import UPIPayment from "../Payment/UPIPayment";
import "./Cart.css";

export default function Cart() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    getTotalPrice,
    isCartOpen,
    setIsCartOpen,
    clearCart,
  } = useCart();

  const [showSuccess, setShowSuccess] = useState(false);
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);
  const [showUPIPayment, setShowUPIPayment] = useState(false);
  const [customerInfo, setCustomerInfo] = useState(null);
  const [orderTotal, setOrderTotal] = useState(0);

  useEffect(() => {
    if (isCartOpen) {
      console.log("Cart Items:", cartItems);
    }
  }, [isCartOpen, cartItems]);

  const handleCheckoutClick = () => {
    if (!cartItems || cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    setShowCheckoutForm(true);
  };

  const handleCheckout = async (customerInfoData) => {
    const total = Number(getTotalPrice());

    // Normalize email (trim and lowercase) before sending
    const normalizedCustomerInfo = {
      ...customerInfoData,
      email: customerInfoData.email.trim().toLowerCase(),
      name: customerInfoData.name.trim(),
      phone: customerInfoData.phone.trim(),
      address: customerInfoData.address.trim(),
    };

    // Store customer info and total, then show payment options
    setCustomerInfo(normalizedCustomerInfo);
    setOrderTotal(total);
    setShowCheckoutForm(false);
    setShowPaymentOptions(true);
  };

  const handlePaymentSelect = (paymentMethod) => {
    setShowPaymentOptions(false);
    
    if (paymentMethod === 'upi') {
      setShowUPIPayment(true);
    } else if (paymentMethod === 'cash') {
      // Handle cash payment - directly place order
      handlePlaceOrder('cash');
    }
  };

  const handlePlaceOrder = async (paymentMethod) => {
    const total = Number(getTotalPrice());

    try {
      const response = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          items: cartItems.map((item, index) => ({
            id: item.id || item._id || index.toString(),
            name: item.name,
            price: Number(item.price),
            quantity: Number(item.quantity),
            photo: item.photo || "",
            type: item.type || "",
            restaurantId: item.restaurantId || "",
          })),
          total,
          customerInfo: customerInfo,
          paymentMethod: paymentMethod,
          status: 'confirmed', // Add default status
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to place order");
      }

      const orderIdToShow = data.orderId || data.order?._id;
      
      // Also save to localStorage as backup
      const orderData = {
        items: cartItems,
        total: total,
        customerInfo: customerInfo,
        paymentMethod: paymentMethod,
        timestamp: new Date().toISOString(),
        orderId: orderIdToShow, // Use the backend orderId
        status: 'confirmed',
        _id: orderIdToShow // Also store _id for backend orders
      };
      
      const existingOrders = JSON.parse(localStorage.getItem("localOrders") || "[]");
      existingOrders.push(orderData);
      localStorage.setItem("localOrders", JSON.stringify(existingOrders));
      
      alert(`✅ Order placed successfully!\nOrder ID: ${orderIdToShow}\nPayment Method: ${paymentMethod === 'upi' ? 'UPI' : 'Cash on Delivery'}`);

      clearCart();
      setIsCartOpen(false);
      setShowCheckoutForm(false);
      setShowPaymentOptions(false);
      setShowUPIPayment(false);
      setShowSuccess(true);

      // Navigate to order details page after 2 seconds
      setTimeout(() => {
        setShowSuccess(false);
        if (orderIdToShow) {
          window.location.href = `/order/${orderIdToShow}`;
        }
      }, 2000);
    } catch (error) {
      console.error("Checkout error:", error);
      
      // Fallback: Save to localStorage if backend is not available
      if (error.message === "Failed to fetch" || error.name === "TypeError") {
        const orderData = {
          items: cartItems,
          total: total,
          customerInfo: customerInfo,
          paymentMethod: paymentMethod,
          timestamp: new Date().toISOString(),
          orderId: `LOCAL-${Date.now()}`,
          status: 'confirmed' // Add default status so orders show up
        };
        
        const existingOrders = JSON.parse(localStorage.getItem("localOrders") || "[]");
        existingOrders.push(orderData);
        localStorage.setItem("localOrders", JSON.stringify(existingOrders));
        
        alert(`✅ Order saved locally!\nOrder ID: ${orderData.orderId}\nPayment Method: ${paymentMethod === 'upi' ? 'UPI' : 'Cash on Delivery'}\n\n⚠️ Backend server not running. Please start the backend to save to MongoDB.`);

        clearCart();
        setIsCartOpen(false);
        setShowCheckoutForm(false);
        setShowPaymentOptions(false);
        setShowUPIPayment(false);
        setShowSuccess(true);

        // Navigate to order details page after 2 seconds
        setTimeout(() => {
          setShowSuccess(false);
          window.location.href = `/order/${orderData.orderId}`;
        }, 2000);
      } else {
        alert(`❌ Failed to place order\n${error.message}`);
      }
    }
  };

  const handleUPIPaymentSuccess = () => {
    handlePlaceOrder('upi');
  };

  if (!isCartOpen) return null;

  // Show UPI payment page
  if (showUPIPayment) {
    return (
      <UPIPayment
        orderDetails={{ total: orderTotal }}
        onPaymentSuccess={handleUPIPaymentSuccess}
        onCancel={() => {
          setShowUPIPayment(false);
          setShowPaymentOptions(true);
        }}
      />
    );
  }

  // Show payment options
  if (showPaymentOptions) {
    return (
      <PaymentOptions
        cartItems={cartItems}
        total={orderTotal}
        customerInfo={customerInfo}
        onPaymentSelect={handlePaymentSelect}
        onCancel={() => {
          setShowPaymentOptions(false);
          setShowCheckoutForm(true);
        }}
      />
    );
  }

  // Show checkout form if checkout button was clicked
  if (showCheckoutForm) {
    return (
      <CheckoutForm
        cartItems={cartItems}
        total={getTotalPrice()}
        onCheckout={handleCheckout}
        onCancel={() => setShowCheckoutForm(false)}
      />
    );
  }

  return (
    <>
      <div className="cart-overlay" onClick={() => setIsCartOpen(false)} />

      {showSuccess && (
        <div className="checkout-success">
          <div className="success-message">
            <h3>✓ Order Placed Successfully!</h3>
            <p>Thank you for your order.</p>
          </div>
        </div>
      )}

      <div className="cart-modal">
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button className="close-cart" onClick={() => setIsCartOpen(false)}>
            ×
          </button>
        </div>

        <div className="cart-content">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">🛒</div>
              <h3>Your cart is empty</h3>
              <p className="empty-cart-message">
                Looks like you haven't added any items to your cart yet.
              </p>
              <p className="empty-cart-hint">
                Start browsing our delicious menu and add items to get started!
              </p>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cartItems.map((item, index) => (
                  <div
                    key={item.id || item._id || index}
                    className="cart-item"
                  >
                    <img
                      src={item.photo || "https://via.placeholder.com/80"}
                      alt={item.name}
                      className="cart-item-image"
                    />

                    <div className="cart-item-details">
                      <h3>{item.name}</h3>
                      <p>₹{item.price}</p>

                      <div className="cart-item-controls">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                        >
                          −
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                        >
                          +
                        </button>

                        <button onClick={() => removeFromCart(item.id)}>
                          Remove
                        </button>
                      </div>

                      <p>
                        Total: ₹{Number(item.price) * Number(item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-footer">
                <h3>Total: ₹{getTotalPrice().toFixed(2)}</h3>

                <div className="cart-actions">
                  <button onClick={clearCart}>Clear Cart</button>
                  <button className="checkout-btn" onClick={handleCheckoutClick}>
                    Checkout
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

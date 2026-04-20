import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Payment() {
  const navigate = useNavigate();
  const { state } = useLocation();

  if (!state) {
    navigate("/");
    return null;
  }

  const { customerInfo, cartItems, total } = state;

  return (
    <div className="container">
      <h2>Select Payment Method</h2>

      <button
        onClick={() =>
          navigate("/success", {
            state: { customerInfo, cartItems, total, method: "CASH" },
          })
        }
      >
        💵 Cash on Delivery
      </button>

      <button
        onClick={() =>
          navigate("/payment/upi", {
            state: { customerInfo, cartItems, total },
          })
        }
      >
        📱 Pay with UPI
      </button>

      <h3>Total: ₹{total}</h3>
    </div>
  );
}

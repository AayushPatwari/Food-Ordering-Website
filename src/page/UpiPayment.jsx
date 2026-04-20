import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function UpiPayment() {
  const navigate = useNavigate();
  const { state } = useLocation();

  if (!state) {
    navigate("/");
    return null;
  }

  return (
    <div className="container">
      <h2>UPI Payment</h2>

      <p>Scan QR using Google Pay / PhonePe / Paytm</p>

      <button
        onClick={() =>
          navigate("/success", {
            state: { ...state, method: "UPI" },
          })
        }
      >
        I Have Paid
      </button>
    </div>
  );
}

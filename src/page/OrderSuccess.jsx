import React from "react";
import { useLocation } from "react-router-dom";

export default function OrderSuccess() {
  const { state } = useLocation();

  return (
    <div className="container">
      <h2>✅ Order Successful</h2>
      <p>Payment Method: {state?.method}</p>
      <p>Total Paid: ₹{state?.total}</p>
    </div>
  );
}

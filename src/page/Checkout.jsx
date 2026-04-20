import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const navigate = useNavigate();
  const { cartItems, total } = useCart();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const submitHandler = (e) => {
    e.preventDefault();
    navigate("/payment", { state: { customer: form } });
  };

  return (
    <div className="container">
      <h2>Checkout</h2>

      {cartItems.map((item) => (
        <p key={item.id}>
          {item.name} × {item.quantity} = ₹{item.price * item.quantity}
        </p>
      ))}

      <h3>Total: ₹{total}</h3>

      <form onSubmit={submitHandler}>
        <input required placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input required placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input required placeholder="Phone"
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <textarea required placeholder="Address"
          onChange={(e) => setForm({ ...form, address: e.target.value })}
        />
        <button type="submit">Proceed to Payment</button>
      </form>
    </div>
  );
}

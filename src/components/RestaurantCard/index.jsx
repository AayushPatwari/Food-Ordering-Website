import React from "react";
import { useNavigate } from "react-router-dom";

export default function RestaurantCard({ name, rating, logo, id }) {
  const navigate = useNavigate();
  return (
    <section className="restaurant-grid">
      <button class="grid" onClick={() => navigate(`/restaurant/${id}`)}>
        <div class="card">
          <img src={logo} alt={name} />
          <div class="details">
            <h3>{name}</h3>
            <p>
              {rating}
              <span class="star">★</span>
            </p>
          </div>
        </div>
      </button>
    </section>
  );
}

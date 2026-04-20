import "../App.css";
import logo from "../Photos/rest_logo.png";
import cart from "../Photos/shopping_bag.png";
import dominos from "../Photos/Dominos-logo.png";
import mcdonalds from "../Photos/mcdonalds_logo.png";
import kfc from "../Photos/Kfc_logo.png";
import harilal from "../Photos/Harilal_logo.webp";
import haldiram from "../Photos/Haldiram_Logo.png";
import heaven from "../Photos/heaven.png";
import biryani from "../Photos/briyani.png";
import Baskin from "../Photos/Baskin-Robbins_logo.png";
import burger from "../Photos/Burger_logo.png";
import RestaurantCard from "../components/RestaurantCard/index";
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import Cart from "../components/Cart/Cart";

const ini_restaurants = [
  {
    name: "Dominos",
    rating: 4.3,
    logo: dominos,
    id: 1,
  },
  {
    name: "McDonalds",
    rating: 4.4,
    logo: mcdonalds,
    id: 2,
  },
  {
    name: "KFC",
    rating: 4.2,
    logo: kfc,
    id: 3,
  },
  {
    name: "Harilal",
    rating: 4.5,
    logo: harilal,
    id: 4,
  },
  {
    name: "Haldiram",
    rating: 4.4,
    logo: haldiram,
    id: 5,
  },
  {
    name: "7th Heaven",
    rating: 4.3,
    logo: heaven,
    id: 6,
  },
  {
    name: "Biryani By Kilo",
    rating: 4.2,
    logo: biryani,
    id: 7,
  },
  {
    name: "Burger King",
    rating: 4.3,
    logo: burger,
    id: 8,
  },
  {
    name: "Baskin Robbins",
    rating: 4.5,
    logo: Baskin,
    id: 9,
  },
];

function Home() {
  const [restaurants, setRes] = useState(ini_restaurants);
  const { toggleCart, getTotalItems } = useCart();
  const location = useLocation();

  const handleFilter = (event) => {
    event.preventDefault();
    const filteredRestaurants = restaurants.filter(
      (restaurant) => restaurant.rating >= 4.3
    );
    setRes(filteredRestaurants);
  };

  const [search, setSearch] = useState("");

  const handleSearch = (event) => {
    event.preventDefault();
    const searchRestaurant = ini_restaurants.filter((restaurant) =>
      restaurant.name.toLowerCase().includes(search.toLowerCase())
    );
    setRes(searchRestaurant);
  };

  const handleOnChange = (event) => {
    setSearch(event.target.value);
  };

  return (
    <>
      <div className="navbar" style={{ display: 'flex', gap: '1.5rem', fontSize: '1.1rem', backgroundColor:'white'}}>
        <img src={logo} alt="logo" className="img" style={{width:'60px', height:'60px'}}/>
        <h1 className="Desc">Evening Bites, Delightful Nights</h1>
        <nav className="nav-links">
          <Link to="/" className={location.pathname === "/" ? "active" : ""}>Home</Link>
          <Link to="/about" className={location.pathname === "/about" ? "active" : ""}>About</Link>
          <Link to="/contact" className={location.pathname === "/contact" ? "active" : ""}>Contact</Link>
          <Link to="/orders" className={location.pathname === "/orders" ? "active" : ""}>My Orders</Link>
        </nav>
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
      <Cart />

      <div className="sticky-header">
        <h2 className="Name">Tap & Taste</h2>
        <form className="search">
          <input
            type="text"
            placeholder="search"
            value={search}
            onChange={handleOnChange}
            className="s"
          />
          <button type="submit" onClick={handleSearch} className="submit">
            Search
          </button>
          <button className="rating" onClick={handleFilter}>
            4 <span className="star">★</span> & above
          </button>
        </form>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(500px, 1fr))",
          gap: "1px",
        }}
      >
        {restaurants.map((props) => (
          <RestaurantCard
            name={props.name}
            rating={props.rating}
            logo={props.logo}
            id={props.id}
          />
        ))}
      </div>
    </>
  );
}

export default Home;

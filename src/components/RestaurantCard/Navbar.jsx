import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import Cart from "../Cart/Cart";

export default function Upp({
  name,
  Resname,
  logo,
  cart,
  rating,
  search,
  veg,
  nonveg,
  v,
  n,
  handleFilterVeg,
  handleFilternonVeg,
  handleFilterRating,
  handleSearch,
  handleShowAll,
}) {
  let location = useLocation();
  const [active, setActive] = useState("all");
  const { toggleCart, getTotalItems } = useCart();

  useEffect(() => {
    console.log([location.pathname]);
  }, [location]);

  return (
    <>
      <div
        className="navbar"
        style={{
          display: "flex",
          gap: "1.5rem",
          fontSize: "1.1rem",
          backgroundColor: "white",
        }}
      >
        <img
          src={logo}
          alt="logo"
          className="img"
          style={{ width: "60px", height: "60px" }}
        />
        <h1 className="Desc">{name}</h1>
        <nav className="nav-links">
          <Link
            className={`nav-links ${location.pathname === "/" ? "active" : ""}`}
            to="/"
          >
            Home
          </Link>
          <Link
            className={`nav-links ${
              location.pathname === "/about" ? "active" : ""
            }`}
            to="/about"
          >
            About
          </Link>
          <Link
            className={`nav-links ${
              location.pathname === "/contact" ? "active" : ""
            }`}
            to="/contact"
          >
            Contact
          </Link>
          <Link
            className={`nav-links ${
              location.pathname === "/orders" ? "active" : ""
            }`}
            to="/orders"
          >
            My Orders
          </Link>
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
        <h2 className="Name">{Resname}</h2>
        <form className="search">
          <input
            type="text"
            placeholder="search"
            className="s"
            onChange={handleSearch}
          />
          <button type="submit" className="submit" onClick={handleSearch}>
            {search}
          </button>
          <button className="rating" onClick={handleFilterRating}>
            {rating}
            <span className="star">★</span> & above
          </button>

          <select
            value={active}
            onChange={(e) => {
              const value = e.target.value;
              setActive(value);

              if (value === "veg") {
                handleFilterVeg(e);
              } else if (value === "nonveg") {
                handleFilternonVeg(e);
              } else {
                handleShowAll(e);
              }
            }}
            className="food-filter"
          >
            <option value="all">All</option>
            <option value="veg">Veg</option>
            <option value="nonveg">Non-Veg</option>
          </select>
        </form>
      </div>
    </>
  );
}
